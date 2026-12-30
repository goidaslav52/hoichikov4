/* Собрано из dom/src. three.js: MIT, threejs.org */
(()=>{var wm=Object.defineProperty;var gm=(n,t,e)=>t in n?wm(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Yh=(n,t,e)=>gm(n,typeof t!="symbol"?t+"":t,e);var vm=0,Jh=1,_m=2;var Ml=1,bm=2,ns=3,Rs=0,On=1,Ln=2,Es=0,Vr=1,Zh=2,$h=3,Kh=4,Am=5,Zs=100,Sm=101,Mm=102,jh=103,Qh=104,Em=200,Tm=201,Cm=202,Rm=203,$c=204,Kc=205,zm=206,Pm=207,Im=208,Lm=209,Dm=210,Bm=211,Um=212,Nm=213,Fm=214,Om=0,km=1,Gm=2,Xa=3,Vm=4,Hm=5,Wm=6,qm=7,qu=0,Xm=1,Ym=2,Xi=0,Jm=1,Zm=2,$m=3,Km=4,jm=5,Qm=6,t0=7;var Pd=300,qr=301,Xr=302,jc=303,Qc=304,El=306,Ro=1e3,yn=1001,tu=1002,Pn=1003,tf=1004;var mo=1005;var Tn=1006,hc=1007;var Ks=1008;var Ts=1009,e0=1010,n0=1011,Xu=1012,Id=1013,Ms=1014,Wi=1015,zo=1016,Ld=1017,Dd=1018,Qs=1020,i0=1021,Ii=1023,s0=1024,r0=1025,tr=1026,Yr=1027,Bd=1028,Ud=1029,o0=1030,Nd=1031,Fd=1033,fc=33776,dc=33777,pc=33778,mc=33779,ef=35840,nf=35841,sf=35842,rf=35843,Od=36196,of=37492,af=37496,lf=37808,cf=37809,uf=37810,hf=37811,ff=37812,df=37813,pf=37814,mf=37815,yf=37816,xf=37817,wf=37818,gf=37819,vf=37820,_f=37821,yc=36492,bf=36494,Af=36495,a0=36283,Sf=36284,Mf=36285,Ef=36286;var Ya=2300,Ja=2301,xc=2302,Tf=2400,Cf=2401,Rf=2402;var l0=3200,c0=3201,Yu=0,u0=1,Ss="",rn="srgb",Ls="srgb-linear",Ju="display-p3",Tl="display-p3-linear",Za="linear",Ze="srgb",$a="rec709",Ka="p3";var wr=7680;var zf=519,h0=512,f0=513,d0=514,kd=515,p0=516,m0=517,y0=518,x0=519,eu=35044;var Pf="300 es",nu=1035,ss=2e3,ja=2001,zs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,iu=180/Math.PI;function rs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function In(n,t,e){return Math.max(t,Math.min(e,n))}function w0(n,t){return(n%t+t)%t}function gc(n,t,e){return(1-e)*n+e*t}function If(n){return(n&n-1)===0&&n!==0}function su(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Lt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(In(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],x=i[8],g=r[0],m=r[3],y=r[6],A=r[1],v=r[4],C=r[7],z=r[2],E=r[5],N=r[8];return s[0]=o*g+a*A+l*z,s[3]=o*m+a*v+l*E,s[6]=o*y+a*C+l*N,s[1]=c*g+u*A+f*z,s[4]=c*m+u*v+f*E,s[7]=c*y+u*C+f*N,s[2]=d*g+p*A+x*z,s[5]=d*m+p*v+x*E,s[8]=d*y+p*C+x*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=e*f+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=f*g,t[1]=(r*c-u*i)*g,t[2]=(a*i-r*o)*g,t[3]=d*g,t[4]=(u*e-r*l)*g,t[5]=(r*s-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vc.makeScale(t,e)),this}rotate(t){return this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new Se;function Gd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function g0(){let n=Qa("canvas");return n.style.display="block",n}var Lf={};function Vd(n){n in Lf||(Lf[n]=!0,console.warn(n))}var Df=new Se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bf=new Se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xa={[Ls]:{transfer:Za,primaries:$a,toReference:n=>n,fromReference:n=>n},[rn]:{transfer:Ze,primaries:$a,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Tl]:{transfer:Za,primaries:Ka,toReference:n=>n.applyMatrix3(Bf),fromReference:n=>n.applyMatrix3(Df)},[Ju]:{transfer:Ze,primaries:Ka,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Bf),fromReference:n=>n.applyMatrix3(Df).convertLinearToSRGB()}},v0=new Set([Ls,Tl]),He={enabled:!0,_workingColorSpace:Ls,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!v0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=xa[t].toReference,r=xa[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return xa[n].primaries},getTransfer:function(n){return n===Ss?Za:xa[n].transfer}};function Hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _c(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,tl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gr===void 0&&(gr=Qa("canvas")),gr.width=t.width,gr.height=t.height;let i=gr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hr(e[i]/255)*255):e[i]=Hr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_0=0,el=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bc(r[o].image)):s.push(bc(r[o]))}else s=bc(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b0=0,Kn=class n extends zs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=yn,r=yn,s=Tn,o=Ks,a=Ii,l=Ts,c=n.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=rs(),this.name="",this.source=new el(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case tu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case tu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Pd;Kn.DEFAULT_ANISOTROPY=1;var Ke=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],g=l[2],m=l[6],y=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,C=(p+1)/2,z=(y+1)/2,E=(u+d)/4,N=(f+g)/4,Q=(x+m)/4;return v>C&&v>z?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=E/i,s=N/i):C>z?C<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),i=E/r,s=Q/r):z<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(z),i=N/s,r=Q/s),this.set(i,r,s,e),this}let A=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(f-g)/A,this.z=(d-u)/A,this.w=Math.acos((c+p+y-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ru=class extends zs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let s=new Kn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new el(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends ru{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nl=class extends Kn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ou=class extends Kn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],x=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==d||c!==p||u!==x){let m=1-a,y=l*d+c*p+u*x+f*g,A=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let z=Math.sqrt(v),E=Math.atan2(z,y*A);m=Math.sin(m*E)/z,a=Math.sin(a*E)/z}let C=a*A;if(l=l*m+d*C,c=c*m+p*C,u=u*m+x*C,f=f*m+g*C,m===1-a){let z=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=z,c*=z,u*=z,f*=z}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+u*f+l*p-c*d,t[e+1]=l*x+u*d+c*f-a*p,t[e+2]=c*x+u*p+a*d-l*f,t[e+3]=u*x-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(In(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new Y,Uf=new xi,as=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),ga.subVectors(this.max,yo),vr.subVectors(t.a,yo),_r.subVectors(t.b,yo),br.subVectors(t.c,yo),ws.subVectors(_r,vr),gs.subVectors(br,_r),Vs.subVectors(vr,br);let e=[0,-ws.z,ws.y,0,-gs.z,gs.y,0,-Vs.z,Vs.y,ws.z,0,-ws.x,gs.z,0,-gs.x,Vs.z,0,-Vs.x,-ws.y,ws.x,0,-gs.y,gs.x,0,-Vs.y,Vs.x,0];return!Sc(e,vr,_r,br,ga)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,vr,_r,br,ga))?!1:(va.crossVectors(ws,gs),e=[va.x,va.y,va.z],Sc(e,vr,_r,br,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ki=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ri=new Y,wa=new as,vr=new Y,_r=new Y,br=new Y,ws=new Y,gs=new Y,Vs=new Y,yo=new Y,ga=new Y,va=new Y,Hs=new Y;function Sc(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Hs.fromArray(n,s);let a=r.x*Math.abs(Hs.x)+r.y*Math.abs(Hs.y)+r.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),u=i.dot(Hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var A0=new as,xo=new Y,Mc=new Y,er=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):A0.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(xo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Mc)),this.expandByPoint(xo.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new Y,Ec=new Y,_a=new Y,vs=new Y,Tc=new Y,ba=new Y,Cc=new Y,il=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Ec.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),vs.copy(this.origin).sub(Ec);let s=t.distanceTo(e)*.5,o=-this.direction.dot(_a),a=vs.dot(this.direction),l=-vs.dot(_a),c=vs.lengthSq(),u=Math.abs(1-o*o),f,d,p,x;if(u>0)if(f=o*l-a,d=o*a-l,x=s*u,f>=0)if(d>=-x)if(d<=x){let g=1/u;f*=g,d*=g,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ec).addScaledVector(_a,d),p}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,r,s){Tc.subVectors(e,t),ba.subVectors(i,t),Cc.crossVectors(Tc,ba);let o=this.direction.dot(Cc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,t);let l=a*this.direction.dot(ba.crossVectors(vs,ba));if(l<0)return null;let c=a*this.direction.dot(Tc.cross(vs));if(c<0||l+c>o)return null;let u=-a*vs.dot(Cc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(t,e,i,r,s,o,a,l,c,u,f,d,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,f,d,p,x,g,m)}set(t,e,i,r,s,o,a,l,c,u,f,d,p,x,g,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=f,y[14]=d,y[3]=p,y[7]=x,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Ar.setFromMatrixColumn(t,0).length(),s=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,p=o*f,x=a*u,g=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,x=c*u,g=c*f;e[0]=d+g*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,x=c*u,g=c*f;e[0]=d-g*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*f,x=a*u,g=a*f;e[0]=l*u,e[4]=x*c-p,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=g-d*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+x,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*l,p=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+g,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S0,t,M0)}lookAt(t,e,i){let r=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),_s.crossVectors(i,ri),_s.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),_s.crossVectors(i,ri)),_s.normalize(),Aa.crossVectors(ri,_s),r[0]=_s.x,r[4]=Aa.x,r[8]=ri.x,r[1]=_s.y,r[5]=Aa.y,r[9]=ri.y,r[2]=_s.z,r[6]=Aa.z,r[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],y=i[14],A=i[3],v=i[7],C=i[11],z=i[15],E=r[0],N=r[4],Q=r[8],nt=r[12],S=r[1],P=r[5],gt=r[9],Mt=r[13],K=r[2],bt=r[6],ut=r[10],At=r[14],Et=r[3],St=r[7],Pt=r[11],Ut=r[15];return s[0]=o*E+a*S+l*K+c*Et,s[4]=o*N+a*P+l*bt+c*St,s[8]=o*Q+a*gt+l*ut+c*Pt,s[12]=o*nt+a*Mt+l*At+c*Ut,s[1]=u*E+f*S+d*K+p*Et,s[5]=u*N+f*P+d*bt+p*St,s[9]=u*Q+f*gt+d*ut+p*Pt,s[13]=u*nt+f*Mt+d*At+p*Ut,s[2]=x*E+g*S+m*K+y*Et,s[6]=x*N+g*P+m*bt+y*St,s[10]=x*Q+g*gt+m*ut+y*Pt,s[14]=x*nt+g*Mt+m*At+y*Ut,s[3]=A*E+v*S+C*K+z*Et,s[7]=A*N+v*P+C*bt+z*St,s[11]=A*Q+v*gt+C*ut+z*Pt,s[15]=A*nt+v*Mt+C*At+z*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],y=t[15];return x*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+g*(+e*l*p-e*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+e*c*f-e*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+y*(-r*a*u-e*l*f+e*a*d+r*o*f-i*o*d+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],y=t[15],A=f*m*c-g*d*c+g*l*p-a*m*p-f*l*y+a*d*y,v=x*d*c-u*m*c-x*l*p+o*m*p+u*l*y-o*d*y,C=u*g*c-x*f*c+x*a*p-o*g*p-u*a*y+o*f*y,z=x*f*l-u*g*l-x*a*d+o*g*d+u*a*m-o*f*m,E=e*A+i*v+r*C+s*z;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return t[0]=A*N,t[1]=(g*d*s-f*m*s-g*r*p+i*m*p+f*r*y-i*d*y)*N,t[2]=(a*m*s-g*l*s+g*r*c-i*m*c-a*r*y+i*l*y)*N,t[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*N,t[4]=v*N,t[5]=(u*m*s-x*d*s+x*r*p-e*m*p-u*r*y+e*d*y)*N,t[6]=(x*l*s-o*m*s-x*r*c+e*m*c+o*r*y-e*l*y)*N,t[7]=(o*d*s-u*l*s+u*r*c-e*d*c-o*r*p+e*l*p)*N,t[8]=C*N,t[9]=(x*f*s-u*g*s-x*i*p+e*g*p+u*i*y-e*f*y)*N,t[10]=(o*g*s-x*a*s+x*i*c-e*g*c-o*i*y+e*a*y)*N,t[11]=(u*a*s-o*f*s-u*i*c+e*f*c+o*i*p-e*a*p)*N,t[12]=z*N,t[13]=(u*g*r-x*f*r+x*i*d-e*g*d-u*i*m+e*f*m)*N,t[14]=(x*a*r-o*g*r-x*i*l+e*g*l+o*i*m-e*a*m)*N,t[15]=(o*f*r-u*a*r+u*i*l-e*f*l-o*i*d+e*a*d)*N,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,x=s*f,g=o*u,m=o*f,y=a*f,A=l*c,v=l*u,C=l*f,z=i.x,E=i.y,N=i.z;return r[0]=(1-(g+y))*z,r[1]=(p+C)*z,r[2]=(x-v)*z,r[3]=0,r[4]=(p-C)*E,r[5]=(1-(d+y))*E,r[6]=(m+A)*E,r[7]=0,r[8]=(x+v)*N,r[9]=(m-A)*N,r[10]=(1-(d+g))*N,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Ar.set(r[0],r[1],r[2]).length(),o=Ar.set(r[4],r[5],r[6]).length(),a=Ar.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],zi.copy(this);let c=1/s,u=1/o,f=1/a;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,e.setFromRotationMatrix(zi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=ss){let l=this.elements,c=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),p,x;if(a===ss)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ja)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ss){let l=this.elements,c=1/(e-t),u=1/(i-r),f=1/(o-s),d=(e+t)*c,p=(i+r)*u,x,g;if(a===ss)x=(o+s)*f,g=-2*f;else if(a===ja)x=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ar=new Y,zi=new De,S0=new Y(0,0,0),M0=new Y(1,1,1),_s=new Y,Aa=new Y,ri=new Y,Nf=new De,Ff=new xi,jn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-In(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(In(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-In(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(In(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E0=0,Of=new Y,Sr=new xi,Qi=new De,Sa=new Y,wo=new Y,T0=new Y,C0=new xi,kf=new Y(1,0,0),Gf=new Y(0,1,0),Vf=new Y(0,0,1),R0={type:"added"},z0={type:"removed"},Rc={type:"childadded",child:null},zc={type:"childremoved",child:null},Gn=class n extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Y,e=new jn,i=new xi,r=new Y(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Se}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(kf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return Of.copy(t).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(wo,Sa,this.up):Qi.lookAt(Sa,wo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(R0),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,T0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++){let s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Gn.DEFAULT_UP=new Y(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new Y,ts=new Y,Pc=new Y,es=new Y,Mr=new Y,Er=new Y,Hf=new Y,Ic=new Y,Lc=new Y,Dc=new Y,js=class n{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Pi.subVectors(t,e),r.cross(Pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Pi.subVectors(r,e),ts.subVectors(i,e),Pc.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(ts),l=Pi.dot(Pc),c=ts.dot(ts),u=ts.dot(Pc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static isFrontFacing(t,e,i,r){return Pi.subVectors(i,e),ts.subVectors(t,e),Pi.cross(ts).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Pi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Mr.subVectors(r,i),Er.subVectors(s,i),Ic.subVectors(t,i);let l=Mr.dot(Ic),c=Er.dot(Ic);if(l<=0&&c<=0)return e.copy(i);Lc.subVectors(t,r);let u=Mr.dot(Lc),f=Er.dot(Lc);if(u>=0&&f<=u)return e.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Mr,o);Dc.subVectors(t,s);let p=Mr.dot(Dc),x=Er.dot(Dc);if(x>=0&&p<=x)return e.copy(s);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Er,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Hf.subVectors(s,r),a=(f-u)/(f-u+(p-x)),e.copy(r).addScaledVector(Hf,a);let y=1/(m+g+d);return o=g*y,a=d*y,e.copy(i).addScaledVector(Mr,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=He.workingColorSpace){return this.r=t,this.g=e,this.b=i,He.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=He.workingColorSpace){if(t=w0(t,1),e=In(e,0,1),i=In(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Bc(o,s,t+1/3),this.g=Bc(o,s,t),this.b=Bc(o,s,t-1/3)}return He.toWorkingColorSpace(this,r),this}setStyle(t,e=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=Hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}copyLinearToSRGB(t){return this.r=_c(t.r),this.g=_c(t.g),this.b=_c(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return He.fromWorkingColorSpace(Nn.copy(this),t),Math.round(In(Nn.r*255,0,255))*65536+Math.round(In(Nn.g*255,0,255))*256+Math.round(In(Nn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.fromWorkingColorSpace(Nn.copy(this),e);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=He.workingColorSpace){return He.fromWorkingColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=rn){He.fromWorkingColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,r=Nn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Ma);let i=gc(bs.h,Ma.h,e),r=gc(bs.s,Ma.s,e),s=gc(bs.l,Ma.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ee;Ee.NAMES=Hd;var P0=0,ls=class extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Vr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Kc,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vr&&(i.blending=this.blending),this.side!==Rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$c&&(i.blendSrc=this.blendSrc),this.blendDst!==Kc&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},an=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var mn=new Y,Ea=new Lt,kn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Vd("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eu&&(t.usage=this.usage),t}};var sl=class extends kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var rl=class extends kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends kn{constructor(t,e,i){super(new Float32Array(t),e,i)}},I0=0,yi=new De,Uc=new Gn,Tr=new Y,oi=new as,go=new as,En=new Y,je=class n extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gd(t)?rl:sl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Se().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];go.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(oi.min,go.min),oi.expandByPoint(En),En.addVectors(oi.max,go.max),oi.expandByPoint(En)):(oi.expandByPoint(go.min),oi.expandByPoint(go.max))}oi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)En.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(En));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)En.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(t,c),En.add(Tr)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let Q=0;Q<i.count;Q++)a[Q]=new Y,l[Q]=new Y;let c=new Y,u=new Y,f=new Y,d=new Lt,p=new Lt,x=new Lt,g=new Y,m=new Y;function y(Q,nt,S){c.fromBufferAttribute(i,Q),u.fromBufferAttribute(i,nt),f.fromBufferAttribute(i,S),d.fromBufferAttribute(s,Q),p.fromBufferAttribute(s,nt),x.fromBufferAttribute(s,S),u.sub(c),f.sub(c),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),a[Q].add(g),a[nt].add(g),a[S].add(g),l[Q].add(m),l[nt].add(m),l[S].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let Q=0,nt=A.length;Q<nt;++Q){let S=A[Q],P=S.start,gt=S.count;for(let Mt=P,K=P+gt;Mt<K;Mt+=3)y(t.getX(Mt+0),t.getX(Mt+1),t.getX(Mt+2))}let v=new Y,C=new Y,z=new Y,E=new Y;function N(Q){z.fromBufferAttribute(r,Q),E.copy(z);let nt=a[Q];v.copy(nt),v.sub(z.multiplyScalar(z.dot(nt))).normalize(),C.crossVectors(E,nt);let P=C.dot(l[Q])<0?-1:1;o.setXYZW(Q,v.x,v.y,v.z,P)}for(let Q=0,nt=A.length;Q<nt;++Q){let S=A[Q],P=S.start,gt=S.count;for(let Mt=P,K=P+gt;Mt<K;Mt+=3)N(t.getX(Mt+0)),N(t.getX(Mt+1)),N(t.getX(Mt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,f=new Y;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let y=0;y<u;y++)d[x++]=c[p++]}return new kn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new De,Ws=new il,Ta=new er,qf=new Y,Cr=new Y,Rr=new Y,zr=new Y,Nc=new Y,Ca=new Y,Ra=new Lt,za=new Lt,Pa=new Lt,Xf=new Y,Yf=new Y,Jf=new Y,Ia=new Y,La=new Y,Le=class extends Gn{constructor(t=new je,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Nc.fromBufferAttribute(f,t),o?Ca.addScaledVector(Nc,u):Ca.addScaledVector(Nc.sub(e),u))}e.add(Ca)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ws.copy(t.ray).recast(t.near),!(Ta.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Ta,qf)===null||Ws.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&(Wf.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],y=o[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let C=A,z=v;C<z;C+=3){let E=a.getX(C),N=a.getX(C+1),Q=a.getX(C+2);r=Da(this,y,t,i,c,u,f,E,N,Q),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,y=g;m<y;m+=3){let A=a.getX(m),v=a.getX(m+1),C=a.getX(m+2);r=Da(this,o,t,i,c,u,f,A,v,C),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],y=o[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let C=A,z=v;C<z;C+=3){let E=C,N=C+1,Q=C+2;r=Da(this,y,t,i,c,u,f,E,N,Q),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,y=g;m<y;m+=3){let A=m,v=m+1,C=m+2;r=Da(this,o,t,i,c,u,f,A,v,C),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function L0(n,t,e,i,r,s,o,a){let l;if(t.side===On?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Rs,a),l===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:n}}function Da(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,Cr),n.getVertexPosition(l,Rr),n.getVertexPosition(c,zr);let u=L0(n,t,e,i,Cr,Rr,zr,Ia);if(u){r&&(Ra.fromBufferAttribute(r,a),za.fromBufferAttribute(r,l),Pa.fromBufferAttribute(r,c),u.uv=js.getInterpolation(Ia,Cr,Rr,zr,Ra,za,Pa,new Lt)),s&&(Ra.fromBufferAttribute(s,a),za.fromBufferAttribute(s,l),Pa.fromBufferAttribute(s,c),u.uv1=js.getInterpolation(Ia,Cr,Rr,zr,Ra,za,Pa,new Lt)),o&&(Xf.fromBufferAttribute(o,a),Yf.fromBufferAttribute(o,l),Jf.fromBufferAttribute(o,c),u.normal=js.getInterpolation(Ia,Cr,Rr,zr,Xf,Yf,Jf,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Y,materialIndex:0};js.getNormal(Cr,Rr,zr,f.normal),u.face=f}return u}var Ne=class n extends je{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,o,s,0),x("z","y","x",1,-1,i,e,-t,o,s,1),x("x","z","y",1,1,t,i,e,r,o,2),x("x","z","y",1,-1,t,i,-e,r,o,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function x(g,m,y,A,v,C,z,E,N,Q,nt){let S=C/N,P=z/Q,gt=C/2,Mt=z/2,K=E/2,bt=N+1,ut=Q+1,At=0,Et=0,St=new Y;for(let Pt=0;Pt<ut;Pt++){let Ut=Pt*P-Mt;for(let Gt=0;Gt<bt;Gt++){let J=Gt*S-gt;St[g]=J*A,St[m]=Ut*v,St[y]=K,c.push(St.x,St.y,St.z),St[g]=0,St[m]=0,St[y]=E>0?1:-1,u.push(St.x,St.y,St.z),f.push(Gt/N),f.push(1-Pt/Q),At+=1}}for(let Pt=0;Pt<Q;Pt++)for(let Ut=0;Ut<N;Ut++){let Gt=d+Ut+bt*Pt,J=d+Ut+bt*(Pt+1),G=d+(Ut+1)+bt*(Pt+1),D=d+(Ut+1)+bt*Pt;l.push(Gt,J,D),l.push(J,G,D),Et+=6}a.addGroup(p,Et,nt),p+=Et,d+=At}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Jr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function qn(n){let t={};for(let e=0;e<n.length;e++){let i=Jr(n[e]);for(let r in i)t[r]=i[r]}return t}function D0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wd(n){return n.getRenderTarget()===null?n.outputColorSpace:He.workingColorSpace}var B0={clone:Jr,merge:qn},U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=D0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ol=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ss}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},As=new Y,Zf=new Lt,$f=new Lt,Fn=class extends ol{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=iu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return iu*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Zf,$f),e.subVectors($f,Zf)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pr=-90,Ir=1,au=class extends Gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fn(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let s=new Fn(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let o=new Fn(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let a=new Fn(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let l=new Fn(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new Fn(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ss)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},al=class extends Kn{constructor(t,e,i,r,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:qr,super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lu=class extends os{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new al(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ne(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Es});s.uniforms.tEquirect.value=e;let o=new Le(r,s),a=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Tn),new au(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Fc=new Y,F0=new Y,O0=new Se,is=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Fc.subVectors(i,e).cross(F0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Fc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||O0.getNormalMatrix(t),r=this.coplanarPoint(Fc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new er,Ba=new Y,Io=class{constructor(t=new is,e=new is,i=new is,r=new is,s=new is,o=new is){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ss){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],A=r[13],v=r[14],C=r[15];if(i[0].setComponents(l-s,d-c,m-p,C-y).normalize(),i[1].setComponents(l+s,d+c,m+p,C+y).normalize(),i[2].setComponents(l+o,d+u,m+x,C+A).normalize(),i[3].setComponents(l-o,d-u,m-x,C-A).normalize(),i[4].setComponents(l-a,d-f,m-g,C-v).normalize(),e===ss)i[5].setComponents(l+a,d+f,m+g,C+v).normalize();else if(e===ja)i[5].setComponents(a,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){return qs.center.set(0,0,0),qs.radius=.7071067811865476,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Ba.x=r.normal.x>0?t.max.x:t.min.x,Ba.y=r.normal.y>0?t.max.y:t.min.y,Ba.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function k0(n,t){let e=t.isWebGL2,i=new WeakMap;function r(c,u){let f=c.array,d=c.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,f,d),c.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,u,f){let d=u.array,p=u._updateRange,x=u.updateRanges;if(n.bindBuffer(f,c),p.count===-1&&x.length===0&&n.bufferSubData(f,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){let y=x[g];e?n.bufferSubData(f,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count):n.bufferSubData(f,y.start*d.BYTES_PER_ELEMENT,d.subarray(y.start,y.start+y.count))}u.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,r(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,u),f.version=c.version}}return{get:o,remove:a,update:l}}var ln=class n extends je{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=t/a,d=e/l,p=[],x=[],g=[],m=[];for(let y=0;y<u;y++){let A=y*d-o;for(let v=0;v<c;v++){let C=v*f-s;x.push(C,-A,0),g.push(0,0,1),m.push(v/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let A=0;A<a;A++){let v=A+c*y,C=A+c*(y+1),z=A+1+c*(y+1),E=A+1+c*y;p.push(v,C,E),p.push(C,z,E)}this.setIndex(p),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ty=`#ifdef USE_IRIDESCENCE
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
#endif`,ey=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,uy=`#define PI 3.141592653589793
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
} // validated`,hy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fy=`vec3 transformedNormal = objectNormal;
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
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,my=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",wy=`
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
}`,gy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,My=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cy=`#ifdef USE_GRADIENTMAP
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
}`,Ry=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,zy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ly=`uniform bool receiveShadow;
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
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,By=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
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
#endif`,ky=`struct PhysicalMaterial {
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
}`,Gy=`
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n1=`#ifdef USE_MORPHNORMALS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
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
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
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
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,J1=`#if DEPTH_PACKING == 3200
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
}`,Z1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,ux=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:G0,alphahash_pars_fragment:V0,alphamap_fragment:H0,alphamap_pars_fragment:W0,alphatest_fragment:q0,alphatest_pars_fragment:X0,aomap_fragment:Y0,aomap_pars_fragment:J0,batching_pars_vertex:Z0,batching_vertex:$0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:ty,bumpmap_pars_fragment:ey,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ry,color_fragment:oy,color_pars_fragment:ay,color_pars_vertex:ly,color_vertex:cy,common:uy,cube_uv_reflection_fragment:hy,defaultnormal_vertex:fy,displacementmap_pars_vertex:dy,displacementmap_vertex:py,emissivemap_fragment:my,emissivemap_pars_fragment:yy,colorspace_fragment:xy,colorspace_pars_fragment:wy,envmap_fragment:gy,envmap_common_pars_fragment:vy,envmap_pars_fragment:_y,envmap_pars_vertex:by,envmap_physical_pars_fragment:Dy,envmap_vertex:Ay,fog_vertex:Sy,fog_pars_vertex:My,fog_fragment:Ey,fog_pars_fragment:Ty,gradientmap_pars_fragment:Cy,lightmap_fragment:Ry,lightmap_pars_fragment:zy,lights_lambert_fragment:Py,lights_lambert_pars_fragment:Iy,lights_pars_begin:Ly,lights_toon_fragment:By,lights_toon_pars_fragment:Uy,lights_phong_fragment:Ny,lights_phong_pars_fragment:Fy,lights_physical_fragment:Oy,lights_physical_pars_fragment:ky,lights_fragment_begin:Gy,lights_fragment_maps:Vy,lights_fragment_end:Hy,logdepthbuf_fragment:Wy,logdepthbuf_pars_fragment:qy,logdepthbuf_pars_vertex:Xy,logdepthbuf_vertex:Yy,map_fragment:Jy,map_pars_fragment:Zy,map_particle_fragment:$y,map_particle_pars_fragment:Ky,metalnessmap_fragment:jy,metalnessmap_pars_fragment:Qy,morphinstance_vertex:t1,morphcolor_vertex:e1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:s1,normal_fragment_begin:r1,normal_fragment_maps:o1,normal_pars_fragment:a1,normal_pars_vertex:l1,normal_vertex:c1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:y1,premultiplied_alpha_fragment:x1,project_vertex:w1,dithering_fragment:g1,dithering_pars_fragment:v1,roughnessmap_fragment:_1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:S1,shadowmap_vertex:M1,shadowmask_pars_fragment:E1,skinbase_vertex:T1,skinning_pars_vertex:C1,skinning_vertex:R1,skinnormal_vertex:z1,specularmap_fragment:P1,specularmap_pars_fragment:I1,tonemapping_fragment:L1,tonemapping_pars_fragment:D1,transmission_fragment:B1,transmission_pars_fragment:U1,uv_pars_fragment:N1,uv_pars_vertex:F1,uv_vertex:O1,worldpos_vertex:k1,background_vert:G1,background_frag:V1,backgroundCube_vert:H1,backgroundCube_frag:W1,cube_vert:q1,cube_frag:X1,depth_vert:Y1,depth_frag:J1,distanceRGBA_vert:Z1,distanceRGBA_frag:$1,equirect_vert:K1,equirect_frag:j1,linedashed_vert:Q1,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:ux,meshphysical_vert:hx,meshphysical_frag:fx,meshtoon_vert:dx,meshtoon_frag:px,points_vert:mx,points_frag:yx,shadow_vert:xx,shadow_frag:wx,sprite_vert:gx,sprite_frag:vx},qt={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Hi={basic:{uniforms:qn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:qn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:qn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:qn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:qn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:qn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:qn([qt.points,qt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:qn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:qn([qt.common,qt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:qn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:qn([qt.sprite,qt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:qn([qt.common,qt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:qn([qt.lights,qt.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Hi.physical={uniforms:qn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Ua={r:0,b:0,g:0},Xs=new jn,_x=new De;function bx(n,t,e,i,r,s,o){let a=new Ee(0),l=s===!0?0:1,c,u,f=null,d=0,p=null;function x(m,y){let A=!1,v=y.isScene===!0?y.background:null;v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v===null?g(a,l):v&&v.isColor&&(g(v,1),A=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===El)?(u===void 0&&(u=new Le(new Ne(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Jr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,E,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Xs.copy(y.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Xs)),u.material.toneMapped=He.getTransfer(v.colorSpace)!==Ze,(f!==v||d!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Le(new ln(2,2),new Yi({name:"BackgroundMaterial",uniforms:Jr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=He.getTransfer(v.colorSpace)!==Ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,y){m.getRGB(Ua,Wd(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(a,l)},render:x}}function Ax(n,t,e,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null),c=l,u=!1;function f(K,bt,ut,At,Et){let St=!1;if(o){let Pt=g(At,ut,bt);c!==Pt&&(c=Pt,p(c.object)),St=y(K,At,ut,Et),St&&A(K,At,ut,Et)}else{let Pt=bt.wireframe===!0;(c.geometry!==At.id||c.program!==ut.id||c.wireframe!==Pt)&&(c.geometry=At.id,c.program=ut.id,c.wireframe=Pt,St=!0)}Et!==null&&e.update(Et,n.ELEMENT_ARRAY_BUFFER),(St||u)&&(u=!1,Q(K,bt,ut,At),Et!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Et).buffer))}function d(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(K){return i.isWebGL2?n.bindVertexArray(K):s.bindVertexArrayOES(K)}function x(K){return i.isWebGL2?n.deleteVertexArray(K):s.deleteVertexArrayOES(K)}function g(K,bt,ut){let At=ut.wireframe===!0,Et=a[K.id];Et===void 0&&(Et={},a[K.id]=Et);let St=Et[bt.id];St===void 0&&(St={},Et[bt.id]=St);let Pt=St[At];return Pt===void 0&&(Pt=m(d()),St[At]=Pt),Pt}function m(K){let bt=[],ut=[],At=[];for(let Et=0;Et<r;Et++)bt[Et]=0,ut[Et]=0,At[Et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:bt,enabledAttributes:ut,attributeDivisors:At,object:K,attributes:{},index:null}}function y(K,bt,ut,At){let Et=c.attributes,St=bt.attributes,Pt=0,Ut=ut.getAttributes();for(let Gt in Ut)if(Ut[Gt].location>=0){let G=Et[Gt],D=St[Gt];if(D===void 0&&(Gt==="instanceMatrix"&&K.instanceMatrix&&(D=K.instanceMatrix),Gt==="instanceColor"&&K.instanceColor&&(D=K.instanceColor)),G===void 0||G.attribute!==D||D&&G.data!==D.data)return!0;Pt++}return c.attributesNum!==Pt||c.index!==At}function A(K,bt,ut,At){let Et={},St=bt.attributes,Pt=0,Ut=ut.getAttributes();for(let Gt in Ut)if(Ut[Gt].location>=0){let G=St[Gt];G===void 0&&(Gt==="instanceMatrix"&&K.instanceMatrix&&(G=K.instanceMatrix),Gt==="instanceColor"&&K.instanceColor&&(G=K.instanceColor));let D={};D.attribute=G,G&&G.data&&(D.data=G.data),Et[Gt]=D,Pt++}c.attributes=Et,c.attributesNum=Pt,c.index=At}function v(){let K=c.newAttributes;for(let bt=0,ut=K.length;bt<ut;bt++)K[bt]=0}function C(K){z(K,0)}function z(K,bt){let ut=c.newAttributes,At=c.enabledAttributes,Et=c.attributeDivisors;ut[K]=1,At[K]===0&&(n.enableVertexAttribArray(K),At[K]=1),Et[K]!==bt&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](K,bt),Et[K]=bt)}function E(){let K=c.newAttributes,bt=c.enabledAttributes;for(let ut=0,At=bt.length;ut<At;ut++)bt[ut]!==K[ut]&&(n.disableVertexAttribArray(ut),bt[ut]=0)}function N(K,bt,ut,At,Et,St,Pt){Pt===!0?n.vertexAttribIPointer(K,bt,ut,Et,St):n.vertexAttribPointer(K,bt,ut,At,Et,St)}function Q(K,bt,ut,At){if(i.isWebGL2===!1&&(K.isInstancedMesh||At.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let Et=At.attributes,St=ut.getAttributes(),Pt=bt.defaultAttributeValues;for(let Ut in St){let Gt=St[Ut];if(Gt.location>=0){let J=Et[Ut];if(J===void 0&&(Ut==="instanceMatrix"&&K.instanceMatrix&&(J=K.instanceMatrix),Ut==="instanceColor"&&K.instanceColor&&(J=K.instanceColor)),J!==void 0){let G=J.normalized,D=J.itemSize,k=e.get(J);if(k===void 0)continue;let ot=k.buffer,U=k.type,H=k.bytesPerElement,st=i.isWebGL2===!0&&(U===n.INT||U===n.UNSIGNED_INT||J.gpuType===Id);if(J.isInterleavedBufferAttribute){let mt=J.data,L=mt.stride,rt=J.offset;if(mt.isInstancedInterleavedBuffer){for(let tt=0;tt<Gt.locationSize;tt++)z(Gt.location+tt,mt.meshPerAttribute);K.isInstancedMesh!==!0&&At._maxInstanceCount===void 0&&(At._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let tt=0;tt<Gt.locationSize;tt++)C(Gt.location+tt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let tt=0;tt<Gt.locationSize;tt++)N(Gt.location+tt,D/Gt.locationSize,U,G,L*H,(rt+D/Gt.locationSize*tt)*H,st)}else{if(J.isInstancedBufferAttribute){for(let mt=0;mt<Gt.locationSize;mt++)z(Gt.location+mt,J.meshPerAttribute);K.isInstancedMesh!==!0&&At._maxInstanceCount===void 0&&(At._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let mt=0;mt<Gt.locationSize;mt++)C(Gt.location+mt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let mt=0;mt<Gt.locationSize;mt++)N(Gt.location+mt,D/Gt.locationSize,U,G,D*H,D/Gt.locationSize*mt*H,st)}}else if(Pt!==void 0){let G=Pt[Ut];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(Gt.location,G);break;case 3:n.vertexAttrib3fv(Gt.location,G);break;case 4:n.vertexAttrib4fv(Gt.location,G);break;default:n.vertexAttrib1fv(Gt.location,G)}}}}E()}function nt(){gt();for(let K in a){let bt=a[K];for(let ut in bt){let At=bt[ut];for(let Et in At)x(At[Et].object),delete At[Et];delete bt[ut]}delete a[K]}}function S(K){if(a[K.id]===void 0)return;let bt=a[K.id];for(let ut in bt){let At=bt[ut];for(let Et in At)x(At[Et].object),delete At[Et];delete bt[ut]}delete a[K.id]}function P(K){for(let bt in a){let ut=a[bt];if(ut[K.id]===void 0)continue;let At=ut[K.id];for(let Et in At)x(At[Et].object),delete At[Et];delete ut[K.id]}}function gt(){Mt(),u=!0,c!==l&&(c=l,p(c.object))}function Mt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:gt,resetDefaultState:Mt,dispose:nt,releaseStatesOfGeometry:S,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:C,disableUnusedAttributes:E}}function Sx(n,t,e,i){let r=i.isWebGL2,s;function o(u){s=u}function a(u,f){n.drawArrays(s,u,f),e.update(f,s,1)}function l(u,f,d){if(d===0)return;let p,x;if(r)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](s,u,f,d),e.update(f,s,d)}function c(u,f,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(u[x],f[x]);else{p.multiDrawArraysWEBGL(s,u,0,f,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Mx(n,t,e){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,C=o||t.has("OES_texture_float"),z=v&&C,E=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:A,vertexTextures:v,floatFragmentTextures:C,floatVertexTextures:z,maxSamples:E}}function Ex(n){let t=this,e=null,i=0,r=!1,s=!1,o=new is,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,y=n.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{let A=s?0:i,v=A*4,C=y.clippingState||null;l.value=C,C=u(x,d,v,p);for(let z=0;z!==v;++z)C[z]=e[z];y.clippingState=C,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,p,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let y=p+g*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<y)&&(m=new Float32Array(y));for(let v=0,C=p;v!==g;++v,C+=4)o.copy(f[v]).applyMatrix4(A,a),o.normal.toArray(m,C),m[C+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Tx(n){let t=new WeakMap;function e(o,a){return a===jc?o.mapping=qr:a===Qc&&(o.mapping=Xr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===jc||a===Qc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ll=class extends ol{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Or=4,Kf=[.125,.215,.35,.446,.526,.582],$s=20,Oc=new ll,jf=new Ee,kc=null,Gc=0,Vc=0,Js=(1+Math.sqrt(5))/2,Lr=1/Js,Qf=[new Y(1,1,1),new Y(-1,1,1),new Y(1,1,-1),new Y(-1,1,-1),new Y(0,Js,Lr),new Y(0,Js,-Lr),new Y(Lr,0,Js),new Y(-Lr,0,Js),new Y(Js,Lr,0),new Y(-Js,Lr,0)],cl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){kc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,Gc,Vc),t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qr||t.mapping===Xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:zo,format:Ii,colorSpace:Ls,depthBuffer:!1},r=td(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cx(s)),this._blurMaterial=Rx(s,t,e)}return r}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,Oc)}_sceneToCubeUV(t,e,i,r){let a=new Fn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jf),u.toneMapping=Xi,u.autoClear=!1;let p=new an({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),x=new Le(new Ne,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(jf),g=!0);for(let y=0;y<6;y++){let A=y%3;A===0?(a.up.set(0,l[y],0),a.lookAt(c[y],0,0)):A===1?(a.up.set(0,0,l[y]),a.lookAt(0,c[y],0)):(a.up.set(0,l[y],0),a.lookAt(0,0,c[y]));let v=this._cubeSize;Na(r,A*v,y>2?v:0,v,v),u.setRenderTarget(r),g&&u.render(x,a),u.render(t,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===qr||t.mapping===Xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Na(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Oc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qf[(r-1)%Qf.length];this._blur(t,r-1,r,s,o)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Le(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*$s-1),g=s/x,m=isFinite(s)?1+Math.floor(u*g):$s;m>$s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$s}`);let y=[],A=0;for(let N=0;N<$s;++N){let Q=N/g,nt=Math.exp(-Q*Q/2);y.push(nt),N===0?A+=nt:N<m&&(A+=2*nt)}for(let N=0;N<y.length;N++)y[N]=y[N]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=y,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let C=this._sizeLods[r],z=3*C*(r>v-Or?r-v+Or:0),E=4*(this._cubeSize-C);Na(e,z,E,3*C,2*C),l.setRenderTarget(e),l.render(f,Oc)}};function Cx(n){let t=[],e=[],i=[],r=n,s=n-Or+1+Kf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Or?l=Kf[o-n+Or-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,g=3,m=2,y=1,A=new Float32Array(g*x*p),v=new Float32Array(m*x*p),C=new Float32Array(y*x*p);for(let E=0;E<p;E++){let N=E%3*2/3-1,Q=E>2?0:-1,nt=[N,Q,0,N+2/3,Q,0,N+2/3,Q+1,0,N,Q,0,N+2/3,Q+1,0,N,Q+1,0];A.set(nt,g*x*E),v.set(d,m*x*E);let S=[E,E,E,E,E,E];C.set(S,y*x*E)}let z=new je;z.setAttribute("position",new kn(A,g)),z.setAttribute("uv",new kn(v,m)),z.setAttribute("faceIndex",new kn(C,y)),t.push(z),r>Or&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function td(n,t,e){let i=new os(n,t,e);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Na(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Rx(n,t,e){let i=new Float32Array($s),r=new Y(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function ed(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function nd(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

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
	`}function zx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===jc||l===Qc,u=l===qr||l===Xr;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new cl(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||u&&f&&r(f)){e===null&&(e=new cl(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Px(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let r=e(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ix(n,t,e,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,y=g.length;m<y;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let g=p[x];for(let m=0,y=g.length;m<y;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,x=f.attributes.position,g=0;if(p!==null){let A=p.array;g=p.version;for(let v=0,C=A.length;v<C;v+=3){let z=A[v+0],E=A[v+1],N=A[v+2];d.push(z,E,E,N,N,z)}}else if(x!==void 0){let A=x.array;g=x.version;for(let v=0,C=A.length/3-1;v<C;v+=3){let z=v+0,E=v+1,N=v+2;d.push(z,E,E,N,N,z)}}else return;let m=new(Gd(d)?rl:sl)(d,1);m.version=g;let y=s.get(f);y&&t.remove(y),s.set(f,m)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Lx(n,t,e,i){let r=i.isWebGL2,s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,x){n.drawElements(s,x,a,p*l),e.update(x,s,1)}function f(p,x,g){if(g===0)return;let m,y;if(r)m=n,y="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](s,x,a,p*l,g),e.update(x,s,g)}function d(p,x,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<g;y++)this.render(p[y]/l,x[y]);else{m.multiDrawElementsWEBGL(s,x,0,a,p,0,g);let y=0;for(let A=0;A<g;A++)y+=x[A];e.update(y,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=d}function Dx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Bx(n,t){return n[0]-t[0]}function Ux(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Nx(n,t,e){let i={},r=new Float32Array(8),s=new WeakMap,o=new Ke,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=p!==void 0?p.length:0,g=s.get(u);if(g===void 0||g.count!==x){let gt=function(){S.dispose(),s.delete(u),u.removeEventListener("dispose",gt)};g!==void 0&&g.texture.dispose();let m=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,A=u.morphAttributes.color!==void 0,v=u.morphAttributes.position||[],C=u.morphAttributes.normal||[],z=u.morphAttributes.color||[],E=0;m===!0&&(E=1),y===!0&&(E=2),A===!0&&(E=3);let N=u.attributes.position.count*E,Q=1;N>t.maxTextureSize&&(Q=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);let nt=new Float32Array(N*Q*4*x),S=new nl(nt,N,Q,x);S.type=Wi,S.needsUpdate=!0;let P=E*4;for(let Mt=0;Mt<x;Mt++){let K=v[Mt],bt=C[Mt],ut=z[Mt],At=N*Q*4*Mt;for(let Et=0;Et<K.count;Et++){let St=Et*P;m===!0&&(o.fromBufferAttribute(K,Et),nt[At+St+0]=o.x,nt[At+St+1]=o.y,nt[At+St+2]=o.z,nt[At+St+3]=0),y===!0&&(o.fromBufferAttribute(bt,Et),nt[At+St+4]=o.x,nt[At+St+5]=o.y,nt[At+St+6]=o.z,nt[At+St+7]=0),A===!0&&(o.fromBufferAttribute(ut,Et),nt[At+St+8]=o.x,nt[At+St+9]=o.y,nt[At+St+10]=o.z,nt[At+St+11]=ut.itemSize===4?o.w:1)}}g={count:x,texture:S,size:new Lt(N,Q)},s.set(u,g),u.addEventListener("dispose",gt)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let A=0;A<d.length;A++)m+=d[A];let y=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",y),f.getUniforms().setValue(n,"morphTargetInfluences",d)}f.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let p=d===void 0?0:d.length,x=i[u.id];if(x===void 0||x.length!==p){x=[];for(let v=0;v<p;v++)x[v]=[v,0];i[u.id]=x}for(let v=0;v<p;v++){let C=x[v];C[0]=v,C[1]=d[v]}x.sort(Ux);for(let v=0;v<8;v++)v<p&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Bx);let g=u.morphAttributes.position,m=u.morphAttributes.normal,y=0;for(let v=0;v<8;v++){let C=a[v],z=C[0],E=C[1];z!==Number.MAX_SAFE_INTEGER&&E?(g&&u.getAttribute("morphTarget"+v)!==g[z]&&u.setAttribute("morphTarget"+v,g[z]),m&&u.getAttribute("morphNormal"+v)!==m[z]&&u.setAttribute("morphNormal"+v,m[z]),r[v]=E,y+=E):(g&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),r[v]=0)}let A=u.morphTargetsRelative?1:1-y;f.getUniforms().setValue(n,"morphTargetBaseInfluence",A),f.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Fx(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var ul=class extends Kn{constructor(t,e,i,r,s,o,a,l,c,u){if(u=u!==void 0?u:tr,u!==tr&&u!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===tr&&(i=Ms),i===void 0&&u===Yr&&(i=Qs),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xd=new Kn,Yd=new ul(1,1);Yd.compareFunction=kd;var Jd=new nl,Zd=new ou,$d=new al,id=[],sd=[],rd=new Float32Array(16),od=new Float32Array(9),ad=new Float32Array(4);function Qr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=id[r];if(s===void 0&&(s=new Float32Array(r),id[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cl(n,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;ad.set(i),n.uniformMatrix2fv(this.addr,!1,ad),_n(e,i)}}function Wx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),_n(e,i)}}function qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;rd.set(i),n.uniformMatrix4fv(this.addr,!1,rd),_n(e,i)}}function Xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function $x(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function tw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?Yd:Xd;e.setTexture2D(t||s,r)}function ew(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Zd,r)}function nw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||$d,r)}function iw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Jd,r)}function sw(n){switch(n){case 5126:return Ox;case 35664:return kx;case 35665:return Gx;case 35666:return Vx;case 35674:return Hx;case 35675:return Wx;case 35676:return qx;case 5124:case 35670:return Xx;case 35667:case 35671:return Yx;case 35668:case 35672:return Jx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return tw;case 35679:case 36299:case 36307:return ew;case 35680:case 36300:case 36308:case 36293:return nw;case 36289:case 36303:case 36311:case 36292:return iw}}function rw(n,t){n.uniform1fv(this.addr,t)}function ow(n,t){let e=Qr(t,this.size,2);n.uniform2fv(this.addr,e)}function aw(n,t){let e=Qr(t,this.size,3);n.uniform3fv(this.addr,e)}function lw(n,t){let e=Qr(t,this.size,4);n.uniform4fv(this.addr,e)}function cw(n,t){let e=Qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uw(n,t){let e=Qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hw(n,t){let e=Qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fw(n,t){n.uniform1iv(this.addr,t)}function dw(n,t){n.uniform2iv(this.addr,t)}function pw(n,t){n.uniform3iv(this.addr,t)}function mw(n,t){n.uniform4iv(this.addr,t)}function yw(n,t){n.uniform1uiv(this.addr,t)}function xw(n,t){n.uniform2uiv(this.addr,t)}function ww(n,t){n.uniform3uiv(this.addr,t)}function gw(n,t){n.uniform4uiv(this.addr,t)}function vw(n,t,e){let i=this.cache,r=t.length,s=Cl(e,r);vn(i,s)||(n.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Xd,s[o])}function _w(n,t,e){let i=this.cache,r=t.length,s=Cl(e,r);vn(i,s)||(n.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Zd,s[o])}function bw(n,t,e){let i=this.cache,r=t.length,s=Cl(e,r);vn(i,s)||(n.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||$d,s[o])}function Aw(n,t,e){let i=this.cache,r=t.length,s=Cl(e,r);vn(i,s)||(n.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Jd,s[o])}function Sw(n){switch(n){case 5126:return rw;case 35664:return ow;case 35665:return aw;case 35666:return lw;case 35674:return cw;case 35675:return uw;case 35676:return hw;case 5124:case 35670:return fw;case 35667:case 35671:return dw;case 35668:case 35672:return pw;case 35669:case 35673:return mw;case 5125:return yw;case 36294:return xw;case 36295:return ww;case 36296:return gw;case 35678:case 36198:case 36298:case 36306:case 35682:return vw;case 35679:case 36299:case 36307:return _w;case 35680:case 36300:case 36308:case 36293:return bw;case 36289:case 36303:case 36311:case 36292:return Aw}}var cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sw(e.type)}},uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sw(e.type)}},hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function ld(n,t){n.seq.push(t),n.map[t.id]=t}function Mw(n,t,e){let i=n.name,r=i.length;for(Hc.lastIndex=0;;){let s=Hc.exec(i),o=Hc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ld(e,c===void 0?new cu(a,n,t):new uu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new hu(a),ld(e,f)),e=f}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Mw(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function cd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ew=37297,Tw=0;function Cw(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Rw(n){let t=He.getPrimaries(He.workingColorSpace),e=He.getPrimaries(n),i;switch(t===e?i="":t===Ka&&e===$a?i="LinearDisplayP3ToLinearSRGB":t===$a&&e===Ka&&(i="LinearSRGBToLinearDisplayP3"),n){case Ls:case Tl:return[i,"LinearTransferOETF"];case rn:case Ju:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ud(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Cw(n.getShaderSource(t),o)}else return r}function zw(n,t){let e=Rw(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Pw(n,t){let e;switch(t){case Jm:e="Linear";break;case Zm:e="Reinhard";break;case $m:e="OptimizedCineon";break;case Km:e="ACESFilmic";break;case Qm:e="AgX";break;case t0:e="Neutral";break;case jm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Iw(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(kr).join(`
`)}function Lw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Dw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function kr(n){return n!==""}function hd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(n){return n.replace(Uw,Fw)}var Nw=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Fw(n,t){let e=Ae[t];if(e===void 0){let i=Nw.get(t);if(i!==void 0)e=Ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return fu(e)}var Ow=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(n){return n.replace(Ow,kw)}function kw(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Gw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function Vw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Xr:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hw(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xr&&(t="ENVMAP_MODE_REFRACTION"),t}function Ww(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qu:t="ENVMAP_BLENDING_MULTIPLY";break;case Xm:t="ENVMAP_BLENDING_MIX";break;case Ym:t="ENVMAP_BLENDING_ADD";break}return t}function qw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xw(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gw(e),c=Vw(e),u=Hw(e),f=Ww(e),d=qw(e),p=e.isWebGL2?"":Iw(e),x=Lw(e),g=Dw(s),m=r.createProgram(),y,A,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),y.length>0&&(y+=`
`),A=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(kr).join(`
`),A.length>0&&(A+=`
`)):(y=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),A=[p,pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Pw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,zw("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=fu(o),o=hd(o,e),o=fd(o,e),a=fu(a),a=hd(a,e),a=fd(a,e),o=dd(o),a=dd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let C=v+y+o,z=v+A+a,E=cd(r,r.VERTEX_SHADER,C),N=cd(r,r.FRAGMENT_SHADER,z);r.attachShader(m,E),r.attachShader(m,N),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function Q(gt){if(n.debug.checkShaderErrors){let Mt=r.getProgramInfoLog(m).trim(),K=r.getShaderInfoLog(E).trim(),bt=r.getShaderInfoLog(N).trim(),ut=!0,At=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(ut=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,E,N);else{let Et=ud(r,E,"vertex"),St=ud(r,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+gt.name+`
Material Type: `+gt.type+`

Program Info Log: `+Mt+`
`+Et+`
`+St)}else Mt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Mt):(K===""||bt==="")&&(At=!1);At&&(gt.diagnostics={runnable:ut,programLog:Mt,vertexShader:{log:K,prefix:y},fragmentShader:{log:bt,prefix:A}})}r.deleteShader(E),r.deleteShader(N),nt=new Wr(r,m),S=Bw(r,m)}let nt;this.getUniforms=function(){return nt===void 0&&Q(this),nt};let S;this.getAttributes=function(){return S===void 0&&Q(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,Ew)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tw++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=N,this}var Yw=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pu(t),e.set(t,i)),i}},pu=class{constructor(t){this.id=Yw++,this.code=t,this.usedTimes=0}};function Jw(n,t,e,i,r,s,o){let a=new Po,l=new du,c=new Set,u=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,p=r.vertexTextures,x=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function y(S,P,gt,Mt,K){let bt=Mt.fog,ut=K.geometry,At=S.isMeshStandardMaterial?Mt.environment:null,Et=(S.isMeshStandardMaterial?e:t).get(S.envMap||At),St=Et&&Et.mapping===El?Et.image.height:null,Pt=g[S.type];S.precision!==null&&(x=r.getMaxPrecision(S.precision),x!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",x,"instead."));let Ut=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Gt=Ut!==void 0?Ut.length:0,J=0;ut.morphAttributes.position!==void 0&&(J=1),ut.morphAttributes.normal!==void 0&&(J=2),ut.morphAttributes.color!==void 0&&(J=3);let G,D,k,ot;if(Pt){let Oe=Hi[Pt];G=Oe.vertexShader,D=Oe.fragmentShader}else G=S.vertexShader,D=S.fragmentShader,l.update(S),k=l.getVertexShaderID(S),ot=l.getFragmentShaderID(S);let U=n.getRenderTarget(),H=K.isInstancedMesh===!0,st=K.isBatchedMesh===!0,mt=!!S.map,L=!!S.matcap,rt=!!Et,tt=!!S.aoMap,yt=!!S.lightMap,ht=!!S.bumpMap,Bt=!!S.normalMap,It=!!S.displacementMap,Tt=!!S.emissiveMap,Dt=!!S.metalnessMap,R=!!S.roughnessMap,M=S.anisotropy>0,it=S.clearcoat>0,dt=S.iridescence>0,Ct=S.sheen>0,zt=S.transmission>0,le=M&&!!S.anisotropyMap,se=it&&!!S.clearcoatMap,Ft=it&&!!S.clearcoatNormalMap,Vt=it&&!!S.clearcoatRoughnessMap,fe=dt&&!!S.iridescenceMap,kt=dt&&!!S.iridescenceThicknessMap,nn=Ct&&!!S.sheenColorMap,re=Ct&&!!S.sheenRoughnessMap,oe=!!S.specularMap,Ht=!!S.specularColorMap,Qt=!!S.specularIntensityMap,ee=zt&&!!S.transmissionMap,Jt=zt&&!!S.thicknessMap,jt=!!S.gradientMap,Z=!!S.alphaMap,Ot=S.alphaTest>0,wt=!!S.alphaHash,Rt=!!S.extensions,Wt=Xi;S.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let _e={isWebGL2:f,shaderID:Pt,shaderType:S.type,shaderName:S.name,vertexShader:G,fragmentShader:D,defines:S.defines,customVertexShaderID:k,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:x,batching:st,instancing:H,instancingColor:H&&K.instanceColor!==null,instancingMorph:H&&K.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:U===null?n.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ls,alphaToCoverage:!!S.alphaToCoverage,map:mt,matcap:L,envMap:rt,envMapMode:rt&&Et.mapping,envMapCubeUVHeight:St,aoMap:tt,lightMap:yt,bumpMap:ht,normalMap:Bt,displacementMap:p&&It,emissiveMap:Tt,normalMapObjectSpace:Bt&&S.normalMapType===u0,normalMapTangentSpace:Bt&&S.normalMapType===Yu,metalnessMap:Dt,roughnessMap:R,anisotropy:M,anisotropyMap:le,clearcoat:it,clearcoatMap:se,clearcoatNormalMap:Ft,clearcoatRoughnessMap:Vt,iridescence:dt,iridescenceMap:fe,iridescenceThicknessMap:kt,sheen:Ct,sheenColorMap:nn,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Ht,specularIntensityMap:Qt,transmission:zt,transmissionMap:ee,thicknessMap:Jt,gradientMap:jt,opaque:S.transparent===!1&&S.blending===Vr&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:Ot,alphaHash:wt,combine:S.combine,mapUv:mt&&m(S.map.channel),aoMapUv:tt&&m(S.aoMap.channel),lightMapUv:yt&&m(S.lightMap.channel),bumpMapUv:ht&&m(S.bumpMap.channel),normalMapUv:Bt&&m(S.normalMap.channel),displacementMapUv:It&&m(S.displacementMap.channel),emissiveMapUv:Tt&&m(S.emissiveMap.channel),metalnessMapUv:Dt&&m(S.metalnessMap.channel),roughnessMapUv:R&&m(S.roughnessMap.channel),anisotropyMapUv:le&&m(S.anisotropyMap.channel),clearcoatMapUv:se&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:nn&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(S.sheenRoughnessMap.channel),specularMapUv:oe&&m(S.specularMap.channel),specularColorMapUv:Ht&&m(S.specularColorMap.channel),specularIntensityMapUv:Qt&&m(S.specularIntensityMap.channel),transmissionMapUv:ee&&m(S.transmissionMap.channel),thicknessMapUv:Jt&&m(S.thicknessMap.channel),alphaMapUv:Z&&m(S.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Bt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ut.attributes.uv&&(mt||Z),fog:!!bt,useFog:S.fog===!0,fogExp2:!!bt&&bt.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:K.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:J,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&gt.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:mt&&S.map.isVideoTexture===!0&&He.getTransfer(S.map.colorSpace)===Ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ln,flipSided:S.side===On,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:Rt&&S.extensions.derivatives===!0,extensionFragDepth:Rt&&S.extensions.fragDepth===!0,extensionDrawBuffers:Rt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:Rt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Rt&&S.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function A(S){let P=[];if(S.shaderID?P.push(S.shaderID):(P.push(S.customVertexShaderID),P.push(S.customFragmentShaderID)),S.defines!==void 0)for(let gt in S.defines)P.push(gt),P.push(S.defines[gt]);return S.isRawShaderMaterial===!1&&(v(P,S),C(P,S),P.push(n.outputColorSpace)),P.push(S.customProgramCacheKey),P.join()}function v(S,P){S.push(P.precision),S.push(P.outputColorSpace),S.push(P.envMapMode),S.push(P.envMapCubeUVHeight),S.push(P.mapUv),S.push(P.alphaMapUv),S.push(P.lightMapUv),S.push(P.aoMapUv),S.push(P.bumpMapUv),S.push(P.normalMapUv),S.push(P.displacementMapUv),S.push(P.emissiveMapUv),S.push(P.metalnessMapUv),S.push(P.roughnessMapUv),S.push(P.anisotropyMapUv),S.push(P.clearcoatMapUv),S.push(P.clearcoatNormalMapUv),S.push(P.clearcoatRoughnessMapUv),S.push(P.iridescenceMapUv),S.push(P.iridescenceThicknessMapUv),S.push(P.sheenColorMapUv),S.push(P.sheenRoughnessMapUv),S.push(P.specularMapUv),S.push(P.specularColorMapUv),S.push(P.specularIntensityMapUv),S.push(P.transmissionMapUv),S.push(P.thicknessMapUv),S.push(P.combine),S.push(P.fogExp2),S.push(P.sizeAttenuation),S.push(P.morphTargetsCount),S.push(P.morphAttributeCount),S.push(P.numDirLights),S.push(P.numPointLights),S.push(P.numSpotLights),S.push(P.numSpotLightMaps),S.push(P.numHemiLights),S.push(P.numRectAreaLights),S.push(P.numDirLightShadows),S.push(P.numPointLightShadows),S.push(P.numSpotLightShadows),S.push(P.numSpotLightShadowsWithMaps),S.push(P.numLightProbes),S.push(P.shadowMapType),S.push(P.toneMapping),S.push(P.numClippingPlanes),S.push(P.numClipIntersection),S.push(P.depthPacking)}function C(S,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.instancingMorph&&a.enable(4),P.matcap&&a.enable(5),P.envMap&&a.enable(6),P.normalMapObjectSpace&&a.enable(7),P.normalMapTangentSpace&&a.enable(8),P.clearcoat&&a.enable(9),P.iridescence&&a.enable(10),P.alphaTest&&a.enable(11),P.vertexColors&&a.enable(12),P.vertexAlphas&&a.enable(13),P.vertexUv1s&&a.enable(14),P.vertexUv2s&&a.enable(15),P.vertexUv3s&&a.enable(16),P.vertexTangents&&a.enable(17),P.anisotropy&&a.enable(18),P.alphaHash&&a.enable(19),P.batching&&a.enable(20),S.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.alphaToCoverage&&a.enable(20),S.push(a.mask)}function z(S){let P=g[S.type],gt;if(P){let Mt=Hi[P];gt=B0.clone(Mt.uniforms)}else gt=S.uniforms;return gt}function E(S,P){let gt;for(let Mt=0,K=u.length;Mt<K;Mt++){let bt=u[Mt];if(bt.cacheKey===P){gt=bt,++gt.usedTimes;break}}return gt===void 0&&(gt=new Xw(n,P,S,s),u.push(gt)),gt}function N(S){if(--S.usedTimes===0){let P=u.indexOf(S);u[P]=u[u.length-1],u.pop(),S.destroy()}}function Q(S){l.remove(S)}function nt(){l.dispose()}return{getParameters:y,getProgramCacheKey:A,getUniforms:z,acquireProgram:E,releaseProgram:N,releaseShaderCache:Q,programs:u,dispose:nt}}function Zw(){let n=new WeakMap;function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function e(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:r}}function $w(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function md(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,p,x,g,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function a(f,d,p,x,g,m){let y=o(f,d,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?r.push(y):e.push(y)}function l(f,d,p,x,g,m){let y=o(f,d,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):e.unshift(y)}function c(f,d){e.length>1&&e.sort(f||$w),i.length>1&&i.sort(d||md),r.length>1&&r.sort(d||md)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Kw(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new yd,n.set(i,[o])):r>=s.length?(o=new yd,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function jw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Ee};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":e={color:new Ee,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function Qw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var tg=0;function eg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ng(n,t){let e=new jw,i=Qw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new Y);let s=new Y,o=new De,a=new De;function l(u,f){let d=0,p=0,x=0;for(let gt=0;gt<9;gt++)r.probe[gt].set(0,0,0);let g=0,m=0,y=0,A=0,v=0,C=0,z=0,E=0,N=0,Q=0,nt=0;u.sort(eg);let S=f===!0?Math.PI:1;for(let gt=0,Mt=u.length;gt<Mt;gt++){let K=u[gt],bt=K.color,ut=K.intensity,At=K.distance,Et=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)d+=bt.r*ut*S,p+=bt.g*ut*S,x+=bt.b*ut*S;else if(K.isLightProbe){for(let St=0;St<9;St++)r.probe[St].addScaledVector(K.sh.coefficients[St],ut);nt++}else if(K.isDirectionalLight){let St=e.get(K);if(St.color.copy(K.color).multiplyScalar(K.intensity*S),K.castShadow){let Pt=K.shadow,Ut=i.get(K);Ut.shadowBias=Pt.bias,Ut.shadowNormalBias=Pt.normalBias,Ut.shadowRadius=Pt.radius,Ut.shadowMapSize=Pt.mapSize,r.directionalShadow[g]=Ut,r.directionalShadowMap[g]=Et,r.directionalShadowMatrix[g]=K.shadow.matrix,C++}r.directional[g]=St,g++}else if(K.isSpotLight){let St=e.get(K);St.position.setFromMatrixPosition(K.matrixWorld),St.color.copy(bt).multiplyScalar(ut*S),St.distance=At,St.coneCos=Math.cos(K.angle),St.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),St.decay=K.decay,r.spot[y]=St;let Pt=K.shadow;if(K.map&&(r.spotLightMap[N]=K.map,N++,Pt.updateMatrices(K),K.castShadow&&Q++),r.spotLightMatrix[y]=Pt.matrix,K.castShadow){let Ut=i.get(K);Ut.shadowBias=Pt.bias,Ut.shadowNormalBias=Pt.normalBias,Ut.shadowRadius=Pt.radius,Ut.shadowMapSize=Pt.mapSize,r.spotShadow[y]=Ut,r.spotShadowMap[y]=Et,E++}y++}else if(K.isRectAreaLight){let St=e.get(K);St.color.copy(bt).multiplyScalar(ut),St.halfWidth.set(K.width*.5,0,0),St.halfHeight.set(0,K.height*.5,0),r.rectArea[A]=St,A++}else if(K.isPointLight){let St=e.get(K);if(St.color.copy(K.color).multiplyScalar(K.intensity*S),St.distance=K.distance,St.decay=K.decay,K.castShadow){let Pt=K.shadow,Ut=i.get(K);Ut.shadowBias=Pt.bias,Ut.shadowNormalBias=Pt.normalBias,Ut.shadowRadius=Pt.radius,Ut.shadowMapSize=Pt.mapSize,Ut.shadowCameraNear=Pt.camera.near,Ut.shadowCameraFar=Pt.camera.far,r.pointShadow[m]=Ut,r.pointShadowMap[m]=Et,r.pointShadowMatrix[m]=K.shadow.matrix,z++}r.point[m]=St,m++}else if(K.isHemisphereLight){let St=e.get(K);St.skyColor.copy(K.color).multiplyScalar(ut*S),St.groundColor.copy(K.groundColor).multiplyScalar(ut*S),r.hemi[v]=St,v++}}A>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qt.LTC_FLOAT_1,r.rectAreaLTC2=qt.LTC_FLOAT_2):(r.rectAreaLTC1=qt.LTC_HALF_1,r.rectAreaLTC2=qt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qt.LTC_FLOAT_1,r.rectAreaLTC2=qt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=qt.LTC_HALF_1,r.rectAreaLTC2=qt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=x;let P=r.hash;(P.directionalLength!==g||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==A||P.hemiLength!==v||P.numDirectionalShadows!==C||P.numPointShadows!==z||P.numSpotShadows!==E||P.numSpotMaps!==N||P.numLightProbes!==nt)&&(r.directional.length=g,r.spot.length=y,r.rectArea.length=A,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=z,r.pointShadowMap.length=z,r.spotShadow.length=E,r.spotShadowMap.length=E,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=z,r.spotLightMatrix.length=E+N-Q,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=Q,r.numLightProbes=nt,P.directionalLength=g,P.pointLength=m,P.spotLength=y,P.rectAreaLength=A,P.hemiLength=v,P.numDirectionalShadows=C,P.numPointShadows=z,P.numSpotShadows=E,P.numSpotMaps=N,P.numLightProbes=nt,r.version=tg++)}function c(u,f){let d=0,p=0,x=0,g=0,m=0,y=f.matrixWorldInverse;for(let A=0,v=u.length;A<v;A++){let C=u[A];if(C.isDirectionalLight){let z=r.directional[d];z.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(y),d++}else if(C.isSpotLight){let z=r.spot[x];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(y),z.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(y),x++}else if(C.isRectAreaLight){let z=r.rectArea[g];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(y),a.identity(),o.copy(C.matrixWorld),o.premultiply(y),a.extractRotation(o),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),g++}else if(C.isPointLight){let z=r.point[p];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(y),p++}else if(C.isHemisphereLight){let z=r.hemi[m];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(y),m++}}}return{setup:l,setupView:c,state:r}}function xd(n,t){let e=new ng(n,t),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ig(n,t){let e=new WeakMap;function i(s,o=0){let a=e.get(s),l;return a===void 0?(l=new xd(n,t),e.set(s,[l])):o>=a.length?(l=new xd(n,t),a.push(l)):l=a[o],l}function r(){e=new WeakMap}return{get:i,dispose:r}}var mu=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yu=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rg=`uniform sampler2D shadow_pass;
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
}`;function og(n,t,e){let i=new Io,r=new Lt,s=new Lt,o=new Ke,a=new mu({depthPacking:c0}),l=new yu,c={},u=e.maxTextureSize,f={[Rs]:On,[On]:Rs,[Ln]:Ln},d=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:sg,fragmentShader:rg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new je;x.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Le(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let y=this.type;this.render=function(E,N,Q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let nt=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),gt=n.state;gt.setBlending(Es),gt.buffers.color.setClear(1,1,1,1),gt.buffers.depth.setTest(!0),gt.setScissorTest(!1);let Mt=y!==ns&&this.type===ns,K=y===ns&&this.type!==ns;for(let bt=0,ut=E.length;bt<ut;bt++){let At=E[bt],Et=At.shadow;if(Et===void 0){console.warn("THREE.WebGLShadowMap:",At,"has no shadow.");continue}if(Et.autoUpdate===!1&&Et.needsUpdate===!1)continue;r.copy(Et.mapSize);let St=Et.getFrameExtents();if(r.multiply(St),s.copy(Et.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/St.x),r.x=s.x*St.x,Et.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/St.y),r.y=s.y*St.y,Et.mapSize.y=s.y)),Et.map===null||Mt===!0||K===!0){let Ut=this.type!==ns?{minFilter:Pn,magFilter:Pn}:{};Et.map!==null&&Et.map.dispose(),Et.map=new os(r.x,r.y,Ut),Et.map.texture.name=At.name+".shadowMap",Et.camera.updateProjectionMatrix()}n.setRenderTarget(Et.map),n.clear();let Pt=Et.getViewportCount();for(let Ut=0;Ut<Pt;Ut++){let Gt=Et.getViewport(Ut);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),gt.viewport(o),Et.updateMatrices(At,Ut),i=Et.getFrustum(),C(N,Q,Et.camera,At,this.type)}Et.isPointLightShadow!==!0&&this.type===ns&&A(Et,Q),Et.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(nt,S,P)};function A(E,N){let Q=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new os(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(N,null,Q,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(N,null,Q,p,g,null)}function v(E,N,Q,nt){let S=null,P=Q.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=Q.isPointLight===!0?l:a,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let gt=S.uuid,Mt=N.uuid,K=c[gt];K===void 0&&(K={},c[gt]=K);let bt=K[Mt];bt===void 0&&(bt=S.clone(),K[Mt]=bt,N.addEventListener("dispose",z)),S=bt}if(S.visible=N.visible,S.wireframe=N.wireframe,nt===ns?S.side=N.shadowSide!==null?N.shadowSide:N.side:S.side=N.shadowSide!==null?N.shadowSide:f[N.side],S.alphaMap=N.alphaMap,S.alphaTest=N.alphaTest,S.map=N.map,S.clipShadows=N.clipShadows,S.clippingPlanes=N.clippingPlanes,S.clipIntersection=N.clipIntersection,S.displacementMap=N.displacementMap,S.displacementScale=N.displacementScale,S.displacementBias=N.displacementBias,S.wireframeLinewidth=N.wireframeLinewidth,S.linewidth=N.linewidth,Q.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let gt=n.properties.get(S);gt.light=Q}return S}function C(E,N,Q,nt,S){if(E.visible===!1)return;if(E.layers.test(N.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===ns)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld);let Mt=t.update(E),K=E.material;if(Array.isArray(K)){let bt=Mt.groups;for(let ut=0,At=bt.length;ut<At;ut++){let Et=bt[ut],St=K[Et.materialIndex];if(St&&St.visible){let Pt=v(E,St,nt,S);E.onBeforeShadow(n,E,N,Q,Mt,Pt,Et),n.renderBufferDirect(Q,null,Mt,Pt,E,Et),E.onAfterShadow(n,E,N,Q,Mt,Pt,Et)}}}else if(K.visible){let bt=v(E,K,nt,S);E.onBeforeShadow(n,E,N,Q,Mt,bt,null),n.renderBufferDirect(Q,null,Mt,bt,E,null),E.onAfterShadow(n,E,N,Q,Mt,bt,null)}}let gt=E.children;for(let Mt=0,K=gt.length;Mt<K;Mt++)C(gt[Mt],N,Q,nt,S)}function z(E){E.target.removeEventListener("dispose",z);for(let Q in c){let nt=c[Q],S=E.target.uuid;S in nt&&(nt[S].dispose(),delete nt[S])}}}function ag(n,t,e){let i=e.isWebGL2;function r(){let Z=!1,Ot=new Ke,wt=null,Rt=new Ke(0,0,0,0);return{setMask:function(Wt){wt!==Wt&&!Z&&(n.colorMask(Wt,Wt,Wt,Wt),wt=Wt)},setLocked:function(Wt){Z=Wt},setClear:function(Wt,_e,Oe,dn,zn){zn===!0&&(Wt*=dn,_e*=dn,Oe*=dn),Ot.set(Wt,_e,Oe,dn),Rt.equals(Ot)===!1&&(n.clearColor(Wt,_e,Oe,dn),Rt.copy(Ot))},reset:function(){Z=!1,wt=null,Rt.set(-1,0,0,0)}}}function s(){let Z=!1,Ot=null,wt=null,Rt=null;return{setTest:function(Wt){Wt?H(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Wt){Ot!==Wt&&!Z&&(n.depthMask(Wt),Ot=Wt)},setFunc:function(Wt){if(wt!==Wt){switch(Wt){case Om:n.depthFunc(n.NEVER);break;case km:n.depthFunc(n.ALWAYS);break;case Gm:n.depthFunc(n.LESS);break;case Xa:n.depthFunc(n.LEQUAL);break;case Vm:n.depthFunc(n.EQUAL);break;case Hm:n.depthFunc(n.GEQUAL);break;case Wm:n.depthFunc(n.GREATER);break;case qm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=Wt}},setLocked:function(Wt){Z=Wt},setClear:function(Wt){Rt!==Wt&&(n.clearDepth(Wt),Rt=Wt)},reset:function(){Z=!1,Ot=null,wt=null,Rt=null}}}function o(){let Z=!1,Ot=null,wt=null,Rt=null,Wt=null,_e=null,Oe=null,dn=null,zn=null;return{setTest:function(ke){Z||(ke?H(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(ke){Ot!==ke&&!Z&&(n.stencilMask(ke),Ot=ke)},setFunc:function(ke,wn,$n){(wt!==ke||Rt!==wn||Wt!==$n)&&(n.stencilFunc(ke,wn,$n),wt=ke,Rt=wn,Wt=$n)},setOp:function(ke,wn,$n){(_e!==ke||Oe!==wn||dn!==$n)&&(n.stencilOp(ke,wn,$n),_e=ke,Oe=wn,dn=$n)},setLocked:function(ke){Z=ke},setClear:function(ke){zn!==ke&&(n.clearStencil(ke),zn=ke)},reset:function(){Z=!1,Ot=null,wt=null,Rt=null,Wt=null,_e=null,Oe=null,dn=null,zn=null}}}let a=new r,l=new s,c=new o,u=new WeakMap,f=new WeakMap,d={},p={},x=new WeakMap,g=[],m=null,y=!1,A=null,v=null,C=null,z=null,E=null,N=null,Q=null,nt=new Ee(0,0,0),S=0,P=!1,gt=null,Mt=null,K=null,bt=null,ut=null,At=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Et=!1,St=0,Pt=n.getParameter(n.VERSION);Pt.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(Pt)[1]),Et=St>=1):Pt.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(Pt)[1]),Et=St>=2);let Ut=null,Gt={},J=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),D=new Ke().fromArray(J),k=new Ke().fromArray(G);function ot(Z,Ot,wt,Rt){let Wt=new Uint8Array(4),_e=n.createTexture();n.bindTexture(Z,_e),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<wt;Oe++)i&&(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ot,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,Wt):n.texImage2D(Ot+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Wt);return _e}let U={};U[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(U[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),H(n.DEPTH_TEST),l.setFunc(Xa),It(!1),Tt(Jh),H(n.CULL_FACE),ht(Es);function H(Z){d[Z]!==!0&&(n.enable(Z),d[Z]=!0)}function st(Z){d[Z]!==!1&&(n.disable(Z),d[Z]=!1)}function mt(Z,Ot){return p[Z]!==Ot?(n.bindFramebuffer(Z,Ot),p[Z]=Ot,i&&(Z===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ot),Z===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ot)),!0):!1}function L(Z,Ot){let wt=g,Rt=!1;if(Z){wt=x.get(Ot),wt===void 0&&(wt=[],x.set(Ot,wt));let Wt=Z.textures;if(wt.length!==Wt.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Oe=Wt.length;_e<Oe;_e++)wt[_e]=n.COLOR_ATTACHMENT0+_e;wt.length=Wt.length,Rt=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,Rt=!0);if(Rt)if(e.isWebGL2)n.drawBuffers(wt);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(wt);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function rt(Z){return m!==Z?(n.useProgram(Z),m=Z,!0):!1}let tt={[Zs]:n.FUNC_ADD,[Sm]:n.FUNC_SUBTRACT,[Mm]:n.FUNC_REVERSE_SUBTRACT};if(i)tt[jh]=n.MIN,tt[Qh]=n.MAX;else{let Z=t.get("EXT_blend_minmax");Z!==null&&(tt[jh]=Z.MIN_EXT,tt[Qh]=Z.MAX_EXT)}let yt={[Em]:n.ZERO,[Tm]:n.ONE,[Cm]:n.SRC_COLOR,[$c]:n.SRC_ALPHA,[Dm]:n.SRC_ALPHA_SATURATE,[Im]:n.DST_COLOR,[zm]:n.DST_ALPHA,[Rm]:n.ONE_MINUS_SRC_COLOR,[Kc]:n.ONE_MINUS_SRC_ALPHA,[Lm]:n.ONE_MINUS_DST_COLOR,[Pm]:n.ONE_MINUS_DST_ALPHA,[Bm]:n.CONSTANT_COLOR,[Um]:n.ONE_MINUS_CONSTANT_COLOR,[Nm]:n.CONSTANT_ALPHA,[Fm]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(Z,Ot,wt,Rt,Wt,_e,Oe,dn,zn,ke){if(Z===Es){y===!0&&(st(n.BLEND),y=!1);return}if(y===!1&&(H(n.BLEND),y=!0),Z!==Am){if(Z!==A||ke!==P){if((v!==Zs||E!==Zs)&&(n.blendEquation(n.FUNC_ADD),v=Zs,E=Zs),ke)switch(Z){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFunc(n.ONE,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}C=null,z=null,N=null,Q=null,nt.set(0,0,0),S=0,A=Z,P=ke}return}Wt=Wt||Ot,_e=_e||wt,Oe=Oe||Rt,(Ot!==v||Wt!==E)&&(n.blendEquationSeparate(tt[Ot],tt[Wt]),v=Ot,E=Wt),(wt!==C||Rt!==z||_e!==N||Oe!==Q)&&(n.blendFuncSeparate(yt[wt],yt[Rt],yt[_e],yt[Oe]),C=wt,z=Rt,N=_e,Q=Oe),(dn.equals(nt)===!1||zn!==S)&&(n.blendColor(dn.r,dn.g,dn.b,zn),nt.copy(dn),S=zn),A=Z,P=!1}function Bt(Z,Ot){Z.side===Ln?st(n.CULL_FACE):H(n.CULL_FACE);let wt=Z.side===On;Ot&&(wt=!wt),It(wt),Z.blending===Vr&&Z.transparent===!1?ht(Es):ht(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),l.setFunc(Z.depthFunc),l.setTest(Z.depthTest),l.setMask(Z.depthWrite),a.setMask(Z.colorWrite);let Rt=Z.stencilWrite;c.setTest(Rt),Rt&&(c.setMask(Z.stencilWriteMask),c.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),c.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),R(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(Z){gt!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),gt=Z)}function Tt(Z){Z!==vm?(H(n.CULL_FACE),Z!==Mt&&(Z===Jh?n.cullFace(n.BACK):Z===_m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),Mt=Z}function Dt(Z){Z!==K&&(Et&&n.lineWidth(Z),K=Z)}function R(Z,Ot,wt){Z?(H(n.POLYGON_OFFSET_FILL),(bt!==Ot||ut!==wt)&&(n.polygonOffset(Ot,wt),bt=Ot,ut=wt)):st(n.POLYGON_OFFSET_FILL)}function M(Z){Z?H(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function it(Z){Z===void 0&&(Z=n.TEXTURE0+At-1),Ut!==Z&&(n.activeTexture(Z),Ut=Z)}function dt(Z,Ot,wt){wt===void 0&&(Ut===null?wt=n.TEXTURE0+At-1:wt=Ut);let Rt=Gt[wt];Rt===void 0&&(Rt={type:void 0,texture:void 0},Gt[wt]=Rt),(Rt.type!==Z||Rt.texture!==Ot)&&(Ut!==wt&&(n.activeTexture(wt),Ut=wt),n.bindTexture(Z,Ot||U[Z]),Rt.type=Z,Rt.texture=Ot)}function Ct(){let Z=Gt[Ut];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function zt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function se(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Vt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function kt(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function nn(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function re(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function oe(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ht(Z){D.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),D.copy(Z))}function Qt(Z){k.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),k.copy(Z))}function ee(Z,Ot){let wt=f.get(Ot);wt===void 0&&(wt=new WeakMap,f.set(Ot,wt));let Rt=wt.get(Z);Rt===void 0&&(Rt=n.getUniformBlockIndex(Ot,Z.name),wt.set(Z,Rt))}function Jt(Z,Ot){let Rt=f.get(Ot).get(Z);u.get(Ot)!==Rt&&(n.uniformBlockBinding(Ot,Rt,Z.__bindingPointIndex),u.set(Ot,Rt))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Ut=null,Gt={},p={},x=new WeakMap,g=[],m=null,y=!1,A=null,v=null,C=null,z=null,E=null,N=null,Q=null,nt=new Ee(0,0,0),S=0,P=!1,gt=null,Mt=null,K=null,bt=null,ut=null,D.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:H,disable:st,bindFramebuffer:mt,drawBuffers:L,useProgram:rt,setBlending:ht,setMaterial:Bt,setFlipSided:It,setCullFace:Tt,setLineWidth:Dt,setPolygonOffset:R,setScissorTest:M,activeTexture:it,bindTexture:dt,unbindTexture:Ct,compressedTexImage2D:zt,compressedTexImage3D:le,texImage2D:re,texImage3D:oe,updateUBOMapping:ee,uniformBlockBinding:Jt,texStorage2D:kt,texStorage3D:nn,texSubImage2D:se,texSubImage3D:Ft,compressedTexSubImage2D:Vt,compressedTexSubImage3D:fe,scissor:Ht,viewport:Qt,reset:jt}}function lg(n,t,e,i,r,s,o){let a=r.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Lt,f=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return x?new OffscreenCanvas(R,M):Qa("canvas")}function m(R,M,it,dt){let Ct=1,zt=Dt(R);if((zt.width>dt||zt.height>dt)&&(Ct=dt/Math.max(zt.width,zt.height)),Ct<1||M===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=M?su:Math.floor,se=le(Ct*zt.width),Ft=le(Ct*zt.height);d===void 0&&(d=g(se,Ft));let Vt=it?g(se,Ft):d;return Vt.width=se,Vt.height=Ft,Vt.getContext("2d").drawImage(R,0,0,se,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+zt.width+"x"+zt.height+") to ("+se+"x"+Ft+")."),Vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+zt.width+"x"+zt.height+")."),R;return R}function y(R){let M=Dt(R);return If(M.width)&&If(M.height)}function A(R){return a?!1:R.wrapS!==yn||R.wrapT!==yn||R.minFilter!==Pn&&R.minFilter!==Tn}function v(R,M){return R.generateMipmaps&&M&&R.minFilter!==Pn&&R.minFilter!==Tn}function C(R){n.generateMipmap(R)}function z(R,M,it,dt,Ct=!1){if(a===!1)return M;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let zt=M;if(M===n.RED&&(it===n.FLOAT&&(zt=n.R32F),it===n.HALF_FLOAT&&(zt=n.R16F),it===n.UNSIGNED_BYTE&&(zt=n.R8)),M===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(zt=n.R8UI),it===n.UNSIGNED_SHORT&&(zt=n.R16UI),it===n.UNSIGNED_INT&&(zt=n.R32UI),it===n.BYTE&&(zt=n.R8I),it===n.SHORT&&(zt=n.R16I),it===n.INT&&(zt=n.R32I)),M===n.RG&&(it===n.FLOAT&&(zt=n.RG32F),it===n.HALF_FLOAT&&(zt=n.RG16F),it===n.UNSIGNED_BYTE&&(zt=n.RG8)),M===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(zt=n.RG8UI),it===n.UNSIGNED_SHORT&&(zt=n.RG16UI),it===n.UNSIGNED_INT&&(zt=n.RG32UI),it===n.BYTE&&(zt=n.RG8I),it===n.SHORT&&(zt=n.RG16I),it===n.INT&&(zt=n.RG32I)),M===n.RGBA){let le=Ct?Za:He.getTransfer(dt);it===n.FLOAT&&(zt=n.RGBA32F),it===n.HALF_FLOAT&&(zt=n.RGBA16F),it===n.UNSIGNED_BYTE&&(zt=le===Ze?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT_4_4_4_4&&(zt=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(zt=n.RGB5_A1)}return(zt===n.R16F||zt===n.R32F||zt===n.RG16F||zt===n.RG32F||zt===n.RGBA16F||zt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),zt}function E(R,M,it){return v(R,it)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==Tn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function N(R){return R===Pn||R===tf||R===mo?n.NEAREST:n.LINEAR}function Q(R){let M=R.target;M.removeEventListener("dispose",Q),S(M),M.isVideoTexture&&f.delete(M)}function nt(R){let M=R.target;M.removeEventListener("dispose",nt),gt(M)}function S(R){let M=i.get(R);if(M.__webglInit===void 0)return;let it=R.source,dt=p.get(it);if(dt){let Ct=dt[M.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&P(R),Object.keys(dt).length===0&&p.delete(it)}i.remove(R)}function P(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let it=R.source,dt=p.get(it);delete dt[M.__cacheKey],o.memory.textures--}function gt(R){let M=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(M.__webglFramebuffer[dt]))for(let Ct=0;Ct<M.__webglFramebuffer[dt].length;Ct++)n.deleteFramebuffer(M.__webglFramebuffer[dt][Ct]);else n.deleteFramebuffer(M.__webglFramebuffer[dt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[dt])}else{if(Array.isArray(M.__webglFramebuffer))for(let dt=0;dt<M.__webglFramebuffer.length;dt++)n.deleteFramebuffer(M.__webglFramebuffer[dt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let dt=0;dt<M.__webglColorRenderbuffer.length;dt++)M.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[dt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=R.textures;for(let dt=0,Ct=it.length;dt<Ct;dt++){let zt=i.get(it[dt]);zt.__webglTexture&&(n.deleteTexture(zt.__webglTexture),o.memory.textures--),i.remove(it[dt])}i.remove(R)}let Mt=0;function K(){Mt=0}function bt(){let R=Mt;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),Mt+=1,R}function ut(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function At(R,M){let it=i.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.version>0&&it.__version!==R.version){let dt=R.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(it,R,M);return}}e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+M)}function Et(R,M){let it=i.get(R);if(R.version>0&&it.__version!==R.version){k(it,R,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+M)}function St(R,M){let it=i.get(R);if(R.version>0&&it.__version!==R.version){k(it,R,M);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+M)}function Pt(R,M){let it=i.get(R);if(R.version>0&&it.__version!==R.version){ot(it,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+M)}let Ut={[Ro]:n.REPEAT,[yn]:n.CLAMP_TO_EDGE,[tu]:n.MIRRORED_REPEAT},Gt={[Pn]:n.NEAREST,[tf]:n.NEAREST_MIPMAP_NEAREST,[mo]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},J={[h0]:n.NEVER,[x0]:n.ALWAYS,[f0]:n.LESS,[kd]:n.LEQUAL,[d0]:n.EQUAL,[y0]:n.GEQUAL,[p0]:n.GREATER,[m0]:n.NOTEQUAL};function G(R,M,it){if(M.type===Wi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Tn||M.magFilter===hc||M.magFilter===mo||M.magFilter===Ks||M.minFilter===Tn||M.minFilter===hc||M.minFilter===mo||M.minFilter===Ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),it?(n.texParameteri(R,n.TEXTURE_WRAP_S,Ut[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ut[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ut[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Gt[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Gt[M.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==yn||M.wrapT!==yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,N(M.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,N(M.minFilter)),M.minFilter!==Pn&&M.minFilter!==Tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,J[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pn||M.minFilter!==mo&&M.minFilter!==Ks||M.type===Wi&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===zo&&t.has("OES_texture_half_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function D(R,M){let it=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",Q));let dt=M.source,Ct=p.get(dt);Ct===void 0&&(Ct={},p.set(dt,Ct));let zt=ut(M);if(zt!==R.__cacheKey){Ct[zt]===void 0&&(Ct[zt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,it=!0),Ct[zt].usedTimes++;let le=Ct[R.__cacheKey];le!==void 0&&(Ct[R.__cacheKey].usedTimes--,le.usedTimes===0&&P(M)),R.__cacheKey=zt,R.__webglTexture=Ct[zt].texture}return it}function k(R,M,it){let dt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(dt=n.TEXTURE_3D);let Ct=D(R,M),zt=M.source;e.bindTexture(dt,R.__webglTexture,n.TEXTURE0+it);let le=i.get(zt);if(zt.version!==le.__version||Ct===!0){e.activeTexture(n.TEXTURE0+it);let se=He.getPrimaries(He.workingColorSpace),Ft=M.colorSpace===Ss?null:He.getPrimaries(M.colorSpace),Vt=M.colorSpace===Ss||se===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let fe=A(M)&&y(M.image)===!1,kt=m(M.image,fe,!1,r.maxTextureSize);kt=Tt(M,kt);let nn=y(kt)||a,re=s.convert(M.format,M.colorSpace),oe=s.convert(M.type),Ht=z(M.internalFormat,re,oe,M.colorSpace,M.isVideoTexture);G(dt,M,nn);let Qt,ee=M.mipmaps,Jt=a&&M.isVideoTexture!==!0&&Ht!==Od,jt=le.__version===void 0||Ct===!0,Z=zt.dataReady,Ot=E(M,kt,nn);if(M.isDepthTexture)Ht=n.DEPTH_COMPONENT,a?M.type===Wi?Ht=n.DEPTH_COMPONENT32F:M.type===Ms?Ht=n.DEPTH_COMPONENT24:M.type===Qs?Ht=n.DEPTH24_STENCIL8:Ht=n.DEPTH_COMPONENT16:M.type===Wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===tr&&Ht===n.DEPTH_COMPONENT&&M.type!==Xu&&M.type!==Ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Ms,oe=s.convert(M.type)),M.format===Yr&&Ht===n.DEPTH_COMPONENT&&(Ht=n.DEPTH_STENCIL,M.type!==Qs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Qs,oe=s.convert(M.type))),jt&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,Ht,kt.width,kt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,kt.width,kt.height,0,re,oe,null));else if(M.isDataTexture)if(ee.length>0&&nn){Jt&&jt&&e.texStorage2D(n.TEXTURE_2D,Ot,Ht,ee[0].width,ee[0].height);for(let wt=0,Rt=ee.length;wt<Rt;wt++)Qt=ee[wt],Jt?Z&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Qt.width,Qt.height,re,oe,Qt.data):e.texImage2D(n.TEXTURE_2D,wt,Ht,Qt.width,Qt.height,0,re,oe,Qt.data);M.generateMipmaps=!1}else Jt?(jt&&e.texStorage2D(n.TEXTURE_2D,Ot,Ht,kt.width,kt.height),Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt.width,kt.height,re,oe,kt.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,kt.width,kt.height,0,re,oe,kt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Jt&&jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Ht,ee[0].width,ee[0].height,kt.depth);for(let wt=0,Rt=ee.length;wt<Rt;wt++)Qt=ee[wt],M.format!==Ii?re!==null?Jt?Z&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,Qt.width,Qt.height,kt.depth,re,Qt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,Ht,Qt.width,Qt.height,kt.depth,0,Qt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,Qt.width,Qt.height,kt.depth,re,oe,Qt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,Ht,Qt.width,Qt.height,kt.depth,0,re,oe,Qt.data)}else{Jt&&jt&&e.texStorage2D(n.TEXTURE_2D,Ot,Ht,ee[0].width,ee[0].height);for(let wt=0,Rt=ee.length;wt<Rt;wt++)Qt=ee[wt],M.format!==Ii?re!==null?Jt?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,Qt.width,Qt.height,re,Qt.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,Ht,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?Z&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Qt.width,Qt.height,re,oe,Qt.data):e.texImage2D(n.TEXTURE_2D,wt,Ht,Qt.width,Qt.height,0,re,oe,Qt.data)}else if(M.isDataArrayTexture)Jt?(jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Ht,kt.width,kt.height,kt.depth),Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,kt.width,kt.height,kt.depth,re,oe,kt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,kt.width,kt.height,kt.depth,0,re,oe,kt.data);else if(M.isData3DTexture)Jt?(jt&&e.texStorage3D(n.TEXTURE_3D,Ot,Ht,kt.width,kt.height,kt.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,kt.width,kt.height,kt.depth,re,oe,kt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,kt.width,kt.height,kt.depth,0,re,oe,kt.data);else if(M.isFramebufferTexture){if(jt)if(Jt)e.texStorage2D(n.TEXTURE_2D,Ot,Ht,kt.width,kt.height);else{let wt=kt.width,Rt=kt.height;for(let Wt=0;Wt<Ot;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,Ht,wt,Rt,0,re,oe,null),wt>>=1,Rt>>=1}}else if(ee.length>0&&nn){if(Jt&&jt){let wt=Dt(ee[0]);e.texStorage2D(n.TEXTURE_2D,Ot,Ht,wt.width,wt.height)}for(let wt=0,Rt=ee.length;wt<Rt;wt++)Qt=ee[wt],Jt?Z&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,re,oe,Qt):e.texImage2D(n.TEXTURE_2D,wt,Ht,re,oe,Qt);M.generateMipmaps=!1}else if(Jt){if(jt){let wt=Dt(kt);e.texStorage2D(n.TEXTURE_2D,Ot,Ht,wt.width,wt.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,re,oe,kt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,re,oe,kt);v(M,nn)&&C(dt),le.__version=zt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ot(R,M,it){if(M.image.length!==6)return;let dt=D(R,M),Ct=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+it);let zt=i.get(Ct);if(Ct.version!==zt.__version||dt===!0){e.activeTexture(n.TEXTURE0+it);let le=He.getPrimaries(He.workingColorSpace),se=M.colorSpace===Ss?null:He.getPrimaries(M.colorSpace),Ft=M.colorSpace===Ss||le===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Vt=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,kt=[];for(let wt=0;wt<6;wt++)!Vt&&!fe?kt[wt]=m(M.image[wt],!1,!0,r.maxCubemapSize):kt[wt]=fe?M.image[wt].image:M.image[wt],kt[wt]=Tt(M,kt[wt]);let nn=kt[0],re=y(nn)||a,oe=s.convert(M.format,M.colorSpace),Ht=s.convert(M.type),Qt=z(M.internalFormat,oe,Ht,M.colorSpace),ee=a&&M.isVideoTexture!==!0,Jt=zt.__version===void 0||dt===!0,jt=Ct.dataReady,Z=E(M,nn,re);G(n.TEXTURE_CUBE_MAP,M,re);let Ot;if(Vt){ee&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Z,Qt,nn.width,nn.height);for(let wt=0;wt<6;wt++){Ot=kt[wt].mipmaps;for(let Rt=0;Rt<Ot.length;Rt++){let Wt=Ot[Rt];M.format!==Ii?oe!==null?ee?jt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt,0,0,Wt.width,Wt.height,oe,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt,Qt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt,0,0,Wt.width,Wt.height,oe,Ht,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt,Qt,Wt.width,Wt.height,0,oe,Ht,Wt.data)}}}else{if(Ot=M.mipmaps,ee&&Jt){Ot.length>0&&Z++;let wt=Dt(kt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Z,Qt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(fe){ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,kt[wt].width,kt[wt].height,oe,Ht,kt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Qt,kt[wt].width,kt[wt].height,0,oe,Ht,kt[wt].data);for(let Rt=0;Rt<Ot.length;Rt++){let _e=Ot[Rt].image[wt].image;ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt+1,0,0,_e.width,_e.height,oe,Ht,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt+1,Qt,_e.width,_e.height,0,oe,Ht,_e.data)}}else{ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,oe,Ht,kt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Qt,oe,Ht,kt[wt]);for(let Rt=0;Rt<Ot.length;Rt++){let Wt=Ot[Rt];ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt+1,0,0,oe,Ht,Wt.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Rt+1,Qt,oe,Ht,Wt.image[wt])}}}v(M,re)&&C(n.TEXTURE_CUBE_MAP),zt.__version=Ct.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function U(R,M,it,dt,Ct,zt){let le=s.convert(it.format,it.colorSpace),se=s.convert(it.type),Ft=z(it.internalFormat,le,se,it.colorSpace);if(!i.get(M).__hasExternalTextures){let fe=Math.max(1,M.width>>zt),kt=Math.max(1,M.height>>zt);Ct===n.TEXTURE_3D||Ct===n.TEXTURE_2D_ARRAY?e.texImage3D(Ct,zt,Ft,fe,kt,M.depth,0,le,se,null):e.texImage2D(Ct,zt,Ft,fe,kt,0,le,se,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Bt(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Ct,i.get(it).__webglTexture,0,ht(M)):(Ct===n.TEXTURE_2D||Ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,Ct,i.get(it).__webglTexture,zt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function H(R,M,it){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer&&!M.stencilBuffer){let dt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(it||Bt(M)){let Ct=M.depthTexture;Ct&&Ct.isDepthTexture&&(Ct.type===Wi?dt=n.DEPTH_COMPONENT32F:Ct.type===Ms&&(dt=n.DEPTH_COMPONENT24));let zt=ht(M);Bt(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,dt,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,dt,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,dt,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(M.depthBuffer&&M.stencilBuffer){let dt=ht(M);it&&Bt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,n.DEPTH24_STENCIL8,M.width,M.height):Bt(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let dt=M.textures;for(let Ct=0;Ct<dt.length;Ct++){let zt=dt[Ct],le=s.convert(zt.format,zt.colorSpace),se=s.convert(zt.type),Ft=z(zt.internalFormat,le,se,zt.colorSpace),Vt=ht(M);it&&Bt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Ft,M.width,M.height):Bt(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt,Ft,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),At(M.depthTexture,0);let dt=i.get(M.depthTexture).__webglTexture,Ct=ht(M);if(M.depthTexture.format===tr)Bt(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(M.depthTexture.format===Yr)Bt(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function mt(R){let M=i.get(R),it=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");st(M.__webglFramebuffer,R)}else if(it){M.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[dt]),M.__webglDepthbuffer[dt]=n.createRenderbuffer(),H(M.__webglDepthbuffer[dt],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),H(M.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function L(R,M,it){let dt=i.get(R);M!==void 0&&U(dt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&mt(R)}function rt(R){let M=R.texture,it=i.get(R),dt=i.get(M);R.addEventListener("dispose",nt);let Ct=R.textures,zt=R.isWebGLCubeRenderTarget===!0,le=Ct.length>1,se=y(R)||a;if(le||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=M.version,o.memory.textures++),zt){it.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(a&&M.mipmaps&&M.mipmaps.length>0){it.__webglFramebuffer[Ft]=[];for(let Vt=0;Vt<M.mipmaps.length;Vt++)it.__webglFramebuffer[Ft][Vt]=n.createFramebuffer()}else it.__webglFramebuffer[Ft]=n.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ft=0;Ft<M.mipmaps.length;Ft++)it.__webglFramebuffer[Ft]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(le)if(r.drawBuffers)for(let Ft=0,Vt=Ct.length;Ft<Vt;Ft++){let fe=i.get(Ct[Ft]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&Bt(R)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ft=0;Ft<Ct.length;Ft++){let Vt=Ct[Ft];it.__webglColorRenderbuffer[Ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[Ft]);let fe=s.convert(Vt.format,Vt.colorSpace),kt=s.convert(Vt.type),nn=z(Vt.internalFormat,fe,kt,Vt.colorSpace,R.isXRRenderTarget===!0),re=ht(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,nn,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,it.__webglColorRenderbuffer[Ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),H(it.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(zt){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),G(n.TEXTURE_CUBE_MAP,M,se);for(let Ft=0;Ft<6;Ft++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let Vt=0;Vt<M.mipmaps.length;Vt++)U(it.__webglFramebuffer[Ft][Vt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Vt);else U(it.__webglFramebuffer[Ft],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);v(M,se)&&C(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(le){for(let Ft=0,Vt=Ct.length;Ft<Vt;Ft++){let fe=Ct[Ft],kt=i.get(fe);e.bindTexture(n.TEXTURE_2D,kt.__webglTexture),G(n.TEXTURE_2D,fe,se),U(it.__webglFramebuffer,R,fe,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,0),v(fe,se)&&C(n.TEXTURE_2D)}e.unbindTexture()}else{let Ft=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?Ft=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Ft,dt.__webglTexture),G(Ft,M,se),a&&M.mipmaps&&M.mipmaps.length>0)for(let Vt=0;Vt<M.mipmaps.length;Vt++)U(it.__webglFramebuffer[Vt],R,M,n.COLOR_ATTACHMENT0,Ft,Vt);else U(it.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,Ft,0);v(M,se)&&C(Ft),e.unbindTexture()}R.depthBuffer&&mt(R)}function tt(R){let M=y(R)||a,it=R.textures;for(let dt=0,Ct=it.length;dt<Ct;dt++){let zt=it[dt];if(v(zt,M)){let le=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,se=i.get(zt).__webglTexture;e.bindTexture(le,se),C(le),e.unbindTexture()}}}function yt(R){if(a&&R.samples>0&&Bt(R)===!1){let M=R.textures,it=R.width,dt=R.height,Ct=n.COLOR_BUFFER_BIT,zt=[],le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(R),Ft=M.length>1;if(Ft)for(let Vt=0;Vt<M.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let Vt=0;Vt<M.length;Vt++){zt.push(n.COLOR_ATTACHMENT0+Vt),R.depthBuffer&&zt.push(le);let fe=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(fe===!1&&(R.depthBuffer&&(Ct|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(Ct|=n.STENCIL_BUFFER_BIT)),Ft&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[Vt]),fe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[le]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[le])),Ft){let kt=i.get(M[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,it,dt,0,0,it,dt,Ct,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ft)for(let Vt=0;Vt<M.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,se.__webglColorRenderbuffer[Vt]);let fe=i.get(M[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function ht(R){return Math.min(r.maxSamples,R.samples)}function Bt(R){let M=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function It(R){let M=o.render.frame;f.get(R)!==M&&(f.set(R,M),R.update())}function Tt(R,M){let it=R.colorSpace,dt=R.format,Ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===nu||it!==Ls&&it!==Ss&&(He.getTransfer(it)===Ze?a===!1?t.has("EXT_sRGB")===!0&&dt===Ii?(R.format=nu,R.minFilter=Tn,R.generateMipmaps=!1):M=tl.sRGBToLinear(M):(dt!==Ii||Ct!==Ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),M}function Dt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=bt,this.resetTextureUnits=K,this.setTexture2D=At,this.setTexture2DArray=Et,this.setTexture3D=St,this.setTextureCube=Pt,this.rebindTextures=L,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=U,this.useMultisampledRTT=Bt}function cg(n,t,e){let i=e.isWebGL2;function r(s,o=Ss){let a,l=He.getTransfer(o);if(s===Ts)return n.UNSIGNED_BYTE;if(s===Ld)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Dd)return n.UNSIGNED_SHORT_5_5_5_1;if(s===e0)return n.BYTE;if(s===n0)return n.SHORT;if(s===Xu)return n.UNSIGNED_SHORT;if(s===Id)return n.INT;if(s===Ms)return n.UNSIGNED_INT;if(s===Wi)return n.FLOAT;if(s===zo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===i0)return n.ALPHA;if(s===Ii)return n.RGBA;if(s===s0)return n.LUMINANCE;if(s===r0)return n.LUMINANCE_ALPHA;if(s===tr)return n.DEPTH_COMPONENT;if(s===Yr)return n.DEPTH_STENCIL;if(s===nu)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Bd)return n.RED;if(s===Ud)return n.RED_INTEGER;if(s===o0)return n.RG;if(s===Nd)return n.RG_INTEGER;if(s===Fd)return n.RGBA_INTEGER;if(s===fc||s===dc||s===pc||s===mc)if(l===Ze)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===fc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===fc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===dc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===pc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===mc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ef||s===nf||s===sf||s===rf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===ef)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===nf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===rf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Od)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===of||s===af)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===of)return l===Ze?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===af)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===lf||s===cf||s===uf||s===hf||s===ff||s===df||s===pf||s===mf||s===yf||s===xf||s===wf||s===gf||s===vf||s===_f)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===lf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===cf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===uf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===hf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ff)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===df)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===pf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===mf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===yf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===wf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===gf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===vf)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===_f)return l===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===yc||s===bf||s===Af)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===yc)return l===Ze?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===bf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Af)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===a0||s===Sf||s===Mf||s===Ef)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===yc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Sf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Mf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ef)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Qs?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var xu=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},gn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),y=this._getHandJoint(c,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new Kn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,r=new Yi({extensions:{fragDepth:!0},vertexShader:hg,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Le(new ln(20,20),r)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},gu=class extends zs{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,g=new wu,m=e.getContextAttributes(),y=null,A=null,v=[],C=[],z=new Lt,E=null,N=new Fn;N.layers.enable(1),N.viewport=new Ke;let Q=new Fn;Q.layers.enable(2),Q.viewport=new Ke;let nt=[N,Q],S=new xu;S.layers.enable(1),S.layers.enable(2);let P=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let D=v[G];return D===void 0&&(D=new Eo,v[G]=D),D.getTargetRaySpace()},this.getControllerGrip=function(G){let D=v[G];return D===void 0&&(D=new Eo,v[G]=D),D.getGripSpace()},this.getHand=function(G){let D=v[G];return D===void 0&&(D=new Eo,v[G]=D),D.getHandSpace()};function Mt(G){let D=C.indexOf(G.inputSource);if(D===-1)return;let k=v[D];k!==void 0&&(k.update(G.inputSource,G.frame,c||o),k.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){r.removeEventListener("select",Mt),r.removeEventListener("selectstart",Mt),r.removeEventListener("selectend",Mt),r.removeEventListener("squeeze",Mt),r.removeEventListener("squeezestart",Mt),r.removeEventListener("squeezeend",Mt),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",bt);for(let G=0;G<v.length;G++){let D=C[G];D!==null&&(C[G]=null,v[G].disconnect(D))}P=null,gt=null,g.reset(),t.setRenderTarget(y),p=null,d=null,f=null,r=null,A=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",Mt),r.addEventListener("selectstart",Mt),r.addEventListener("selectend",Mt),r.addEventListener("squeeze",Mt),r.addEventListener("squeezestart",Mt),r.addEventListener("squeezeend",Mt),r.addEventListener("end",K),r.addEventListener("inputsourceschange",bt),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(z),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let D={antialias:r.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,D),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new os(p.framebufferWidth,p.framebufferHeight,{format:Ii,type:Ts,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let D=null,k=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=m.stencil?Yr:tr,k=m.stencil?Qs:Ms);let U={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};f=new XRWebGLBinding(r,e),d=f.createProjectionLayer(U),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new os(d.textureWidth,d.textureHeight,{format:Ii,type:Ts,depthTexture:new ul(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let H=t.properties.get(A);H.__ignoreDepthValues=d.ignoreDepthValues}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function bt(G){for(let D=0;D<G.removed.length;D++){let k=G.removed[D],ot=C.indexOf(k);ot>=0&&(C[ot]=null,v[ot].disconnect(k))}for(let D=0;D<G.added.length;D++){let k=G.added[D],ot=C.indexOf(k);if(ot===-1){for(let H=0;H<v.length;H++)if(H>=C.length){C.push(k),ot=H;break}else if(C[H]===null){C[H]=k,ot=H;break}if(ot===-1)break}let U=v[ot];U&&U.connect(k)}}let ut=new Y,At=new Y;function Et(G,D,k){ut.setFromMatrixPosition(D.matrixWorld),At.setFromMatrixPosition(k.matrixWorld);let ot=ut.distanceTo(At),U=D.projectionMatrix.elements,H=k.projectionMatrix.elements,st=U[14]/(U[10]-1),mt=U[14]/(U[10]+1),L=(U[9]+1)/U[5],rt=(U[9]-1)/U[5],tt=(U[8]-1)/U[0],yt=(H[8]+1)/H[0],ht=st*tt,Bt=st*yt,It=ot/(-tt+yt),Tt=It*-tt;D.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Tt),G.translateZ(It),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let Dt=st+It,R=mt+It,M=ht-Tt,it=Bt+(ot-Tt),dt=L*mt/R*Dt,Ct=rt*mt/R*Dt;G.projectionMatrix.makePerspective(M,it,dt,Ct,Dt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function St(G,D){D===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(D.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;g.texture!==null&&(G.near=g.depthNear,G.far=g.depthFar),S.near=Q.near=N.near=G.near,S.far=Q.far=N.far=G.far,(P!==S.near||gt!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,gt=S.far,N.near=P,N.far=gt,Q.near=P,Q.far=gt,N.updateProjectionMatrix(),Q.updateProjectionMatrix(),G.updateProjectionMatrix());let D=G.parent,k=S.cameras;St(S,D);for(let ot=0;ot<k.length;ot++)St(k[ot],D);k.length===2?Et(S,N,Q):S.projectionMatrix.copy(N.projectionMatrix),Pt(G,S,D)};function Pt(G,D,k){k===null?G.matrix.copy(D.matrixWorld):(G.matrix.copy(k.matrixWorld),G.matrix.invert(),G.matrix.multiply(D.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=iu*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null};let Ut=null;function Gt(G,D){if(u=D.getViewerPose(c||o),x=D,u!==null){let k=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let ot=!1;k.length!==S.cameras.length&&(S.cameras.length=0,ot=!0);for(let H=0;H<k.length;H++){let st=k[H],mt=null;if(p!==null)mt=p.getViewport(st);else{let rt=f.getViewSubImage(d,st);mt=rt.viewport,H===0&&(t.setRenderTargetTextures(A,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(A))}let L=nt[H];L===void 0&&(L=new Fn,L.layers.enable(H),L.viewport=new Ke,nt[H]=L),L.matrix.fromArray(st.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(st.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(mt.x,mt.y,mt.width,mt.height),H===0&&(S.matrix.copy(L.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ot===!0&&S.cameras.push(L)}let U=r.enabledFeatures;if(U&&U.includes("depth-sensing")){let H=f.getDepthInformation(k[0]);H&&H.isValid&&H.texture&&g.init(t,H,r.renderState)}}for(let k=0;k<v.length;k++){let ot=C[k],U=v[k];ot!==null&&U!==void 0&&U.update(ot,D,c||o)}g.render(t,S),Ut&&Ut(G,D),D.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:D}),x=null}let J=new qd;J.setAnimationLoop(Gt),this.setAnimationLoop=function(G){Ut=G},this.dispose=function(){}}},Ys=new jn,dg=new De;function pg(n,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function i(m,y){y.color.getRGB(m.fogColor.value,Wd(n)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function r(m,y,A,v,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?s(m,y):y.isMeshToonMaterial?(s(m,y),f(m,y)):y.isMeshPhongMaterial?(s(m,y),u(m,y)):y.isMeshStandardMaterial?(s(m,y),d(m,y),y.isMeshPhysicalMaterial&&p(m,y,C)):y.isMeshMatcapMaterial?(s(m,y),x(m,y)):y.isMeshDepthMaterial?s(m,y):y.isMeshDistanceMaterial?(s(m,y),g(m,y)):y.isMeshNormalMaterial?s(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?l(m,y,A,v):y.isSpriteMaterial?c(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===On&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===On&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let A=t.get(y),v=A.envMap,C=A.envMapRotation;if(v&&(m.envMap.value=v,Ys.copy(C),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),m.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(Ys)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap){m.lightMap.value=y.lightMap;let z=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=y.lightMapIntensity*z,e(y.lightMap,m.lightMapTransform)}y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function l(m,y,A,v){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*A,m.scale.value=v*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function c(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function u(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function f(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function d(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),t.get(y).envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function p(m,y,A){m.ior.value=y.ior,y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===On&&m.clearcoatNormalScale.value.negate())),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,y){y.matcap&&(m.matcap.value=y.matcap)}function g(m,y){let A=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function mg(n,t,e,i){let r={},s={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(A,v){let C=v.program;i.uniformBlockBinding(A,C)}function c(A,v){let C=r[A.id];C===void 0&&(x(A),C=u(A),r[A.id]=C,A.addEventListener("dispose",m));let z=v.program;i.updateUBOMapping(A,z);let E=t.render.frame;s[A.id]!==E&&(d(A),s[A.id]=E)}function u(A){let v=f();A.__bindingPointIndex=v;let C=n.createBuffer(),z=A.__size,E=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,z,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,C),C}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let v=r[A.id],C=A.uniforms,z=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,N=C.length;E<N;E++){let Q=Array.isArray(C[E])?C[E]:[C[E]];for(let nt=0,S=Q.length;nt<S;nt++){let P=Q[nt];if(p(P,E,nt,z)===!0){let gt=P.__offset,Mt=Array.isArray(P.value)?P.value:[P.value],K=0;for(let bt=0;bt<Mt.length;bt++){let ut=Mt[bt],At=g(ut);typeof ut=="number"||typeof ut=="boolean"?(P.__data[0]=ut,n.bufferSubData(n.UNIFORM_BUFFER,gt+K,P.__data)):ut.isMatrix3?(P.__data[0]=ut.elements[0],P.__data[1]=ut.elements[1],P.__data[2]=ut.elements[2],P.__data[3]=0,P.__data[4]=ut.elements[3],P.__data[5]=ut.elements[4],P.__data[6]=ut.elements[5],P.__data[7]=0,P.__data[8]=ut.elements[6],P.__data[9]=ut.elements[7],P.__data[10]=ut.elements[8],P.__data[11]=0):(ut.toArray(P.__data,K),K+=At.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,gt,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,v,C,z){let E=A.value,N=v+"_"+C;if(z[N]===void 0)return typeof E=="number"||typeof E=="boolean"?z[N]=E:z[N]=E.clone(),!0;{let Q=z[N];if(typeof E=="number"||typeof E=="boolean"){if(Q!==E)return z[N]=E,!0}else if(Q.equals(E)===!1)return Q.copy(E),!0}return!1}function x(A){let v=A.uniforms,C=0,z=16;for(let N=0,Q=v.length;N<Q;N++){let nt=Array.isArray(v[N])?v[N]:[v[N]];for(let S=0,P=nt.length;S<P;S++){let gt=nt[S],Mt=Array.isArray(gt.value)?gt.value:[gt.value];for(let K=0,bt=Mt.length;K<bt;K++){let ut=Mt[K],At=g(ut),Et=C%z;Et!==0&&z-Et<At.boundary&&(C+=z-Et),gt.__data=new Float32Array(At.storage/Float32Array.BYTES_PER_ELEMENT),gt.__offset=C,C+=At.storage}}}let E=C%z;return E>0&&(C+=z-E),A.__size=C,A.__cache={},this}function g(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function m(A){let v=A.target;v.removeEventListener("dispose",m);let C=o.indexOf(v.__bindingPointIndex);o.splice(C,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function y(){for(let A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:y}}var Lo=class{constructor(t={}){let{canvas:e=g0(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=Xi,this.toneMappingExposure=1;let v=this,C=!1,z=0,E=0,N=null,Q=-1,nt=null,S=new Ke,P=new Ke,gt=null,Mt=new Ee(0),K=0,bt=e.width,ut=e.height,At=1,Et=null,St=null,Pt=new Ke(0,0,bt,ut),Ut=new Ke(0,0,bt,ut),Gt=!1,J=new Io,G=!1,D=!1,k=null,ot=new De,U=new Lt,H=new Y,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function mt(){return N===null?At:1}let L=i;function rt(I,at){for(let xt=0;xt<I.length;xt++){let ct=I[xt],vt=e.getContext(ct,at);if(vt!==null)return vt}return null}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),L===null){let at=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&at.shift(),L=rt(at,I),L===null)throw rt(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let tt,yt,ht,Bt,It,Tt,Dt,R,M,it,dt,Ct,zt,le,se,Ft,Vt,fe,kt,nn,re,oe,Ht,Qt;function ee(){tt=new Px(L),yt=new Mx(L,tt,t),tt.init(yt),oe=new cg(L,tt,yt),ht=new ag(L,tt,yt),Bt=new Dx(L),It=new Zw,Tt=new lg(L,tt,ht,It,yt,oe,Bt),Dt=new Tx(v),R=new zx(v),M=new k0(L,yt),Ht=new Ax(L,tt,M,yt),it=new Ix(L,M,Bt,Ht),dt=new Fx(L,it,M,Bt),kt=new Nx(L,yt,Tt),Ft=new Ex(It),Ct=new Jw(v,Dt,R,tt,yt,Ht,Ft),zt=new pg(v,It),le=new Kw,se=new ig(tt,yt),fe=new bx(v,Dt,R,ht,dt,d,l),Vt=new og(v,dt,yt),Qt=new mg(L,Bt,yt,ht),nn=new Sx(L,tt,Bt,yt),re=new Lx(L,tt,Bt,yt),Bt.programs=Ct.programs,v.capabilities=yt,v.extensions=tt,v.properties=It,v.renderLists=le,v.shadowMap=Vt,v.state=ht,v.info=Bt}ee();let Jt=new gu(v,L);this.xr=Jt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=tt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=tt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(I){I!==void 0&&(At=I,this.setSize(bt,ut,!1))},this.getSize=function(I){return I.set(bt,ut)},this.setSize=function(I,at,xt=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}bt=I,ut=at,e.width=Math.floor(I*At),e.height=Math.floor(at*At),xt===!0&&(e.style.width=I+"px",e.style.height=at+"px"),this.setViewport(0,0,I,at)},this.getDrawingBufferSize=function(I){return I.set(bt*At,ut*At).floor()},this.setDrawingBufferSize=function(I,at,xt){bt=I,ut=at,At=xt,e.width=Math.floor(I*xt),e.height=Math.floor(at*xt),this.setViewport(0,0,I,at)},this.getCurrentViewport=function(I){return I.copy(S)},this.getViewport=function(I){return I.copy(Pt)},this.setViewport=function(I,at,xt,ct){I.isVector4?Pt.set(I.x,I.y,I.z,I.w):Pt.set(I,at,xt,ct),ht.viewport(S.copy(Pt).multiplyScalar(At).round())},this.getScissor=function(I){return I.copy(Ut)},this.setScissor=function(I,at,xt,ct){I.isVector4?Ut.set(I.x,I.y,I.z,I.w):Ut.set(I,at,xt,ct),ht.scissor(P.copy(Ut).multiplyScalar(At).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(I){ht.setScissorTest(Gt=I)},this.setOpaqueSort=function(I){Et=I},this.setTransparentSort=function(I){St=I},this.getClearColor=function(I){return I.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(I=!0,at=!0,xt=!0){let ct=0;if(I){let vt=!1;if(N!==null){let $t=N.texture.format;vt=$t===Fd||$t===Nd||$t===Ud}if(vt){let $t=N.texture.type,Yt=$t===Ts||$t===Ms||$t===Xu||$t===Qs||$t===Ld||$t===Dd,te=fe.getClearColor(),ue=fe.getClearAlpha(),ve=te.r,ce=te.g,de=te.b;Yt?(p[0]=ve,p[1]=ce,p[2]=de,p[3]=ue,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=ve,x[1]=ce,x[2]=de,x[3]=ue,L.clearBufferiv(L.COLOR,0,x))}else ct|=L.COLOR_BUFFER_BIT}at&&(ct|=L.DEPTH_BUFFER_BIT),xt&&(ct|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),le.dispose(),se.dispose(),It.dispose(),Dt.dispose(),R.dispose(),dt.dispose(),Ht.dispose(),Qt.dispose(),Ct.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",zn),Jt.removeEventListener("sessionend",ke),k&&(k.dispose(),k=null),wn.stop()};function jt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let I=Bt.autoReset,at=Vt.enabled,xt=Vt.autoUpdate,ct=Vt.needsUpdate,vt=Vt.type;ee(),Bt.autoReset=I,Vt.enabled=at,Vt.autoUpdate=xt,Vt.needsUpdate=ct,Vt.type=vt}function Ot(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function wt(I){let at=I.target;at.removeEventListener("dispose",wt),Rt(at)}function Rt(I){Wt(I),It.remove(I)}function Wt(I){let at=It.get(I).programs;at!==void 0&&(at.forEach(function(xt){Ct.releaseProgram(xt)}),I.isShaderMaterial&&Ct.releaseShaderCache(I))}this.renderBufferDirect=function(I,at,xt,ct,vt,$t){at===null&&(at=st);let Yt=vt.isMesh&&vt.matrixWorld.determinant()<0,te=ks(I,at,xt,ct,vt);ht.setMaterial(ct,Yt);let ue=xt.index,ve=1;if(ct.wireframe===!0){if(ue=it.getWireframeAttribute(xt),ue===void 0)return;ve=2}let ce=xt.drawRange,de=xt.attributes.position,Ge=ce.start*ve,Vn=(ce.start+ce.count)*ve;$t!==null&&(Ge=Math.max(Ge,$t.start*ve),Vn=Math.min(Vn,($t.start+$t.count)*ve)),ue!==null?(Ge=Math.max(Ge,0),Vn=Math.min(Vn,ue.count)):de!=null&&(Ge=Math.max(Ge,0),Vn=Math.min(Vn,de.count));let pn=Vn-Ge;if(pn<0||pn===1/0)return;Ht.setup(vt,ct,te,xt,ue);let Ci,qe=nn;if(ue!==null&&(Ci=M.get(ue),qe=re,qe.setIndex(Ci)),vt.isMesh)ct.wireframe===!0?(ht.setLineWidth(ct.wireframeLinewidth*mt()),qe.setMode(L.LINES)):qe.setMode(L.TRIANGLES);else if(vt.isLine){let ye=ct.linewidth;ye===void 0&&(ye=1),ht.setLineWidth(ye*mt()),vt.isLineSegments?qe.setMode(L.LINES):vt.isLineLoop?qe.setMode(L.LINE_LOOP):qe.setMode(L.LINE_STRIP)}else vt.isPoints?qe.setMode(L.POINTS):vt.isSprite&&qe.setMode(L.TRIANGLES);if(vt.isBatchedMesh)qe.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else if(vt.isInstancedMesh)qe.renderInstances(Ge,pn,vt.count);else if(xt.isInstancedBufferGeometry){let ye=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,po=Math.min(xt.instanceCount,ye);qe.renderInstances(Ge,pn,po)}else qe.render(Ge,pn)};function _e(I,at,xt){I.transparent===!0&&I.side===Ln&&I.forceSinglePass===!1?(I.side=On,I.needsUpdate=!0,ie(I,at,xt),I.side=Rs,I.needsUpdate=!0,ie(I,at,xt),I.side=Ln):ie(I,at,xt)}this.compile=function(I,at,xt=null){xt===null&&(xt=I),m=se.get(xt),m.init(),A.push(m),xt.traverseVisible(function(vt){vt.isLight&&vt.layers.test(at.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),I!==xt&&I.traverseVisible(function(vt){vt.isLight&&vt.layers.test(at.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),m.setupLights(v._useLegacyLights);let ct=new Set;return I.traverse(function(vt){let $t=vt.material;if($t)if(Array.isArray($t))for(let Yt=0;Yt<$t.length;Yt++){let te=$t[Yt];_e(te,xt,vt),ct.add(te)}else _e($t,xt,vt),ct.add($t)}),A.pop(),m=null,ct},this.compileAsync=function(I,at,xt=null){let ct=this.compile(I,at,xt);return new Promise(vt=>{function $t(){if(ct.forEach(function(Yt){It.get(Yt).currentProgram.isReady()&&ct.delete(Yt)}),ct.size===0){vt(I);return}setTimeout($t,10)}tt.get("KHR_parallel_shader_compile")!==null?$t():setTimeout($t,10)})};let Oe=null;function dn(I){Oe&&Oe(I)}function zn(){wn.stop()}function ke(){wn.start()}let wn=new qd;wn.setAnimationLoop(dn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(I){Oe=I,Jt.setAnimationLoop(I),I===null?wn.stop():wn.start()},Jt.addEventListener("sessionstart",zn),Jt.addEventListener("sessionend",ke),this.render=function(I,at){if(at!==void 0&&at.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(at),at=Jt.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,at,N),m=se.get(I,A.length),m.init(),A.push(m),ot.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),J.setFromProjectionMatrix(ot),D=this.localClippingEnabled,G=Ft.init(this.clippingPlanes,D),g=le.get(I,y.length),g.init(),y.push(g),$n(I,at,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Et,St),this.info.render.frame++,G===!0&&Ft.beginShadows();let xt=m.state.shadowsArray;if(Vt.render(xt,I,at),G===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Jt.enabled===!1||Jt.isPresenting===!1||Jt.hasDepthSensing()===!1)&&fe.render(g,I),m.setupLights(v._useLegacyLights),at.isArrayCamera){let ct=at.cameras;for(let vt=0,$t=ct.length;vt<$t;vt++){let Yt=ct[vt];di(g,I,Yt,Yt.viewport)}}else di(g,I,at);N!==null&&(Tt.updateMultisampleRenderTarget(N),Tt.updateRenderTargetMipmap(N)),I.isScene===!0&&I.onAfterRender(v,I,at),Ht.resetDefaultState(),Q=-1,nt=null,A.pop(),A.length>0?m=A[A.length-1]:m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function $n(I,at,xt,ct){if(I.visible===!1)return;if(I.layers.test(at.layers)){if(I.isGroup)xt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(at);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||J.intersectsSprite(I)){ct&&H.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ot);let Yt=dt.update(I),te=I.material;te.visible&&g.push(I,Yt,te,xt,H.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||J.intersectsObject(I))){let Yt=dt.update(I),te=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),H.copy(I.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),H.copy(Yt.boundingSphere.center)),H.applyMatrix4(I.matrixWorld).applyMatrix4(ot)),Array.isArray(te)){let ue=Yt.groups;for(let ve=0,ce=ue.length;ve<ce;ve++){let de=ue[ve],Ge=te[de.materialIndex];Ge&&Ge.visible&&g.push(I,Yt,Ge,xt,H.z,de)}}else te.visible&&g.push(I,Yt,te,xt,H.z,null)}}let $t=I.children;for(let Yt=0,te=$t.length;Yt<te;Yt++)$n($t[Yt],at,xt,ct)}function di(I,at,xt,ct){let vt=I.opaque,$t=I.transmissive,Yt=I.transparent;m.setupLightsView(xt),G===!0&&Ft.setGlobalState(v.clippingPlanes,xt),$t.length>0&&Vi(vt,$t,at,xt),ct&&ht.viewport(S.copy(ct)),vt.length>0&&Ei(vt,at,xt),$t.length>0&&Ei($t,at,xt),Yt.length>0&&Ei(Yt,at,xt),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Vi(I,at,xt,ct){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;let $t=yt.isWebGL2;k===null&&(k=new os(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?zo:Ts,minFilter:Ks,samples:$t?4:0})),v.getDrawingBufferSize(U),$t?k.setSize(U.x,U.y):k.setSize(su(U.x),su(U.y));let Yt=v.getRenderTarget();v.setRenderTarget(k),v.getClearColor(Mt),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear();let te=v.toneMapping;v.toneMapping=Xi,Ei(I,xt,ct),Tt.updateMultisampleRenderTarget(k),Tt.updateRenderTargetMipmap(k);let ue=!1;for(let ve=0,ce=at.length;ve<ce;ve++){let de=at[ve],Ge=de.object,Vn=de.geometry,pn=de.material,Ci=de.group;if(pn.side===Ln&&Ge.layers.test(ct.layers)){let qe=pn.side;pn.side=On,pn.needsUpdate=!0,Ti(Ge,xt,ct,Vn,pn,Ci),pn.side=qe,pn.needsUpdate=!0,ue=!0}}ue===!0&&(Tt.updateMultisampleRenderTarget(k),Tt.updateRenderTargetMipmap(k)),v.setRenderTarget(Yt),v.setClearColor(Mt,K),v.toneMapping=te}function Ei(I,at,xt){let ct=at.isScene===!0?at.overrideMaterial:null;for(let vt=0,$t=I.length;vt<$t;vt++){let Yt=I[vt],te=Yt.object,ue=Yt.geometry,ve=ct===null?Yt.material:ct,ce=Yt.group;te.layers.test(xt.layers)&&Ti(te,at,xt,ue,ve,ce)}}function Ti(I,at,xt,ct,vt,$t){I.onBeforeRender(v,at,xt,ct,vt,$t),I.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),vt.onBeforeRender(v,at,xt,ct,I,$t),vt.transparent===!0&&vt.side===Ln&&vt.forceSinglePass===!1?(vt.side=On,vt.needsUpdate=!0,v.renderBufferDirect(xt,at,ct,vt,I,$t),vt.side=Rs,vt.needsUpdate=!0,v.renderBufferDirect(xt,at,ct,vt,I,$t),vt.side=Ln):v.renderBufferDirect(xt,at,ct,vt,I,$t),I.onAfterRender(v,at,xt,ct,vt,$t)}function ie(I,at,xt){at.isScene!==!0&&(at=st);let ct=It.get(I),vt=m.state.lights,$t=m.state.shadowsArray,Yt=vt.state.version,te=Ct.getParameters(I,vt.state,$t,at,xt),ue=Ct.getProgramCacheKey(te),ve=ct.programs;ct.environment=I.isMeshStandardMaterial?at.environment:null,ct.fog=at.fog,ct.envMap=(I.isMeshStandardMaterial?R:Dt).get(I.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&I.envMap===null?at.environmentRotation:I.envMapRotation,ve===void 0&&(I.addEventListener("dispose",wt),ve=new Map,ct.programs=ve);let ce=ve.get(ue);if(ce!==void 0){if(ct.currentProgram===ce&&ct.lightsStateVersion===Yt)return ge(I,te),ce}else te.uniforms=Ct.getUniforms(I),I.onBuild(xt,te,v),I.onBeforeCompile(te,v),ce=Ct.acquireProgram(te,ue),ve.set(ue,ce),ct.uniforms=te.uniforms;let de=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(de.clippingPlanes=Ft.uniform),ge(I,te),ct.needsLights=uc(I),ct.lightsStateVersion=Yt,ct.needsLights&&(de.ambientLightColor.value=vt.state.ambient,de.lightProbe.value=vt.state.probe,de.directionalLights.value=vt.state.directional,de.directionalLightShadows.value=vt.state.directionalShadow,de.spotLights.value=vt.state.spot,de.spotLightShadows.value=vt.state.spotShadow,de.rectAreaLights.value=vt.state.rectArea,de.ltc_1.value=vt.state.rectAreaLTC1,de.ltc_2.value=vt.state.rectAreaLTC2,de.pointLights.value=vt.state.point,de.pointLightShadows.value=vt.state.pointShadow,de.hemisphereLights.value=vt.state.hemi,de.directionalShadowMap.value=vt.state.directionalShadowMap,de.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,de.spotShadowMap.value=vt.state.spotShadowMap,de.spotLightMatrix.value=vt.state.spotLightMatrix,de.spotLightMap.value=vt.state.spotLightMap,de.pointShadowMap.value=vt.state.pointShadowMap,de.pointShadowMatrix.value=vt.state.pointShadowMatrix),ct.currentProgram=ce,ct.uniformsList=null,ce}function we(I){if(I.uniformsList===null){let at=I.currentProgram.getUniforms();I.uniformsList=Wr.seqWithValue(at.seq,I.uniforms)}return I.uniformsList}function ge(I,at){let xt=It.get(I);xt.outputColorSpace=at.outputColorSpace,xt.batching=at.batching,xt.instancing=at.instancing,xt.instancingColor=at.instancingColor,xt.instancingMorph=at.instancingMorph,xt.skinning=at.skinning,xt.morphTargets=at.morphTargets,xt.morphNormals=at.morphNormals,xt.morphColors=at.morphColors,xt.morphTargetsCount=at.morphTargetsCount,xt.numClippingPlanes=at.numClippingPlanes,xt.numIntersection=at.numClipIntersection,xt.vertexAlphas=at.vertexAlphas,xt.vertexTangents=at.vertexTangents,xt.toneMapping=at.toneMapping}function ks(I,at,xt,ct,vt){at.isScene!==!0&&(at=st),Tt.resetTextureUnits();let $t=at.fog,Yt=ct.isMeshStandardMaterial?at.environment:null,te=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ls,ue=(ct.isMeshStandardMaterial?R:Dt).get(ct.envMap||Yt),ve=ct.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,ce=!!xt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),de=!!xt.morphAttributes.position,Ge=!!xt.morphAttributes.normal,Vn=!!xt.morphAttributes.color,pn=Xi;ct.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(pn=v.toneMapping);let Ci=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,qe=Ci!==void 0?Ci.length:0,ye=It.get(ct),po=m.state.lights;if(G===!0&&(D===!0||I!==nt)){let V=I===nt&&ct.id===Q;Ft.setState(ct,I,V)}let ze=!1;ct.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==po.state.version||ye.outputColorSpace!==te||vt.isBatchedMesh&&ye.batching===!1||!vt.isBatchedMesh&&ye.batching===!0||vt.isInstancedMesh&&ye.instancing===!1||!vt.isInstancedMesh&&ye.instancing===!0||vt.isSkinnedMesh&&ye.skinning===!1||!vt.isSkinnedMesh&&ye.skinning===!0||vt.isInstancedMesh&&ye.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&ye.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&ye.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&ye.instancingMorph===!1&&vt.morphTexture!==null||ye.envMap!==ue||ct.fog===!0&&ye.fog!==$t||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Ft.numPlanes||ye.numIntersection!==Ft.numIntersection)||ye.vertexAlphas!==ve||ye.vertexTangents!==ce||ye.morphTargets!==de||ye.morphNormals!==Ge||ye.morphColors!==Vn||ye.toneMapping!==pn||yt.isWebGL2===!0&&ye.morphTargetsCount!==qe)&&(ze=!0):(ze=!0,ye.__version=ct.version);let h=ye.currentProgram;ze===!0&&(h=ie(ct,at,vt));let w=!1,b=!1,T=!1,_=h.getUniforms(),B=ye.uniforms;if(ht.useProgram(h.program)&&(w=!0,b=!0,T=!0),ct.id!==Q&&(Q=ct.id,b=!0),w||nt!==I){_.setValue(L,"projectionMatrix",I.projectionMatrix),_.setValue(L,"viewMatrix",I.matrixWorldInverse);let V=_.map.cameraPosition;V!==void 0&&V.setValue(L,H.setFromMatrixPosition(I.matrixWorld)),yt.logarithmicDepthBuffer&&_.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&_.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),nt!==I&&(nt=I,b=!0,T=!0)}if(vt.isSkinnedMesh){_.setOptional(L,vt,"bindMatrix"),_.setOptional(L,vt,"bindMatrixInverse");let V=vt.skeleton;V&&(yt.floatVertexTextures?(V.boneTexture===null&&V.computeBoneTexture(),_.setValue(L,"boneTexture",V.boneTexture,Tt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}vt.isBatchedMesh&&(_.setOptional(L,vt,"batchingTexture"),_.setValue(L,"batchingTexture",vt._matricesTexture,Tt));let F=xt.morphAttributes;if((F.position!==void 0||F.normal!==void 0||F.color!==void 0&&yt.isWebGL2===!0)&&kt.update(vt,xt,h),(b||ye.receiveShadow!==vt.receiveShadow)&&(ye.receiveShadow=vt.receiveShadow,_.setValue(L,"receiveShadow",vt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(B.envMap.value=ue,B.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),b&&(_.setValue(L,"toneMappingExposure",v.toneMappingExposure),ye.needsLights&&sn(B,T),$t&&ct.fog===!0&&zt.refreshFogUniforms(B,$t),zt.refreshMaterialUniforms(B,ct,At,ut,k),Wr.upload(L,we(ye),B,Tt)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Wr.upload(L,we(ye),B,Tt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&_.setValue(L,"center",vt.center),_.setValue(L,"modelViewMatrix",vt.modelViewMatrix),_.setValue(L,"normalMatrix",vt.normalMatrix),_.setValue(L,"modelMatrix",vt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let V=ct.uniformsGroups;for(let j=0,et=V.length;j<et;j++)if(yt.isWebGL2){let W=V[j];Qt.update(W,h),Qt.bind(W,h)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return h}function sn(I,at){I.ambientLightColor.needsUpdate=at,I.lightProbe.needsUpdate=at,I.directionalLights.needsUpdate=at,I.directionalLightShadows.needsUpdate=at,I.pointLights.needsUpdate=at,I.pointLightShadows.needsUpdate=at,I.spotLights.needsUpdate=at,I.spotLightShadows.needsUpdate=at,I.rectAreaLights.needsUpdate=at,I.hemisphereLights.needsUpdate=at}function uc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(I,at,xt){It.get(I.texture).__webglTexture=at,It.get(I.depthTexture).__webglTexture=xt;let ct=It.get(I);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=xt===void 0,ct.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,at){let xt=It.get(I);xt.__webglFramebuffer=at,xt.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(I,at=0,xt=0){N=I,z=at,E=xt;let ct=!0,vt=null,$t=!1,Yt=!1;if(I){let ue=It.get(I);ue.__useDefaultFramebuffer!==void 0?(ht.bindFramebuffer(L.FRAMEBUFFER,null),ct=!1):ue.__webglFramebuffer===void 0?Tt.setupRenderTarget(I):ue.__hasExternalTextures&&Tt.rebindTextures(I,It.get(I.texture).__webglTexture,It.get(I.depthTexture).__webglTexture);let ve=I.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Yt=!0);let ce=It.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[at])?vt=ce[at][xt]:vt=ce[at],$t=!0):yt.isWebGL2&&I.samples>0&&Tt.useMultisampledRTT(I)===!1?vt=It.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?vt=ce[xt]:vt=ce,S.copy(I.viewport),P.copy(I.scissor),gt=I.scissorTest}else S.copy(Pt).multiplyScalar(At).floor(),P.copy(Ut).multiplyScalar(At).floor(),gt=Gt;if(ht.bindFramebuffer(L.FRAMEBUFFER,vt)&&yt.drawBuffers&&ct&&ht.drawBuffers(I,vt),ht.viewport(S),ht.scissor(P),ht.setScissorTest(gt),$t){let ue=It.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue.__webglTexture,xt)}else if(Yt){let ue=It.get(I.texture),ve=at||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.__webglTexture,xt||0,ve)}Q=-1},this.readRenderTargetPixels=function(I,at,xt,ct,vt,$t,Yt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Yt!==void 0&&(te=te[Yt]),te){ht.bindFramebuffer(L.FRAMEBUFFER,te);try{let ue=I.texture,ve=ue.format,ce=ue.type;if(ve!==Ii&&oe.convert(ve)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let de=ce===zo&&(tt.has("EXT_color_buffer_half_float")||yt.isWebGL2&&tt.has("EXT_color_buffer_float"));if(ce!==Ts&&oe.convert(ce)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ce===Wi&&(yt.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!de){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=I.width-ct&&xt>=0&&xt<=I.height-vt&&L.readPixels(at,xt,ct,vt,oe.convert(ve),oe.convert(ce),$t)}finally{let ue=N!==null?It.get(N).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,ue)}}},this.copyFramebufferToTexture=function(I,at,xt=0){let ct=Math.pow(2,-xt),vt=Math.floor(at.image.width*ct),$t=Math.floor(at.image.height*ct);Tt.setTexture2D(at,0),L.copyTexSubImage2D(L.TEXTURE_2D,xt,0,0,I.x,I.y,vt,$t),ht.unbindTexture()},this.copyTextureToTexture=function(I,at,xt,ct=0){let vt=at.image.width,$t=at.image.height,Yt=oe.convert(xt.format),te=oe.convert(xt.type);Tt.setTexture2D(xt,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,xt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,xt.unpackAlignment),at.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,I.x,I.y,vt,$t,Yt,te,at.image.data):at.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,I.x,I.y,at.mipmaps[0].width,at.mipmaps[0].height,Yt,at.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,ct,I.x,I.y,Yt,te,at.image),ct===0&&xt.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(I,at,xt,ct,vt=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let $t=Math.round(I.max.x-I.min.x),Yt=Math.round(I.max.y-I.min.y),te=I.max.z-I.min.z+1,ue=oe.convert(ct.format),ve=oe.convert(ct.type),ce;if(ct.isData3DTexture)Tt.setTexture3D(ct,0),ce=L.TEXTURE_3D;else if(ct.isDataArrayTexture||ct.isCompressedArrayTexture)Tt.setTexture2DArray(ct,0),ce=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ct.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ct.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ct.unpackAlignment);let de=L.getParameter(L.UNPACK_ROW_LENGTH),Ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Vn=L.getParameter(L.UNPACK_SKIP_PIXELS),pn=L.getParameter(L.UNPACK_SKIP_ROWS),Ci=L.getParameter(L.UNPACK_SKIP_IMAGES),qe=xt.isCompressedTexture?xt.mipmaps[vt]:xt.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,I.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,I.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,I.min.z),xt.isDataTexture||xt.isData3DTexture?L.texSubImage3D(ce,vt,at.x,at.y,at.z,$t,Yt,te,ue,ve,qe.data):ct.isCompressedArrayTexture?L.compressedTexSubImage3D(ce,vt,at.x,at.y,at.z,$t,Yt,te,ue,qe.data):L.texSubImage3D(ce,vt,at.x,at.y,at.z,$t,Yt,te,ue,ve,qe),L.pixelStorei(L.UNPACK_ROW_LENGTH,de),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vn),L.pixelStorei(L.UNPACK_SKIP_ROWS,pn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ci),vt===0&&ct.generateMipmaps&&L.generateMipmap(ce),ht.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?Tt.setTextureCube(I,0):I.isData3DTexture?Tt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Tt.setTexture2DArray(I,0):Tt.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){z=0,E=0,N=null,ht.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ju?"display-p3":"srgb",e.unpackColorSpace=He.workingColorSpace===Tl?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},vu=class extends Lo{};vu.prototype.isWebGL1Renderer=!0;var hl=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fl=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},dl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Vd("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new Y,Do=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),r=Ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),r=Ve(r,this.array),s=Ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zr=class extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,vo=new Y,Br=new Y,Ur=new Y,Nr=new Lt,_o=new Lt,Kd=new De,Fa=new Y,bo=new Y,Oa=new Y,wd=new Lt,Wc=new Lt,gd=new Lt,Bo=class extends Gn{constructor(t=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new dl(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new Do(i,3,0,!1)),Dr.setAttribute("uv",new Do(i,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new Lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-Ur.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;ka(Fa.set(-.5,-.5,0),Ur,o,Br,r,s),ka(bo.set(.5,-.5,0),Ur,o,Br,r,s),ka(Oa.set(.5,.5,0),Ur,o,Br,r,s),wd.set(0,0),Wc.set(1,0),gd.set(1,1);let a=t.ray.intersectTriangle(Fa,bo,Oa,!1,vo);if(a===null&&(ka(bo.set(-.5,.5,0),Ur,o,Br,r,s),Wc.set(0,1),a=t.ray.intersectTriangle(Fa,Oa,bo,!1,vo),a===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||e.push({distance:l,point:vo.clone(),uv:js.getInterpolation(vo,Fa,bo,Oa,wd,Wc,gd,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ka(n,t,e,i,r,s){Nr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(_o.x=s*Nr.x-r*Nr.y,_o.y=r*Nr.x+s*Nr.y):_o.copy(Nr),n.copy(t),n.x+=_o.x,n.y+=_o.y,n.applyMatrix4(Kd)}var _u=class extends Kn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=Pn,u=Pn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uo=class extends kn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new De,vd=new De,Ga=[],_d=new as,yg=new De,Ao=new Le,So=new er,pl=class extends Le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),_d.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(_d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),So.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),t.ray.intersectsSphere(So)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fr),vd.multiplyMatrices(i,Fr),Ao.matrixWorld=vd,Ao.raycast(t,Ga);for(let o=0,a=Ga.length;o<a;o++){let l=Ga[o];l.instanceId=s,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _u(new Float32Array(r*this.count),r,this.count,Bd,Wi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Xn=class extends Kn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Lt:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new Y,r=[],s=[],o=[],a=new Y,l=new De;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new Y)}s[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(In(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(In(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},No=class extends wi{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bu=class extends No{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Va=new Y,qc=new $u,Xc=new $u,Yc=new $u,Au=class extends wi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new Y){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Va.subVectors(r[0],r[1]).add(r[0]),c=Va);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Va.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),qc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,g,m),Xc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,g,m),Yc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,g,m)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Xc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Yc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(qc.calc(l),Xc.calc(l),Yc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Y().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bd(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function xg(n,t){let e=1-n;return e*e*t}function wg(n,t){return 2*(1-n)*n*t}function gg(n,t){return n*n*t}function To(n,t,e,i){return xg(n,t)+wg(n,e)+gg(n,i)}function vg(n,t){let e=1-n;return e*e*e*t}function _g(n,t){let e=1-n;return 3*e*e*n*t}function bg(n,t){return 3*(1-n)*n*n*t}function Ag(n,t){return n*n*n*t}function Co(n,t,e,i,r){return vg(n,t)+_g(n,e)+bg(n,i)+Ag(n,r)}var ml=class extends wi{constructor(t=new Lt,e=new Lt,i=new Lt,r=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Lt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,r.x,s.x,o.x,a.x),Co(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Su=class extends wi{constructor(t=new Y,e=new Y,i=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Y){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,r.x,s.x,o.x,a.x),Co(t,r.y,s.y,o.y,a.y),Co(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends wi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mu=class extends wi{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends wi{constructor(t=new Lt,e=new Lt,i=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Lt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(To(t,r.x,s.x,o.x),To(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eu=class extends wi{constructor(t=new Y,e=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Y){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(To(t,r.x,s.x,o.x),To(t,r.y,s.y,o.y),To(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(bd(a,l.x,c.x,u.x,f.x),bd(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Lt().fromArray(r))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:Au,CubicBezierCurve:ml,CubicBezierCurve3:Su,EllipseCurve:No,LineCurve:yl,LineCurve3:Mu,QuadraticBezierCurve:xl,QuadraticBezierCurve3:Eu,SplineCurve:wl}),Cu=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Tu[r.type]().fromJSON(r))}return this}},nr=class extends Cu{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new yl(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new xl(this.currentPoint.clone(),new Lt(t,e),new Lt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new ml(this.currentPoint.clone(),new Lt(t,e),new Lt(i,r),new Lt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new No(t,e,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$r=class n extends je{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=In(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,f=new Y,d=new Lt,p=new Y,x=new Y,g=new Y,m=0,y=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,y=t[A+1].y-t[A].y,p.x=y*1,p.y=-m,p.z=y*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[A+1].x-t[A].x,y=t[A+1].y-t[A].y,p.x=y*1,p.y=-m,p.z=y*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let A=0;A<=e;A++){let v=i+A*u*r,C=Math.sin(v),z=Math.cos(v);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*C,f.y=t[E].y,f.z=t[E].x*z,o.push(f.x,f.y,f.z),d.x=A/e,d.y=E/(t.length-1),a.push(d.x,d.y);let N=l[3*E+0]*C,Q=l[3*E+1],nt=l[3*E+0]*z;c.push(N,Q,nt)}}for(let A=0;A<e;A++)for(let v=0;v<t.length-1;v++){let C=v+A*t.length,z=C,E=C+t.length,N=C+t.length+1,Q=C+1;s.push(z,E,Q),s.push(N,Q,E)}this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},gl=class n extends $r{constructor(t=1,e=1,i=4,r=8){let s=new nr;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:r}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Kr=class n extends je{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new Y,u=new Lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=i+f/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class n extends je{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],p=[],x=0,g=[],m=i/2,y=0;A(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(p,2));function A(){let C=new Y,z=new Y,E=0,N=(e-t)/i;for(let Q=0;Q<=s;Q++){let nt=[],S=Q/s,P=S*(e-t)+t;for(let gt=0;gt<=r;gt++){let Mt=gt/r,K=Mt*l+a,bt=Math.sin(K),ut=Math.cos(K);z.x=P*bt,z.y=-S*i+m,z.z=P*ut,f.push(z.x,z.y,z.z),C.set(bt,N,ut).normalize(),d.push(C.x,C.y,C.z),p.push(Mt,1-S),nt.push(x++)}g.push(nt)}for(let Q=0;Q<r;Q++)for(let nt=0;nt<s;nt++){let S=g[nt][Q],P=g[nt+1][Q],gt=g[nt+1][Q+1],Mt=g[nt][Q+1];u.push(S,P,Mt),u.push(P,gt,Mt),E+=6}c.addGroup(y,E,0),y+=E}function v(C){let z=x,E=new Lt,N=new Y,Q=0,nt=C===!0?t:e,S=C===!0?1:-1;for(let gt=1;gt<=r;gt++)f.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),x++;let P=x;for(let gt=0;gt<=r;gt++){let K=gt/r*l+a,bt=Math.cos(K),ut=Math.sin(K);N.x=nt*ut,N.y=m*S,N.z=nt*bt,f.push(N.x,N.y,N.z),d.push(0,S,0),E.x=bt*.5+.5,E.y=ut*.5*S+.5,p.push(E.x,E.y),x++}for(let gt=0;gt<r;gt++){let Mt=z+gt,K=P+gt;C===!0?u.push(K,K+1,Mt):u.push(K+1,K,Mt),Q+=3}c.addGroup(y,Q,C===!0?1:2),y+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cs=class n extends Pe{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ru=class n extends je{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let v=new Y,C=new Y,z=new Y;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],C),p(e[E+2],z),l(v,C,z,A)}function l(A,v,C,z){let E=z+1,N=[];for(let Q=0;Q<=E;Q++){N[Q]=[];let nt=A.clone().lerp(C,Q/E),S=v.clone().lerp(C,Q/E),P=E-Q;for(let gt=0;gt<=P;gt++)gt===0&&Q===E?N[Q][gt]=nt:N[Q][gt]=nt.clone().lerp(S,gt/P)}for(let Q=0;Q<E;Q++)for(let nt=0;nt<2*(E-Q)-1;nt++){let S=Math.floor(nt/2);nt%2===0?(d(N[Q][S+1]),d(N[Q+1][S]),d(N[Q][S])):(d(N[Q][S+1]),d(N[Q+1][S+1]),d(N[Q+1][S]))}}function c(A){let v=new Y;for(let C=0;C<s.length;C+=3)v.x=s[C+0],v.y=s[C+1],v.z=s[C+2],v.normalize().multiplyScalar(A),s[C+0]=v.x,s[C+1]=v.y,s[C+2]=v.z}function u(){let A=new Y;for(let v=0;v<s.length;v+=3){A.x=s[v+0],A.y=s[v+1],A.z=s[v+2];let C=m(A)/2/Math.PI+.5,z=y(A)/Math.PI+.5;o.push(C,1-z)}x(),f()}function f(){for(let A=0;A<o.length;A+=6){let v=o[A+0],C=o[A+2],z=o[A+4],E=Math.max(v,C,z),N=Math.min(v,C,z);E>.9&&N<.1&&(v<.2&&(o[A+0]+=1),C<.2&&(o[A+2]+=1),z<.2&&(o[A+4]+=1))}}function d(A){s.push(A.x,A.y,A.z)}function p(A,v){let C=A*3;v.x=t[C+0],v.y=t[C+1],v.z=t[C+2]}function x(){let A=new Y,v=new Y,C=new Y,z=new Y,E=new Lt,N=new Lt,Q=new Lt;for(let nt=0,S=0;nt<s.length;nt+=9,S+=6){A.set(s[nt+0],s[nt+1],s[nt+2]),v.set(s[nt+3],s[nt+4],s[nt+5]),C.set(s[nt+6],s[nt+7],s[nt+8]),E.set(o[S+0],o[S+1]),N.set(o[S+2],o[S+3]),Q.set(o[S+4],o[S+5]),z.copy(A).add(v).add(C).divideScalar(3);let P=m(z);g(E,S+0,A,P),g(N,S+2,v,P),g(Q,S+4,C,P)}}function g(A,v,C,z){z<0&&A.x===1&&(o[v]=A.x-1),C.x===0&&C.z===0&&(o[v]=z/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function y(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Li=class extends nr{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new nr().fromJSON(r))}return this}},Sg={triangulate:function(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=jd(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,f,d,p;if(i&&(s=Rg(n,t,s,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let x=e;x<r;x+=e)f=n[x],d=n[x+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return Fo(s,o,e,a,l,p,0),o}};function jd(n,t,e,i,r){let s,o;if(r===kg(n,t,e,i)>0)for(s=t;s<e;s+=i)o=Ad(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=Ad(s,n[s],n[s+1],o);return o&&Rl(o,o.next)&&(ko(o),o=o.next),o}function ir(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Rl(e,e.next)||on(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fo(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Dg(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?Eg(n,i,r,s):Mg(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ko(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Tg(ir(n),t,e),Fo(n,t,e,i,r,s,2)):o===2&&Cg(n,t,e,i,r,s):Fo(ir(n),t,e,i,r,s,1);break}}}function Mg(n){let t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=p&&Gr(r,a,s,l,o,c,x.x,x.y)&&on(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Eg(n,t,e,i){let r=n.prev,s=n,o=n.next;if(on(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,x=u<f?u<d?u:d:f<d?f:d,g=a>l?a>c?a:c:l>c?l:c,m=u>f?u>d?u:d:f>d?f:d,y=zu(p,x,t,e,i),A=zu(g,m,t,e,i),v=n.prevZ,C=n.nextZ;for(;v&&v.z>=y&&C&&C.z<=A;){if(v.x>=p&&v.x<=g&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&Gr(a,u,l,f,c,d,v.x,v.y)&&on(v.prev,v,v.next)>=0||(v=v.prevZ,C.x>=p&&C.x<=g&&C.y>=x&&C.y<=m&&C!==r&&C!==o&&Gr(a,u,l,f,c,d,C.x,C.y)&&on(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;v&&v.z>=y;){if(v.x>=p&&v.x<=g&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&Gr(a,u,l,f,c,d,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;C&&C.z<=A;){if(C.x>=p&&C.x<=g&&C.y>=x&&C.y<=m&&C!==r&&C!==o&&Gr(a,u,l,f,c,d,C.x,C.y)&&on(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Tg(n,t,e){let i=n;do{let r=i.prev,s=i.next.next;!Rl(r,s)&&Qd(r,i,i.next,s)&&Oo(r,s)&&Oo(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),ko(i),ko(i.next),i=n=s),i=i.next}while(i!==n);return ir(i)}function Cg(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ng(o,a)){let l=tp(o,a);o=ir(o,o.next),l=ir(l,l.next),Fo(o,t,e,i,r,s,0),Fo(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Rg(n,t,e,i){let r=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=jd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Ug(c));for(r.sort(zg),s=0;s<r.length;s++)e=Pg(r[s],e);return e}function zg(n,t){return n.x-t.x}function Pg(n,t){let e=Ig(n,t);if(!e)return t;let i=tp(e,n);return ir(i,i.next),ir(e,e.next)}function Ig(n,t){let e=t,i=-1/0,r,s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,u=1/0,f;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Gr(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Oo(e,n)&&(f<u||f===u&&(e.x>r.x||e.x===r.x&&Lg(r,e)))&&(r=e,u=f)),e=e.next;while(e!==a);return r}function Lg(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function Dg(n,t,e,i){let r=n;do r.z===0&&(r.z=zu(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Bg(r)}function Bg(n){let t,e,i,r,s,o,a,l,c=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(o>1);return n}function zu(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ug(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gr(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Ng(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Fg(n,t)&&(Oo(n,t)&&Oo(t,n)&&Og(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||Rl(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Rl(n,t){return n.x===t.x&&n.y===t.y}function Qd(n,t,e,i){let r=Wa(on(n,t,e)),s=Wa(on(n,t,i)),o=Wa(on(e,i,n)),a=Wa(on(e,i,t));return!!(r!==s&&o!==a||r===0&&Ha(n,e,t)||s===0&&Ha(n,i,t)||o===0&&Ha(e,n,i)||a===0&&Ha(e,t,i))}function Ha(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wa(n){return n>0?1:n<0?-1:0}function Fg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Qd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Oo(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function Og(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function tp(n,t){let e=new Pu(n.i,n.x,n.y),i=new Pu(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Ad(n,t,e,i){let r=new Pu(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ko(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kg(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Cs=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Sd(t),Md(i,t);let o=t.length;e.forEach(Sd);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Md(i,e[l]);let a=Sg.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Sd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ps=class n extends je{constructor(t=new Li([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Gg,v,C=!1,z,E,N,Q;y&&(v=y.getSpacedPoints(u),C=!0,d=!1,z=y.computeFrenetFrames(u,!1),E=new Y,N=new Y,Q=new Y),d||(m=0,p=0,x=0,g=0);let nt=a.extractPoints(c),S=nt.shape,P=nt.holes;if(!Cs.isClockWise(S)){S=S.reverse();for(let L=0,rt=P.length;L<rt;L++){let tt=P[L];Cs.isClockWise(tt)&&(P[L]=tt.reverse())}}let Mt=Cs.triangulateShape(S,P),K=S;for(let L=0,rt=P.length;L<rt;L++){let tt=P[L];S=S.concat(tt)}function bt(L,rt,tt){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(rt,tt)}let ut=S.length,At=Mt.length;function Et(L,rt,tt){let yt,ht,Bt,It=L.x-rt.x,Tt=L.y-rt.y,Dt=tt.x-L.x,R=tt.y-L.y,M=It*It+Tt*Tt,it=It*R-Tt*Dt;if(Math.abs(it)>Number.EPSILON){let dt=Math.sqrt(M),Ct=Math.sqrt(Dt*Dt+R*R),zt=rt.x-Tt/dt,le=rt.y+It/dt,se=tt.x-R/Ct,Ft=tt.y+Dt/Ct,Vt=((se-zt)*R-(Ft-le)*Dt)/(It*R-Tt*Dt);yt=zt+It*Vt-L.x,ht=le+Tt*Vt-L.y;let fe=yt*yt+ht*ht;if(fe<=2)return new Lt(yt,ht);Bt=Math.sqrt(fe/2)}else{let dt=!1;It>Number.EPSILON?Dt>Number.EPSILON&&(dt=!0):It<-Number.EPSILON?Dt<-Number.EPSILON&&(dt=!0):Math.sign(Tt)===Math.sign(R)&&(dt=!0),dt?(yt=-Tt,ht=It,Bt=Math.sqrt(M)):(yt=It,ht=Tt,Bt=Math.sqrt(M/2))}return new Lt(yt/Bt,ht/Bt)}let St=[];for(let L=0,rt=K.length,tt=rt-1,yt=L+1;L<rt;L++,tt++,yt++)tt===rt&&(tt=0),yt===rt&&(yt=0),St[L]=Et(K[L],K[tt],K[yt]);let Pt=[],Ut,Gt=St.concat();for(let L=0,rt=P.length;L<rt;L++){let tt=P[L];Ut=[];for(let yt=0,ht=tt.length,Bt=ht-1,It=yt+1;yt<ht;yt++,Bt++,It++)Bt===ht&&(Bt=0),It===ht&&(It=0),Ut[yt]=Et(tt[yt],tt[Bt],tt[It]);Pt.push(Ut),Gt=Gt.concat(Ut)}for(let L=0;L<m;L++){let rt=L/m,tt=p*Math.cos(rt*Math.PI/2),yt=x*Math.sin(rt*Math.PI/2)+g;for(let ht=0,Bt=K.length;ht<Bt;ht++){let It=bt(K[ht],St[ht],yt);ot(It.x,It.y,-tt)}for(let ht=0,Bt=P.length;ht<Bt;ht++){let It=P[ht];Ut=Pt[ht];for(let Tt=0,Dt=It.length;Tt<Dt;Tt++){let R=bt(It[Tt],Ut[Tt],yt);ot(R.x,R.y,-tt)}}}let J=x+g;for(let L=0;L<ut;L++){let rt=d?bt(S[L],Gt[L],J):S[L];C?(N.copy(z.normals[0]).multiplyScalar(rt.x),E.copy(z.binormals[0]).multiplyScalar(rt.y),Q.copy(v[0]).add(N).add(E),ot(Q.x,Q.y,Q.z)):ot(rt.x,rt.y,0)}for(let L=1;L<=u;L++)for(let rt=0;rt<ut;rt++){let tt=d?bt(S[rt],Gt[rt],J):S[rt];C?(N.copy(z.normals[L]).multiplyScalar(tt.x),E.copy(z.binormals[L]).multiplyScalar(tt.y),Q.copy(v[L]).add(N).add(E),ot(Q.x,Q.y,Q.z)):ot(tt.x,tt.y,f/u*L)}for(let L=m-1;L>=0;L--){let rt=L/m,tt=p*Math.cos(rt*Math.PI/2),yt=x*Math.sin(rt*Math.PI/2)+g;for(let ht=0,Bt=K.length;ht<Bt;ht++){let It=bt(K[ht],St[ht],yt);ot(It.x,It.y,f+tt)}for(let ht=0,Bt=P.length;ht<Bt;ht++){let It=P[ht];Ut=Pt[ht];for(let Tt=0,Dt=It.length;Tt<Dt;Tt++){let R=bt(It[Tt],Ut[Tt],yt);C?ot(R.x,R.y+v[u-1].y,v[u-1].x+tt):ot(R.x,R.y,f+tt)}}}G(),D();function G(){let L=r.length/3;if(d){let rt=0,tt=ut*rt;for(let yt=0;yt<At;yt++){let ht=Mt[yt];U(ht[2]+tt,ht[1]+tt,ht[0]+tt)}rt=u+m*2,tt=ut*rt;for(let yt=0;yt<At;yt++){let ht=Mt[yt];U(ht[0]+tt,ht[1]+tt,ht[2]+tt)}}else{for(let rt=0;rt<At;rt++){let tt=Mt[rt];U(tt[2],tt[1],tt[0])}for(let rt=0;rt<At;rt++){let tt=Mt[rt];U(tt[0]+ut*u,tt[1]+ut*u,tt[2]+ut*u)}}i.addGroup(L,r.length/3-L,0)}function D(){let L=r.length/3,rt=0;k(K,rt),rt+=K.length;for(let tt=0,yt=P.length;tt<yt;tt++){let ht=P[tt];k(ht,rt),rt+=ht.length}i.addGroup(L,r.length/3-L,1)}function k(L,rt){let tt=L.length;for(;--tt>=0;){let yt=tt,ht=tt-1;ht<0&&(ht=L.length-1);for(let Bt=0,It=u+m*2;Bt<It;Bt++){let Tt=ut*Bt,Dt=ut*(Bt+1),R=rt+yt+Tt,M=rt+ht+Tt,it=rt+ht+Dt,dt=rt+yt+Dt;H(R,M,it,dt)}}}function ot(L,rt,tt){l.push(L),l.push(rt),l.push(tt)}function U(L,rt,tt){st(L),st(rt),st(tt);let yt=r.length/3,ht=A.generateTopUV(i,r,yt-3,yt-2,yt-1);mt(ht[0]),mt(ht[1]),mt(ht[2])}function H(L,rt,tt,yt){st(L),st(rt),st(yt),st(rt),st(tt),st(yt);let ht=r.length/3,Bt=A.generateSideWallUV(i,r,ht-6,ht-3,ht-2,ht-1);mt(Bt[0]),mt(Bt[1]),mt(Bt[3]),mt(Bt[1]),mt(Bt[2]),mt(Bt[3])}function st(L){r.push(l[L*3+0]),r.push(l[L*3+1]),r.push(l[L*3+2])}function mt(L){s.push(L.x),s.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vg(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Tu[r.type]().fromJSON(r)),new n(i,t.options)}},Gg={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new Lt(s,o),new Lt(a,l),new Lt(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[r*3],p=t[r*3+1],x=t[r*3+2],g=t[s*3],m=t[s*3+1],y=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-f),new Lt(d,1-x),new Lt(g,1-y)]:[new Lt(a,1-l),new Lt(u,1-f),new Lt(p,1-x),new Lt(m,1-y)]}};function Vg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class n extends Ru{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var vl=class n extends je{constructor(t=new Li([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(o,2));function c(u){let f=r.length/3,d=u.extractPoints(e),p=d.shape,x=d.holes;Cs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=x.length;m<y;m++){let A=x[m];Cs.isClockWise(A)===!0&&(x[m]=A.reverse())}let g=Cs.triangulateShape(p,x);for(let m=0,y=x.length;m<y;m++){let A=x[m];p=p.concat(A)}for(let m=0,y=p.length;m<y;m++){let A=p[m];r.push(A.x,A.y,0),s.push(0,0,1),o.push(A.x,A.y)}for(let m=0,y=g.length;m<y;m++){let A=g[m],v=A[0]+f,C=A[1]+f,z=A[2]+f;i.push(v,C,z),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hg(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function Hg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var bn=class n extends je{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new Y,d=new Y,p=[],x=[],g=[],m=[];for(let y=0;y<=i;y++){let A=[],v=y/i,C=0;y===0&&o===0?C=.5/e:y===i&&l===Math.PI&&(C=-.5/e);for(let z=0;z<=e;z++){let E=z/e;f.x=-t*Math.cos(r+E*s)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(r+E*s)*Math.sin(o+v*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(E+C,1-v),A.push(c++)}u.push(A)}for(let y=0;y<i;y++)for(let A=0;A<e;A++){let v=u[y][A+1],C=u[y][A],z=u[y+1][A],E=u[y+1][A+1];(y!==0||o>0)&&p.push(v,C,E),(y!==i-1||l<Math.PI)&&p.push(C,z,E)}this.setIndex(p),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class n extends je{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new Y,f=new Y,d=new Y;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let g=x/r*s,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let g=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,y=(r+1)*(p-1)+x,A=(r+1)*p+x;o.push(g,m,A),o.push(m,y,A)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Di=class extends ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Go=class extends ls{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ee(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var jr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Iu=class extends jr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cf:s=t,a=2*e-i;break;case Rf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cf:o=t,l=2*i-e;break;case Rf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(r-e),g=x*x,m=g*x,y=-d*m+2*d*g-d*x,A=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*g+.5*x,C=p*m-p*g;for(let z=0;z!==a;++z)s[z]=y*o[u+z]+A*o[c+z]+v*o[l+z]+C*o[f+z];return s}},Lu=class extends jr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(r-e),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Du=class extends jr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Bi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Iu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ya:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Wg(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*i,d=f-i,p=f+i;for(let x=0;x!==i;++x){let g=e[f+x];if(g!==e[d+x]||g!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Ja;var sr=class extends Bi{};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ya;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bu=class extends Bi{};Bu.prototype.ValueTypeName="color";var Uu=class extends Bi{};Uu.prototype.ValueTypeName="number";var Nu=class extends jr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)xi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Vo=class extends Bi{InterpolantFactoryMethodLinear(t){return new Nu(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.DefaultInterpolation=Ja;Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Bi{};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Ya;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends Bi{};Fu.prototype.ValueTypeName="vector";var Ou=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},qg=new Ou,ku=class{constructor(t){this.manager=t!==void 0?t:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends Gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},_l=class extends Ho{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jc=new De,Ed=new Y,Td=new Y,bl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),Td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Td),e.updateMatrixWorld(),Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cd=new De,Mo=new Y,Zc=new Y,Gu=class extends bl{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Mo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Mo),Zc.copy(i.position),Zc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Zc),i.updateMatrixWorld(),r.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Cd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd)}},Al=class extends Ho{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Vu=class extends bl{constructor(){super(new ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sl=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ku="\\[\\]\\.:\\/",Xg=new RegExp("["+Ku+"]","g"),ju="[^"+Ku+"]",Yg="[^"+Ku.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",ju),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),jg=new RegExp("^"+Jg+Zg+$g+Kg+"$"),Qg=["material","materials","bones","map"],Hu=class{constructor(t,e,i){let r=i||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Qg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Hu;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);var Rd=new De,Wo=class{constructor(t,e,i=0,r=1/0){this.ray=new il(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rd),this}intersectObject(t,e=!0,i=[]){return Wu(t,this,i,e),i.sort(zd),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Wu(t[r],this,i,e);return i.sort(zd),i}};function zd(n,t){return n.distance-t.distance}function Wu(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)Wu(r[s],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function np(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new je,c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=ep(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let g=0;g<o[u].length;++g)p.push(o[u][g][d]);let x=ep(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function ep(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new kn(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,p=u.count;d<p;d++)for(let x=0;x<e;x++){let g=u.getComponent(d,x);a.setComponent(d+f,x,g)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function us(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Qn(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Fe(n,t,e,i=1,r=i){let s=new Xn(Qn(n,t,e));return s.colorSpace=rn,s.wrapS=s.wrapT=Ro,s.repeat.set(1/i,1/r),s.anisotropy=4,s}function eo(n,t,e,i,r,s,o=!0){for(let a=0;a<i;a++){n.fillStyle=o&&s()>.5?`rgba(255,255,255,${r*s()})`:`rgba(0,0,0,${r*s()})`;let l=1+s()*3;n.fillRect(s()*t,s()*e,l,l)}}var Zt=(n,t={})=>new Di({color:n,...t});function ip(n){let t=new Xn(Qn(256,256,e=>{e.fillStyle=n[0],e.fillRect(0,0,256,256);let i=e.createLinearGradient(0,0,60,256);i.addColorStop(0,n[3]),i.addColorStop(.35,n[2]),i.addColorStop(.6,n[1]),i.addColorStop(.8,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256);let r=e.createRadialGradient(100,66,2,100,66,74);r.addColorStop(0,"rgba(255,255,245,.95)"),r.addColorStop(.3,"rgba(255,248,220,.35)"),r.addColorStop(1,"rgba(255,248,220,0)"),e.fillStyle=r,e.fillRect(0,0,256,256)}));return t.colorSpace=rn,t}function sp(){let n=us(7),t={};t.facade=Zt("#f6f4ee"),t.trim=Zt("#fbfaf6"),t.plinth=Zt(16777215,{map:Fe(256,128,(o,a,l)=>{o.fillStyle="#dcd8cf",o.fillRect(0,0,a,l),eo(o,a,l,900,.05,n),o.strokeStyle="rgba(90,84,74,.45)",o.lineWidth=2,o.strokeRect(0,0,128,64),o.strokeRect(128,0,128,64),o.strokeRect(-64,64,128,64),o.strokeRect(64,64,128,64),o.strokeRect(192,64,128,64)},2,.9)}),t.stone=Zt("#d9d5cb"),t.roof=Zt("#8d918f"),t.dark=Zt("#23211f"),t.fake=Zt("#33414d",{emissive:"#1a2732"}),t.gold=new Go({matcap:ip(["#5a3f14","#a97a2a","#e0b65a","#f7e3a4"])}),t.brass=t.gold,t.grass=Zt(16777215,{map:Fe(256,256,(o,a,l)=>{o.fillStyle="#6f9150",o.fillRect(0,0,a,l),o.fillStyle="rgba(255,255,220,.07)",o.fillRect(0,0,a/2,l),eo(o,a,l,6e3,.09,n)},6)}),t.gravel=Zt(16777215,{map:Fe(256,256,(o,a,l)=>{o.fillStyle="#d9cdb6",o.fillRect(0,0,a,l),eo(o,a,l,5e3,.16,n)},3)}),t.leaf=Zt("#4f7a41"),t.leaf2=Zt("#6b9150"),t.hedge=Zt("#3f6a39"),t.trunk=Zt("#6b5644"),t.flower=Zt("#c84f4f"),t.flower2=Zt("#e9c651"),t.water=Zt("#7fb0c4",{emissive:"#1c3a46"}),t.marble=Zt(16777215,{map:Fe(512,512,(o,a,l)=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let f=(c+u)%2;o.fillStyle=f?"#3d4244":"#efebe2",o.fillRect(c*256,u*256,256,256),o.save(),o.beginPath(),o.rect(c*256,u*256,256,256),o.clip();for(let d=0;d<9;d++){o.strokeStyle=f?`rgba(255,255,255,${.05+n()*.1})`:`rgba(110,104,96,${.06+n()*.12})`,o.lineWidth=1+n()*3;let p=c*256+n()*256,x=u*256;o.beginPath(),o.moveTo(p,x);for(let g=0;g<6;g++)p+=(n()-.4)*70,x+=48,o.lineTo(p,x);o.stroke()}o.restore()}},2)}),t.parquet=Zt(16777215,{map:Fe(512,512,(o,a,l)=>{o.fillStyle="#7d5532",o.fillRect(0,0,a,l);let c=64,u=128,f=["#9a6a3f","#8d5f37","#a57447","#845733","#96673d"];for(let d=0;d<8;d++)for(let p=-2;p<18;p++){let x=d%2?1:-1,g=p*32;o.beginPath(),o.moveTo(d*c,g+(x>0?64:0)),o.lineTo((d+1)*c,g+(x>0?0:64)),o.lineTo((d+1)*c,g+32+(x>0?0:64)),o.lineTo(d*c,g+32+(x>0?64:0)),o.closePath(),o.fillStyle=f[((p+16)%16*3+d*2)%5],o.fill(),o.strokeStyle="rgba(50,28,12,.45)",o.lineWidth=1.5,o.stroke()}},1.6)}),t.wood=Zt(16777215,{map:Fe(256,256,(o,a,l)=>{o.fillStyle="#6b4024",o.fillRect(0,0,a,l);for(let c=0;c<90;c++){o.strokeStyle=n()>.5?`rgba(30,12,4,${.08+n()*.16})`:`rgba(210,140,80,${.05+n()*.1})`,o.lineWidth=1+n()*2;let u=n()*l;o.beginPath(),o.moveTo(0,u),o.bezierCurveTo(80,u+6*(n()-.5),170,u+8*(n()-.5),a,u),o.stroke()}})});let e=(o,a)=>(l,c,u)=>{l.fillStyle=o,l.fillRect(0,0,c,u),l.fillStyle=a;let f=(d,p)=>{for(let x=0;x<6;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/3),l.beginPath(),l.ellipse(0,-34,9,24,0,0,7),l.fill(),l.restore();l.beginPath(),l.arc(d,p,8,0,7),l.fill();for(let x=0;x<4;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/2+Math.PI/4),l.beginPath(),l.arc(0,-74,5,0,7),l.fill(),l.restore()};f(128,128),f(0,0),f(256,0),f(0,256),f(256,256)};t.wallGallery=Zt(16777215,{map:Fe(256,256,e("#2f4d43","#36574c"),.9)}),t.wallLibrary=Zt(16777215,{map:Fe(256,256,e("#8b3a34","#94433b"),.9)}),t.wallBig=Zt(16777215,{map:Fe(256,256,e("#41597a","#4a6486"),.9)}),t.wallDining=Zt(16777215,{map:Fe(256,256,e("#c9a553","#d2b064"),.9)}),t.wallCab=Zt("#d9cfb9"),t.wallCinema=Zt("#4a2226"),t.carpetDark=Zt(16777215,{map:Fe(128,128,(o,a,l)=>{o.fillStyle="#3a2a2e",o.fillRect(0,0,a,l),eo(o,a,l,1500,.14,n)},1.2)}),t.wallHall=Zt("#ece5d6"),t.wallUp=Zt(16777215,{map:Fe(256,256,e("#5b3b52","#65435b"),.9)}),t.wallYellow=Zt(16777215,{map:Fe(256,256,e("#e3c365","#ead07c"),.9)}),t.wallBed=Zt("#c9d6df"),t.wallGarden=Zt("#e4ead9"),t.curtainBlue=Zt("#48688a",{side:Ln}),t.copper=Zt("#7fa894"),t.beak=Zt("#e08a2c"),t.rosePink=Zt("#e59ab0"),t.fir=Zt("#35583c"),t.spray=new an({color:"#eef8fc"}),t.carpetBed=Zt(16777215,{map:Fe(128,128,(o,a,l)=>{o.fillStyle="#b9b3a4",o.fillRect(0,0,a,l),eo(o,a,l,1500,.08,n)},1.2)}),t.tile=Zt(16777215,{map:Fe(256,256,(o,a,l)=>{o.fillStyle="#dfe3d6",o.fillRect(0,0,a,l),o.fillStyle="#8fa68a";for(let[c,u]of[[0,0],[256,0],[0,256],[256,256],[128,128]])o.beginPath(),o.moveTo(c,u-40),o.lineTo(c+40,u),o.lineTo(c,u+40),o.lineTo(c-40,u),o.fill();o.strokeStyle="rgba(80,90,70,.35)",o.lineWidth=3,o.strokeRect(0,0,128,128),o.strokeRect(128,128,128,128),o.strokeRect(128,0,128,128),o.strokeRect(0,128,128,128)},1.2)}),t.wallOval=Zt(16777215,{map:Fe(128,16,(o,a,l)=>{o.fillStyle="#eadfc4",o.fillRect(0,0,a,l),o.fillStyle="#e2d5b6",o.fillRect(0,0,64,l)},.34,1)}),t.ceil=Zt("#f7f5ef"),t.sky=new an({color:"#fffdf6"}),t.bulb=new an({color:"#fff3cf"}),t.fire=new an({color:"#f08a35"}),t.red=Zt("#9c2f2c"),t.redEdge=Zt("#c9a04f"),t.leather=Zt("#5b3524"),t.sofa=Zt("#e9e1cf"),t.cushion=Zt("#54708f"),t.navy=Zt("#2c3f5a"),t.curtain=Zt("#c7a04e",{side:Ln}),t.curtainRed=Zt("#7c2a28",{side:Ln}),t.paper=Zt("#f4efe2"),t.green=Zt("#2f6b46"),t.pot=Zt("#b9b2a2"),t.glass=new an({color:"#dff0f8",transparent:!0,opacity:.16,depthWrite:!1,side:Ln}),t.carpetOval=Zt(16777215,{map:(()=>{let o=Fe(1024,1024,(a,l,c)=>{let u=l/2,f=(d,p)=>{a.fillStyle=p,a.beginPath(),a.arc(u,u,d,0,7),a.fill()};a.fillStyle="#31475f",a.fillRect(0,0,l,c),f(u,"#31475f"),f(480,"#c9a65a"),f(470,"#3b5470"),f(400,"#c9a65a"),f(394,"#d9d0b8");for(let d=0;d<48;d++)a.save(),a.translate(u,u),a.rotate(d*Math.PI/24),a.fillStyle="#cfc4a7",a.beginPath(),a.moveTo(0,0),a.lineTo(-13,-394),a.lineTo(13,-394),a.fill(),a.restore();for(let d=0;d<32;d++)a.save(),a.translate(u,u),a.rotate(d*Math.PI/16),a.fillStyle="#d9b869",a.beginPath(),a.arc(0,-435,11,0,7),a.fill(),a.restore();f(120,"#c9a65a"),f(112,"#3b5470");for(let d=0;d<16;d++)a.save(),a.translate(u,u),a.rotate(d*Math.PI/8),a.fillStyle=d%2?"#d9b869":"#efe6cd",a.beginPath(),a.moveTo(-14,0),a.lineTo(0,-100),a.lineTo(14,0),a.fill(),a.restore()},1);return o.wrapS=o.wrapT=yn,o})()}),t.rug=Zt(16777215,{map:Fe(512,768,(a,l,c)=>{let u=(f,d)=>{a.fillStyle=d,a.fillRect(f,f,l-2*f,c-2*f)};u(0,"#c4a76a"),u(12,"#6e2525"),u(56,"#c4a76a"),u(62,"#2d3b4d"),u(84,"#7f2f2c"),a.fillStyle="#c4a76a";for(let f=34;f<c;f+=35)a.fillRect(29,f-5,10,10),a.fillRect(l-39,f-5,10,10);for(let f=64;f<l-40;f+=35)a.fillRect(f,29,10,10),a.fillRect(f,c-39,10,10);a.save(),a.translate(l/2,c/2);for(let[f,d]of[[1,"#c4a76a"],[.92,"#2d3b4d"],[.6,"#c4a76a"],[.5,"#7f2f2c"]])a.fillStyle=d,a.beginPath(),a.moveTo(0,-250*f),a.lineTo(150*f,0),a.lineTo(0,250*f),a.lineTo(-150*f,0),a.fill();a.restore()},1)}),t.globe=Zt(16777215,{map:Fe(512,256,(o,a,l)=>{o.fillStyle="#86a9b0",o.fillRect(0,0,a,l),o.fillStyle="#cdb98a";for(let c=0;c<9;c++){let u=n()*a,f=50+n()*150;for(let d=0;d<26;d++)o.beginPath(),o.arc((u+a)%a,f,6+n()*15,0,7),o.fill(),u+=(n()-.5)*34,f+=(n()-.5)*22}o.strokeStyle="rgba(60,60,50,.25)";for(let c=0;c<12;c++)o.beginPath(),o.moveTo(c*a/12,0),o.lineTo(c*a/12,l),o.stroke()},1)}),t.wallBall=Zt(16777215,{map:Fe(256,256,e("#efe2c4","#e4d3a9"),1.3)}),t.wallBook=Zt(16777215,{map:Fe(256,256,e("#2f4a63","#375570"),.9)}),t.wallNight=Zt("#232c55"),t.wallPool=Zt("#cfe6ea"),t.wallGym=Zt("#e9e0cc"),t.wallGame=Zt(16777215,{map:Fe(256,256,e("#3b3062","#453972"),.9)}),t.wallTun=Zt("#cfc6b2"),t.wallSafe=Zt("#7a6a48"),t.wallSit=Zt("#4b5c6b"),t.wallClub=Zt("#2a1f3d"),t.concrete=Zt(16777215,{map:Fe(256,256,(o,a,l)=>{o.fillStyle="#b4b1a9",o.fillRect(0,0,a,l),eo(o,a,l,3500,.1,n),o.strokeStyle="rgba(70,66,60,.35)",o.lineWidth=2,o.strokeRect(0,0,a,l)},3)}),t.azure=Zt(16777215,{map:Fe(128,128,(o,a,l)=>{o.fillStyle="#4fb3cf",o.fillRect(0,0,a,l),o.strokeStyle="rgba(255,255,255,.55)",o.lineWidth=3;for(let c of[0,64])o.strokeRect(c,0,64,64),o.strokeRect(c,64,64,64)},.8)}),t.pool=Zt("#8fdcf0",{transparent:!0,opacity:.42,depthWrite:!1,side:Ln}),t.rubber=Zt("#26262a"),t.carBlack=Zt("#17181c",{emissive:"#0a0b0e"}),t.carRed=Zt("#c22a22"),t.mirror=new Go({matcap:ip(["#4a5563","#93a3b8","#dfe9f5","#ffffff"]),flatShading:!0});let i=o=>new an({color:o});t.neonP=i("#ff6db4"),t.neonB=i("#58c8ff"),t.neonG=i("#86f5a4"),t.neonY=i("#ffdc5e");let r=(o,a,l)=>{let c=Fe(o,a,l,1);return c.wrapS=c.wrapT=yn,new an({map:c})};t.screen=r(256,192,(o,a,l)=>{o.fillStyle="#0c1830",o.fillRect(0,0,a,l),o.strokeStyle="#5fe0ff",o.lineWidth=3,o.beginPath();for(let c=0;c<=16;c++)o.lineTo(c*16,150-c*5-n()*34);o.stroke();for(let c=0;c<8;c++)o.fillStyle=c%2?"#ffcf5a":"#6ff0a0",o.fillRect(18+c*28,178,16,-10-n()*40);o.fillStyle="#e8f6ff",o.font="700 22px system-ui, sans-serif",o.fillText("Всё идёт. Куда?",16,32)}),t.screen2=r(256,192,(o,a,l)=>{o.fillStyle="#1a0f2c",o.fillRect(0,0,a,l),o.fillStyle="#86f5a4";for(let c=0;c<9;c++)o.fillRect(20+c*25,26,12,12);o.fillStyle="#ffdc5e";for(let c=0;c<6;c++)o.fillRect(34+c*34,66,14,14);o.fillStyle="#ff6db4",o.fillRect(112,160,34,12),o.fillRect(124,148,10,12),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("СЧЁТ 000001",58,122)}),t.screenMap=r(256,192,(o,a,l)=>{o.fillStyle="#0d2a36",o.fillRect(0,0,a,l),o.fillStyle="#2f7d68";for(let c=0;c<6;c++){let u=20+n()*216,f=50+n()*110;for(let d=0;d<14;d++)o.beginPath(),o.arc(u,f,5+n()*9,0,7),o.fill(),u+=(n()-.5)*26,f+=(n()-.5)*18}o.strokeStyle="rgba(140,230,255,.3)",o.lineWidth=1;for(let c=1;c<8;c++)o.strokeRect(c*32,0,0,l),o.strokeRect(0,c*24,a,0);o.fillStyle="#ff6a5a",o.beginPath(),o.arc(128,96,7,0,7),o.fill(),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("Мы примерно тут",48,30)}),t.stars=new an({map:Fe(512,512,(o,a,l)=>{o.fillStyle="#0b1030",o.fillRect(0,0,a,l);for(let c=0;c<320;c++)o.fillStyle=`rgba(255,${230+n()*25|0},${190+n()*65|0},${.3+n()*.7})`,o.beginPath(),o.arc(n()*a,n()*l,.5+n()*n()*2.6,0,7),o.fill();o.fillStyle="rgba(150,170,255,.05)";for(let c=0;c<60;c++){let u=n();o.beginPath(),o.arc(u*a,l*(.2+u*.6)+(n()-.5)*90,20+n()*40,0,7),o.fill()}},8)});let s=Fe(8,64,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"rgba(20,14,8,0)"),c.addColorStop(.6,"rgba(20,14,8,.12)"),c.addColorStop(1,"rgba(20,14,8,.38)"),o.fillStyle=c,o.fillRect(0,0,a,l)});return s.wrapS=s.wrapT=yn,t.ao=new an({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),t.shade=new an({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let o=Fe(128,128,a=>{let l=a.createRadialGradient(64,64,8,64,64,64);l.addColorStop(0,"rgba(15,10,5,.5)"),l.addColorStop(.6,"rgba(15,10,5,.28)"),l.addColorStop(1,"rgba(15,10,5,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)});return o.wrapS=o.wrapT=yn,o})()}),t}var qo=class{constructor(t){this.M=t,this.bins=new Map}add(t,e,i=0,r=0,s=0,o=0,a=1,l=1,c=1){let u=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(u.attributes))["position","normal","uv"].includes(f)||u.deleteAttribute(f);u.applyMatrix4(new De().compose(new Y(i,r,s),new xi().setFromEuler(new jn(0,o,0)),new Y(a,l,c))),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(u)}box(t,e,i,r,s,o,a,l=0){this.add(t,new Ne(s,o,a),e,i,r,l)}slab(t,e,i,r,s,o,a,l=0){this.box(t,e,i+o/2,r,s,o,a,l)}cyl(t,e,i,r,s,o,a,l=16){this.add(t,new Pe(o,s,a,l),e,i+a/2,r)}ball(t,e,i,r,s,o=14){this.add(t,new bn(s,o,Math.max(6,o*.7|0)),e,i,r)}quad(t,e,i=[[0,0],[1,0],[1,1],[0,1]],r){let s=new je,o=[0,1,2,0,2,3],a=[],l=[],c=[];if(!r){let u=new Y(...e[0]),f=new Y(...e[1]).sub(u),d=new Y(...e[3]).sub(u);r=f.cross(d).normalize().toArray()}for(let u of o)a.push(...e[u]),l.push(...i[u]),c.push(...Array.isArray(r[0])?r[u]:r);s.setAttribute("position",new be(a,3)),s.setAttribute("normal",new be(c,3)),s.setAttribute("uv",new be(l,2)),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(s)}floor(t,e,i,r,s,o,a=!0){let l=[[e,-s],[i,-s],[i,-r],[e,-r]],c=[[e,o,s],[i,o,s],[i,o,r],[e,o,r]];a?this.quad(t,c,l):this.quad(t,[c[3],c[2],c[1],c[0]],[l[3],l[2],l[1],l[0]])}build(t,e=new Set,i=new Map){for(let[r,s]of this.bins){let o=new Le(np(s),r);o.castShadow=!e.has(r),o.receiveShadow=!(r.isMeshBasicMaterial||r.isMeshMatcapMaterial),o.renderOrder=i.get(r)||0,o.matrixAutoUpdate=!1,t.add(o)}this.bins.clear()}};var zl={ffffff:"000KAwAuywCtEwyvCwCzAxyxIwyvywCtApIqzsysCrBvxvzwyvIwzuywDtCwxvDwxvHvBuBvwv5w4w5w5w4w5w.ca00ECCyEAEwxvAwzyCwCzCwwvAwAsMwCAywwxzwBrAwAxAAAwAzBwxvxwxxxwxvAwDszwAyyzAxyxywKGzwwvxuBuJnAwAzxwztyvAyAwACyywByyEwyxywyyEwAAAwBsywAtBwAsyvCBAwzyxzzwzuyyywyywyAwwbwb.8I0ctAzAsAwAACwAEvAzxyzwyuyszmzswsssvwtypwps.8G0iuurwsspxsBoAoEyEyyAyywzyLuyuAwyxyvxptsutxuzs.6X0ovDyxwAyzEzCwzyxyzuyAzvAtBywoxsqqvuwutqtwrwtwtsuwuywzwzuypu.8W0HxBDwAxzwxtzuBxzzzwyqvwwsuwvwwquwsssyousHsz.6W0usyuwowsAwzqzwBAzuCyyxzCwyuzyywytCwxuBrytyswuswqr.8c0QwxGDxwyuzwAzAwBCxzwAAAwABwxoAuAwwmuowosomwuApuuyjyuy.7w0LuuuwsztwuutwtsswtytErzuzuyswtytuuwwyswwzyAuzyzwAuxwACAywCswqyuUyEowsBs.9x0IqwuAvysuturwuzwxyBwDAAyxywxvxsBszsyswuyu.300OswsyuwttuwuxtAtukItywyvAwyBzyxwAAvyxwyACwAuytyuwtuvwrCsywxyxyyxzBACyAyzzzCyyywyryuyvymyqweArytwrztwqvwssur.8X0OxKCwyyyAByBCxwxuwoqrwptqtw.8b0SvxuzuCyzywAyywCDwAuywAuytCuywyxxvBzyzwxsAtyxCwAuyqCqysusutvqsprwssuwszqr.bi0UwyyzwzuytwvAAyyywCywyDAwDrxtwpsuomss.2F1pvuuuvtsxvvvtvvsuuuyosswwuysyoCqwsDmFwyuwwAAyyBAzAxGwFBDwvursAuCpyvyyAwzv.8Z10vFAAAzxwDAzsvsuuqtuvwuutuv.3810wEuyuCrEvPIFyxAtwsArwurpwqysDqxsrwvqtuws.8612wwvytyrAvyvAxAwzuBuysywzAzyAABEwzuExwsrtxuwtvuyuyqCowsrqpuuw.7r17vwqDuMsBuDwywwAzAwCsAvyuyxzwwrxwAwxuvuusxuppsq.3q1cuCqBuzwBzBxBsBxArAwwBBEwAzDxyzyyywCtypzuBwzuwuttvrwivvwlxvwtrwwyowtupwru.6W1dvxxAuyrAvyzxzBwAyzwBCAzvAwyuxwypAqyf.6F1llDwMuywxywAAAxAGyEyyywAtypHowqvwqsvsuswsusvuswqr.7p1IBEwyyxCwAvAyywFuBtwvwuqqvsssvsqsuwwyyAwzuxswwAuyuwuwuy.1J1wpysytDpDwzwxwCtytywzyAyxyywByxwFyyyAzwBtAswuxuvoxuxqEovszsyvwtssto.2-1IuywDvDBvxxwAxAtByCvxswuywAsCwCCvyxyxvDxyzwzuAuupyvzuBwyxyxuCBwzyyuAuxuwtutuqysBuylustvswrsowuwomoq.7M1WwxCAGzzBzyCwyxyAwzCxwysyyDCxyuAwAyyywwyuwsysAqAuwsvuwovwwsswuuswszqvtttvuvvuwruvnvtyrwrC.6s1MsAoywIyxwFywuCywyCAwCAywyuAyywzszwwovuwstsqfuvtwts.3P1WwyyxDxADyyywytwsutqpuxuxrw.7G1SoywAqAwGAyyAwxuCqBpCzIyywyywGyzsxsxuBwyuDwArypwqnoEmwusu.1R1YvwoEwAuCyBtEByAzwywzyxwCAyCAxwysuoxrwvBwyuAwzyypwrsstwpxuswtxvwrvurs.301YnwvAqCwAuAwyuywyyyywAtBwztAvurwuzu.3Y1-qwuuuwuAuzqzwGyyzwxyzwzsywCxAtzqrs.7Y23qDvABAABuFzyzzExzsxsxuAwwuuszuxutwuvwsttpwuurr.3B2hrzwAAEwxtArzwEAAyyAwzyBBAxywxvwszryuzuyuvuxktuvrwqvuqxsyvwtuuwuv.2V2kswrzuwuBsywAuyuwtzyAwxuzwByABACwAwCqCtyuxttrxtvsswuxttwuzo.6o2ouyuBAxAzwEzEzyywyrAtxtwqutwttutwtxrs.8G2EusttttuutwtyswowwAsAtxqvxExAzwyuEwAywyEyAtAvCp.6U2CyDxzBBDyBzCvzvyswutpunqvwxuuuwmD.9G2WqsmvvvwsvtstsuuuvstuqAlutBsBtwrwqCsysyovuzsxrGvBwBxzzwAszAzwBqFuyyAyyzwxyyAwyuAwyyAzACyxIyAtFxwuvuwsysFkzvvs.8i2OuuoxsxttvluuuwwyqAqwtzrxwysBwxHzxyvznGuAwAAwwvBvDsHwBAywwsyqCnAtxu.7o2PuztAswwyzAyxzxBAADAxwqEmzswulutu.f43iuywzyyzwxtut.4E4JuxuxqzsCswwyBAvAxwxAyyCwyvwpwuuszswuxu.4v5cwxxwBzvAyyywDsAwDBywytuqpowputswsBtxvAuytx.1o5cwDuzsAwxyyywAzyAwAwxAwABAxyzzyxwEqwvsvutwottwuvwstwtyuwuswssqwuu.4A5fovvxrwuxwAwwuDyywzAvxtzrBwxvyu.4-5lvxwyzDzxzAywwtytusuu.505wuDsBwyCCIAzwAuywCCzCyyCzywztxwyyzwtowsCqysAtwsvvpusAsstwtAswrstnuvuwsyqwuywAwxuwus.fs5EwywAwCuywwBzzzCGwyDwxvywwussurwqzswuvvusuuquuxuw.3e5FswuywzAwyu.3H6euutwuwuywBwxBwAs.eC6AqCpApCuCuAwAywAAAEyyAyAAOwvmtswvyvwrAtwuqqusssvtwtytwv.9y6UyIAzxztAwEtAvwwCwxwzxxzwCrAwywxAzzCwyuzxBvAyxwwuAqAzzwvqzrwromvsvuwtBrvsswsyswuwqwuyowsuqwusuw.8Z70vwmIpEmExBuywzyAwAwyyzHwBzzwCqAvwjvssoxszqwsvvyvvs.2o78wxCzzuvssw.8g7awGsCuAsEzAAvxvywCCxAzyywAsxswsutxuwpxuDswusuuwqususs.eR7bvxyGBAwBBBwAGwytzpwsvsuwtutysqryqp.fP7ouwmCtwosswuyqwuCtCryqwvywyABxCuztwswwJBzywzsDuxvwryuzuByyzvzwEyzAwEAAwCsynvwvrtqwtzswjzp.d07suvsxqwtuvwrAruqDsxuyuutytttxpqswuywJyzwAqAwByzyAywAzwzwyAwBzywwtzsxrBtyqAuCuGnyvxtztzvCq.ao7AvutxstvwtAwAtwvuqxsvsyuwqswsoyqAsvuywyBBwAxywyuApAtAswsAwFADyxztzwyuGwAswvyuCtGtGvEtzwzxyyxwwkvuxo.7T7DvywxwCwxwByxwHuyqwwHAzyCxwysyvJvLGJxwtuuwuAqwuswuuqvopuwtrvsArwsyqttqxsslw.b77EtwuwsvqzuyswtuvwoCwByyAxAAxCzyCwCuwqzuupztEwwu.8k7KuywBsBwAyAEEAxAwAyywyuCwxtsswtpsuuwtyrutuwsAuxstvs.aq7LwLywzAzwxyxzwxAwwyywCsywwuuuwqssswtsvs.cV8cqpxrqrsuuvuvqzuAwyuysywysAwAuyrtsvtuwstvvxwLwxwBGzAvAAyvAwyyxAxwyuBuzrKwyvyuwu.eQ8buDuIAAAzAxCCAvAzwCywwByyKwyvDwwqxuAwyyywyxEwwdqkwsvvwvtwsAqwrsrwtqvqyuwuuuuwswuywCsyqyuyswtuvwsy.aq7-wDyyyAwyyywywxwyuAwABzAxywyvCwBuwvwsvtwrusvsuwoAwtuwtuvstwsr.bm88uwtyrystuvuuwuuuqyswwysuvyvyyByBwAyywAszmxvxwxFGAHyzxwzqBuzwAyywCrAwAAAwztwsliwmxu.8y8mwyyyyAAwAzCwyxMvDsAvAtwvvvspvsrxsvosuwuwssuwqEqwvxvA.ex86suuwuyrwuypuryqwtutwsyquwAwyqAuAwEEyGDMxAyywyuyvEwwtxvvuqrusyuxtztEs.ep8gtCwxEFwyuAmwvyxyywAzAwKFCwCuBxzuIwvrvupwtsosqqxixswsoysAuvvvtw.dj8orutsvuwsswvyosvwuwwMvytyiwsBuxuytwtrsvuAvCFxwxAxyyAwEDywAsAwyzADywxvCwBqyrysvuwsyswsys.5R8onwsBsArzrwuyswvyuwvuuwuywDAwAvyywxAAAwwvywxxzwxxAwyuzvCwwryuwuuuwsvtyt.5S8owCuyyAuAAzuzvAAvxvyvywzuywxxyCBwxvyxywCvCwxvxtwruunwvurwrstqwuouvw.c08swCBEAwxxywxvBwxmtuswqwsu",ff0000:"ai32uICDAFwyuAwyuxwFCCwzsywzuzyAAxyyyAyyIzytywAzywAvAtzvyxzAGwAyEwAvwuyuAuyuyswtyswuutxrvuyvvuzswwuussurCsBtwvxvxqvtssqvtznxsuvupsmxsrtwrAsulyqsnwpwrw.745YqwswmkqwtxtAwzACwxvylBksuwsysEuywytABExzxxyzwAuytxvAtzwyFJAwDqxsxsDoywxsvuCsCtAwyyyzywwyyzzvCsyrwtuwwuvuwuxuvvzvvuAuxswuvwwq.7y6IvywyyAxwwzsAwAyyzFxxwvyvwrxtwrxwwquo.6X6MwAxwwyAAwyyxwvyuwuuuxuss.787ovupxuxuwwyuzxByxBvAsywxs",c6a1ff:"2642wwyyAxyzyzwBvyuyvABEzwBuFEAuAsKwzzxywAyxyyywAwzyzwzuxwyuyxwryuAwysAuCwwuCwxuAyxyAwyzxxCwwptvutwtwwwuyuywwsCwwvyvwsvtxvwuyszuzuDyxuwswuuwosuswusswwrurusxsvwyuysuwwiwuxwAuzuCuxuvuuuwuyrrvtAswvrrrutwsttxtytwpwvwvwrqsvwBwyqBwzByxzuztwxBuztwpwsCswvytw",ad00ff:"dc3cvwuyruwysysvuutv5xrvvysyssuwuyswvwtwvwuwpyvEtAvwvxuwtzuzwzBywyyyuAuwwyywuEywwBwxtGtAqywyxxzxyyAxwxywyyxwzyxwxxywDqDwxxywztEwyvyuywxuAxwvvwyrztBwzyFnxwxvwuAsyqGszsxquuAsuoysus.7K6JszwxxxwzxxwByxAByxyuvvysvpuuwvrs",ac00ff:"d74cwAxwxyywzuxwywvsvwuutxux.d34sBwwwCsyuuvmxwuvw",ffe37c:"9w3vpuqwvxwyrwvvrvtwuusuwsssswoytsxvtttwuuvwvywuuwwyswuyuysytttvuAtwusswvysAwCwztzvwwwtyvwwyuxrBtywwyxwAyxwIwyAyuywCuxwxyyyvxxvyyywzzxxuCxyvyuywwvBvxuyuywwuAxyxvxwxyxBAvzxxyzvAxwyEyxytywwxwwAuwxwxywwuwtwvwuwvztwtxuxoyvvtztxxyvztxuAsyvytxyzvxuAxzuuuyuwxzwytzvwvywxuywxxwwwtvuxwysxwxs",fd8a00:"530OwAxwyyywxvxxwswwvxttwuvw",fc8a00:"4p0MtAuwtAtytAsAuwrCuyuwwxwxuxwBwIwyyzuzwCxyxwxyvwwxxwDFzwyvyxywzAyyvxxwBBzwEyxxvxzywyzAAAAwwuvvxvwtCsyzxwwuzuzxDvwwvxvzCwwuywwuxwxwytyvxuvrvvvsuuwwvytuwtyvwuwwuswswuuwyvwvuvvtxuwxyvwuywwuwvwvuwwusqwuuwwyuusswsuwusuvutvwuupvvxpwoqwuvvxvwt",fd8b00:"4R0UqwtxswvzzwyyzwwuxvAw",ff7c0f:"1I5iwCxyzxvzzyyzwzvwvwwwwzyxyyxwxwCywxIwwxCwysuvyvzsvquwwuuwtsrwsyssuvwvuwtupwvu.bK76sutwuuuwtsvszuwtrvvurwutptuuqwszqvwyswuwwuowuxuvoEuwuuswuyuwuywAsBwFDCwyxxyByysywAuwxzyxxAwAywwzAxCvAtwwytzwzyCwwvDsFzAAyByvytAuBwAAxwAqwsvvwtsrFnwuCq",ffbd00:"dg1GsspyvvtwtzutsvsyqwsywyvuuwtyswowuzwxuxuCvyqzrwuysuwvwqrtvutvsssvnGuEpCpAowuyrwvwwyCFyzwzwxyAyywyzyAxAsDwxxywBsAwCywxyvyzCyAAyxwuzvxvyuAwGpwxzwzwAuHsDqEwAsyvyswqutwsAtyxwmztzw",d69219:"4B5MxDuxuwuyuwuAwAyCyywwCDzxzywAwwwywwxFpAvvwyuyxAyyBwxuCwAAwyzwzuDwzuAwAAxwBAxzAwzzwCAyyACwyvAzHvEpDswvolsvwvuwuuvwvvvwvxuwuwuswqyryvwqyuAvwryvwvuvwvvvtrrxvvuuuwuztvpsvuuuvuvuvususwsyuuqwuuuwsrqtswuAquuvuw",c1f386:"be4PxBzwwuyyyyCwzuxyywwuAwyyzwyAxwzwxuywwyuwwxCwyzyywxyzAxxxwyxwywzAxyxwxyxxvxwyBwxvxwxuwtyvyxwuyvwsytywwuzwxwAwywxvxrywwuyuwqxsxwwuuwwquwuspvttwuyvwvssxqnyqwwyuyuvoxvwvuwwvyuwtzvxvxipuvqtqwwxqwuzwyywvyxyvEuwtAvE.aR4CuwvutyvuuyuvsywzszqEwyyxuywzzzvByzxwzAywwuzvwvxuEwzyxuywAqywyuxwxuCwvuxwwsswwyuwuusuusuwwqxwwu",c0f387:"e35QvvwvuwwwtztxuytwvytvwyDwyyAwwtwwyuxuxw","0300e8":"ai1MvAtAwAEyxyvAyBvxvAyyAwxyxAzwzywAuywywwwMwMAwBzzxAwyuDxBtAwyzAyEvCAAACwyvCuAvyyxwxqukysywxtxvwuAowupspwsAluvAuxqvuvvtvwuutkvwwuuvwvstwtuwooowutsuqquwwvsutwuttv",deea05:"4429sCtyvByCwyAyuCwDAwyxAAyAuEAyyBwzrExzwyzxzwytyvEwxxAxzzAvyuyuzuwuzuxuBsCsyryvwqzuwuxuxqzswowuwsuqxuuvtxszuwttvwoAsAqwuuwuuvutrwnCsusrqttt",deeb04:"543IwAyEywwAACywwuyuywAywyzwzsxpBtwuoqwsuvmwsxwyuwuy","00ffda":"6k2xwzvApyrBvAuxuyuvotuutwtyvywzyyxzvxxxuywyAAwAzABwAAywAuwvGFyEyyxvxxyyyyuyvApAsuswwCyAywyyCACvyxyxwxAAwwyxxxxwwwAuxuAuxvyxywxsBswsyuvstssswuxrxvyswsvwwuvwwututqwuutwrwusuuvussvsusqxuvtwrst.8g5yuwsyvypxvxvzyxwxyzyyyyAwAqAsurwv",ffe100:"9S0QswuuquwusuuwuywyvxxyuxtCrzwzuwwAuwwywwwDoDwyyyszvwvxuwuzuxwCyywCywwyuwwBszrwtAsyuwwCyywAzwxvBvAuFxBvyuxxywwxBwzuKwxvDuwtywwuuswuyuyswsuwwrwvwuCswsyvwpyqwtuvwrzsvtwwusuwst",379412:"ao2CqvwvtvtwwxswvwtsuwuusxuyuBuBsxvEqEvAyyuyuxvyrCuBuwwCwwwAzyzywytAvDzzwyxwyyywAuAwAywyCvCtxwxwxwxyCwAsywAywmwvysyvwsuswvutqqwswuwvypyuzwxwFwxowksu","7fb7ec":"1S46gEtAwyxwuywyxwnEwyqAvAvwwMxwvyBEwCzxyyCvBABxyuxxDyxxxwwvCyCCywyuywxvxxyuwstuuwvuvuvuwvuvxuttuvusysAswuztzvwmAtwrsqwszrwsutvwturwvxrvuyuu","7ba54b":"dY7CqxuxuwsyouusqvqxtuvuuwvwowpwrAuAtwuBsyuzvwtzuxxyzxwxyxBBxyuxwzCzAvAyEwyywCECwAuzwBvyvwwAywBsCqFuvnyvxuxuwvBtwtxvwgzsxwEoxs",b5aa06:"c07KsxuwvxuwrwuyuwszsytwvxtwwwuyvwuzwzyxvDvxuwuHwHxwxxxzBAzDtAyABCwyBwDDywxvywwuwvyvxuvvyvwuxuxxwwytAswuxuwvyvvututowuytxrvmwosowuysAuwuwu",fd8c5a:"564CvAyAxEuAuAwEywwyxyxAwxuEAxxABxCsyxAICyywyuyuyxxxxwxyzvytywyyAwAuAvCsCvxsvuuuwtvvwstsuwuvsxuuuwuvpxvvuvrwrqwsxsvuwwstwruwrspvvuqxvu",e6ca39:"aq0OuAuwuFuAwzxzvzwAvxvwuxxzxvxyxyywyyzwxyywyywyywwyAyzyzwAywyyyywwuyyDDxEuzFEwyywzuAwwvyvAxyvzwBuxuxvCrwuuwwvsvowwutuvswuuwsqquoqswssxqvvusyvwuyuwsvuxvuvwsuuwvsruutwuwrruwszuvwx",ffbc73:"eW7quuswvwgwrqqvtrtpvvtwwxsxwAuxwxqAsxwxuzvwvzAywywyuzwzyAsCnGvIyyCwyuAwwyFwxvyvFyxvBvvsyuyuBwxwywwvwlwwwtyvwvyuAvBqBwwuAw","7febb2":"3I2YssqvsuututwpswsuysvupwuxwyxxwBrxwxszwAsyuwwyuwwwsyuysApwrsusuuuwvywyuArCwAwyyvyyxzzAywwyywywwwxvxxAyAACwwuAwwvAvAywxBwyzzwyyAxyuxrzuAuyuywyqytAtysyw",f3b385:"9A6KswwyovqxxytAwvsxrButvwuzwByAwzwxuwwzwzyxvxvywuuwuBwxwyyyxxvxyxwywxwGyywyywvAywwCvxuvuwwJAzwyAxysywxvxwwuyvytywEpyvyuwsutuwwzwwwuuuwwxwwstuBtvvyvwsutyuywwuywvuwmvuyvxxxywwytqtwpvvvsuuwuyuzyxuwvuvwuyx",fef9b4:"1W1MwBszwxCyxyBBwIyxyvEwyywyzyvBwxwyuAAwyzwwytywzyxwwvyyzwxuywwtyuytxvvoyqwsuvwvvwrqsuvuswutlvrurwwuuwtu.ci5qwyyyzyxzCxzyBzCvzuAwDsxuxvwvsuyowtuwutswwxuwwvuwwvtwwuvupwvxuwvyvwvBrAuz",f1d44b:"eI6AuCzzxyyywxwxwxCAyAsCvwwEBvzzvyzxzxxuzywyyxAvCzxzvxywwxAwAuwxyvxyzwwyywxvxxCwysAuwvuxwuwqtstwuuwuuwwuuuwqutuuwwvxvuuvwxvtsvtsuwwyusuwuuwtrwvxuuvxvuvvswtwtttxty","7febec":"2i4yuwsAwGtytxwzrBvBBAzEywxyzxyzwAuywxAAAyyvwyywCzwtzuDjwuuvwuyvutxvvvwuwvwlzsxtuvwvAryorwrCswqswuqw","9f162c":"462MrurAsyvywAuCrwvuuwuAsAwwtzsDuysyuytyvywyuyuCtywBxxwxCvyyywyvwtyvwtxrBtxwxyzwHwyuywAwwvxxywzyywwxywwvAwxuyuwuxvwuusvvwuzqyuwuvsrrytwrut",ffe19c:"800usyuxtwvutwvxvwvyvwvyrwvwswwywxwEyxwyuywuuwwyvyxCuyvxxxsywywxwxyywyyyCFAzAxyzzxAwxvxvwvxvwouvyoytxxAvxvwuywwswsywxwwuzuuuyvytyuvutwuuvwtsws",b49872:"eU1KwywztxtAuxuBuyuxwyvwxzqyuAtwwyxwwyCwwwCwyyyyzAyvvvAqywwvyxBtxxvwwyzwyywCywxvywxvAwwqyuwswwwsuwwqwwwutspuuvwtssuwvuvw.e426uwuAsyvxtwwxxywyvwwzxxvwwyvwwzzxzzvyyxvyxAwwyuCwAuwwuwwuAvwruuuwwsuvyuwuyvwuwwwtsvuu.eP2uvyzCxwAwwsywwvsvuu",b49972:"ev2KtwwAxyvGywwuyuxqywvutwvvxv","007aaf":"9a1ktwvusvwvuwutwvsuuwuyuCuytwtAuywxuzwysAtwvyowuwsDwxyywCyxzwyzzwxxzwzuAwGzzuywwtzuBwyvxwwqvstsxwwsxuvuEqzw",d23f32:"7O3zutqrotuwtwvxtvuqvwvutuwsmywywxszswwyqwwEuzwxuxxBzxyywxyAwACwyyywyyywCsBwywBuBuxuCwwvAvAs",e6a900:"6r5ArwuuuxvvwutwuwwytvvxuwuAswvwuwvzwztBvvuyuAvwsCzExwAAwyxwyAywwyAxyvwszuyrBrAwwwzwxyyvyyAwGswtuwuswsyuwuutuwuuwuvvvuvv",ffb4d2:"bm4xwtuuwouvqwuxsuusuwoBswstwwvyvxuwuvvwvxwvrwpBuzwyvwwABAwyyyAuwuAuywCwyyywCBwxwDxxwxzxxxxwwvAwAryxxxywwryuwuAtwu",f6e84b:"cO4MvAxAuwwDuxuxwBwzzxEyBAyEuxwyyyAvwwEwzwwvxvwtyvwsywwuwpyrtwvuwvtvxuuuwuuvstxuvssw",d9d5a3:"2s2zuxuxqvuuswvutwsysxwAzCsDvIyCywvyxxwxywxyBwFqxsCpynywAqwvttvs",ba008a:"8V2rxBExwxAvwvzwxvywyzxAByAAyDGxCAywztynzsyvypAuwuvttxuwqAryvurxvvuwwuqvwvuwwunxvxtwvuswqyvx",b4ffde:"2p3bsvtAuwuzuvwuuwtAuCwAuyvwwCtzxzyyvAszvywFvAAvxvwAywyuwqyuwvuwuzvvxuwwztywyuzwysAuEwytwtsuwuywwrvwvxvwwvCqxxyswuuwuuvwuuxuuu",fb8a00:"4r0MwyxwvwvABAxwxyywxyyyCvvttwwuwvvwvvssss.4J0WyAAwBAyBAAADyyxwxuxyyCzwwuvuxvuuwtqouuqqwtqruwuy",fa8a00:"571wvyxAxwwyxxwBxywyxwuyxzzBxwwuyxwBywwywwyvwrvwxuuwwsuwwutswtvuwuutwswu",fb8b00:"4U2bwxwxwxyxAvywwvyvuuuwwvuwuy","70695a":"dy1KywyuAyAtwusuqwvxwyvw","70695b":"dE1YvAyyzwyuws",726858:"dx2btuuwtttwuAzEvyoywywwwyvyvCuCtytwtAxyEyBsxvCvwuztwtzsxwBrxsxvwq","71695a":"dK2VuvtvnxuyuwvBzxxvAvzwyvCvwv",fe5e59:"4-5wvqvwpqrvnBtuuwvyrwvyvArAwyyxDEGwyxBwBuwxAwwvyw",f1d05e:"bL7avwuAsBwyqDwwzAxEwwsCuxxCBwxvzwyuytywwvAwwxAwwvywyuAwwuwnvvvuuuutuuwvuswvtv",f2df56:"6e5fvzBGvyBywxAwAxxywyxwwyDCBwztzpxwxmsuwuuttrpwwxuwtzrulwvv",b29873:"eW1ItyvAvzywyvvsyuywxyywBBwzxyDwwxwyyvxywyxywAxywyxyuAuBuvuwwADwxuwuzovmuwxuvuwuuuquuvspuvutuw",b29874:"dS2cxyxwwwAwwuBuxuxyxwwvxxzwwzxxwytAwyyxuzxyAwvtwrysyswwuursuwvuuwtAvwrA",b29974:"f22cswuyuvwyuwvxvxuBuyxyvAAxwxAxuxwwyxuytwwzDuwuyvCvyswuAtwvuwuvwqwvuu.ed2rtwwCsxwyuxqxwyExxvzvwuAuwtwwwtvv.ey2OuxwBuywyuxwvvwwzBvyvwuyq",b19875:"ew2gwyywCwwvyxAyAAywwutttvwutwvvtv",fd00ff:"9V2owrvvsxuyuwszswvvtwwvsvvvruvvpwwxswvvowvxuwwxmxytAvwvzwxvywwvywwxGwwvzwxvwxFwzuJwxvyywyywyywwwoywvuxwwuwvtvrysyiwuyswuuuwwytvuxjwryvwuwuyvwvwuzyByywyywxxzwwuExyvxwxuywwyExwvywxvxvxyBxyyywyyFyAvztywxu",f7d20f:"fq4dwtstuvsAuAvwtyuxtAtxvyswvyowwvuwwxyyAwwyAvzxzwDtBxxyzwzuBswtyvuu",f8d210:"eu4tuvwupxszvvswwBuyxxywxvCvAtywyuyw.f04EuvuxwvqwwxsywwuwuyqwruvxwzuytwvyxwzwyvAxAuyyywxvzvyuAwAszw",f6d110:"dY4Sywyvyxyuywwuwwuuqwwyux",f0ff7b:"4M4vuzvwvzsxwAwwwyzxvAxztxwyyxuxwxuwwyyyxxywxrEwyywAwBywwyBBxAzywyzyxvxswvvuxusmxwygwsuuxvwvvvtxwvuwwvtwqovxuu",fb00ff:"9W2jqqtwwrvwvyqwvwkwwytwvwwwwuqwuyswwyswvutwwwvwvwuwwyuwvyrwwBxxBuwwHuxwwwxwzwwyywwuDwxwwwAyyyAwxyxwywwyAuAxytxwxwxwzuywwyxw",b2ffdd:"2q3aqurAtwvyxAzwxuyuxwztyzyw",b3ffde:"2a3eqwwEvwwAsAwyxwvAvyuwwAxwxzwxwysyvAwAxwwyvwwyvxwzuyBxwvxwxxzwyvwquwuyuwxuvpytAswsuuwuytwrAsynzt",b3ffe0:"2t3osywytywyxyywwuCswuvw.2q3KuwwuvwvwuwvyvvuxtyvytwtAuwsywCxwAsywxuxwzwwuyvwvyvytEw",f3b487:"9i6MywxxxwxvDwxyywwtyvwvswvxswwvuvsx",f3b486:"9w78wyyywGyxwlywwtvwvv.917XvxyywyuxwByxzzywxvwvuvutwovv",b9eb81:"1g2UtBvywvvwvyxCxwxxvxwAvAxwvxwxvywyAwBxytzwCyyqwsrqvuywwsuwusswus",bef389:"bg4TwxAxyAzwxtByywvsmxuuwvuwvx",bff388:"aQ57wuuwvxnwwywxBvxxzxzu",d9a469:"aj1tvDAywBCzyywyDwHGywyyAwxuvvyvwtuvwusssusuwusuuwqtuwuruwwuuwuu","05ac27":"6U5quywFtyxxtzwAyzAyzBAwwxCwxryuxtuvwtuswqvvptus","058adc":"6L54sBvzByxAAAwyywwwyvwuywwzywwzAAzwwvtswvArwprutrqtrv",c5b121:"461ZyBuCyyCACBAxBsywzuwtutsxsvuwrsvsuwwututw",fff9b2:"cS5ewwwyyxwzxwvAwCywwsysvrvv",fddd40:"803amwsxuzyzwyqzwyvuvwwzCzACzuzuxuwmDswu",f4036f:"8M2ivwszvFuywzAAwzywzwBsyquqss",cad42b:"7l33vGzzxxyCCtAAzwBsAvwvwvuvxutwsyqwqqus",ffe19b:"7A0AuwwGwywCxwxuwyyvwtwtuuzvxsst",ffe19a:"8410uwwzuxswuyvAxywwxuFq",eed44e:"fu6TxzxxyywCyywxxwxuusxuvuuuwvuu",ffafec:"4m4XtxvyuyuwwAvywyzAywyAywytzxAsvvuwutwsuuyvvuux","80ebb5":"2x3gyzzxAzwyywxxDwxvzxxuvuswuxswutvvvwuuuvuv.2U3kwywyAuxyywxyAvwxywCCzvxtuwttvxvuvwuuswuutw",b1ab06:"bC8-wyxxBxyzzxzwywwtswwxvwpq","7eebf3":"2O4ytxvDsAwAywwuAq.2G5auwwBxxpIuAwzxwzsypAq","0708f5":"1t5IxCwyCwAyyyzwwttvssuwuvus","7cb8f1":"1S46swsApysAwyzvytEsyvAv.1A4muwmIqAwCywwsCrxvEo",f6d59f:"6R2UvwvztywByCyywAywytyvwusswryvwrvv",b8eb86:"1q31wAwxwyCBwzuywxywyuuostvr",b3eeef:"1x5UvzwBBAxzxBzvwtvvxpvwvs",b2eef1:"1v5SwyzwCBwzyyuywByvwrytuqos",b1eff2:"1u5YwywyuxwxByzAwyAwuqqsxs",dffd1e:"763cpstwwAsAxyFuyuxw",edd063:"bL7axzEFyBABywwusswuropq",aea910:"2o5zwzyAxwzwyrswwv"},Qu=[["cccee7",297,88,"3-0woEsEoDwBAABKwGsOwIBAEyCAOAKFwxCCyCAxVxDuEyzswqzqywuoysxhB7welwokvmsqimkupqwutsmwrDrzgwuy"],["babcd5",122,124,"2u0GewsBpArBrznDtwvEvwvIwMwMsAmDuAoDsynutAvNxwyzxFtRywyyAwAyCyGwHsNjyvClDtFwBvBryswoxowfxtywwqzvxozvxowvwcCtwswkqtuwsrtp"],["e3e2f2",545,157,"7G1WwCyzyDCIwMqKxHDxCAMvCAQzyzCyIxOuwkutuny9BrzqCmwsuwwsnmnqmwqwqumwtulwiAtApA"],["e3e2f2",382,117,"5V0VoArBoywUrRtTsLwAAFBzRxByxxGxzuAwxuMsvauowgvkwizqxrytwsspqtssqwpu"],["e3e2f2",200,97,"3F0WqvtxwuowqmoqqwkKmzwKqBwSlWwPvJAwzswvyvCqzwCtKxIwBsDpDtIoxuxizoxfvptswu"],["abaee3",408,213,"6v2AjykCmwqMuMwKBHwAHPyDKxIrMxypztxsAsyqDpxtwkooqnlmvsml"],["babcd5",322,183,"5Y2GnuhwwuswutuvwtuwutqwuuvunyuymwwuowwyoumEeDuPywwAzyxEyxwAEwxtFwyyDwxyKuIxxzQvxvDtIvxwwlCfyu"],["abaee3",447,135,"6u1gwAsEwQxSyEwMxywACwMAAwCtGvDAExPlGuumvusktqwtquuulxruguopuvrsvssuupqqsr"],["abaee3",109,223,"2k2EiwrysAvCbMjApwmsrwvzuNHBCDxCzyvGtzwFyyyCTxBzyAwByxAwAtwqynw7DdD4Bk"],["abaee3",230,151,"4G2nqopphqmuksqsrwrAsywxuwszuwrynFqxevkBmFqzwEMB_xJsMwAvPxPxOpEp"],["cccee7",232,196,"4d2GvukxmukwoyiwizwyuxwyuwwzsCtGvxwSGwAvKwGyOGBwzuKqJjtfqoyt"],["cccee7",486,224,"8E3aeuwuswqtgxssowuumwwyswsAuDqzqxmzwIqDsFnIvCzywxDxxyBwCuNuNuwoxuxtCnSvCxFkxvyrzuCvDp"],["abaee3",326,362,"5U5mpuuuasmwmyewoypCpyvywAyBwHnHvGAzCwzuFuKqIwCAOzDwFuxsx9AoCr"],["babcd5",316,414,"5I64iymuuuqwqtiviCkzuxwByzwEuzvDtxvRBCywAAAyCwyuAwwuCuysDwwuzwKuCtwsuswtCrIjAk"],["abaee3",151,319,"1Q4CwFyBwzsHwFAzCwAzwJxyDuMxCrCwHrGvysDtAtwssmkisussjwmsmpqvjwwy"],["abaee3",213,256,"2U3suzuNsIsAwAIGEGACyCMxLAxxCwAmwrAoAfwjtjrskquwuuqugw"],["e3e2f2",389,295,"6V43ptdvlBmuqymKuDsDsCvypEqyuBuxuGqCwCWBxyExzqxuzuxuBuCqwquuwqvwzpytAwyyBwBuEhAtwvAuGlywws"],["e3e2f2",164,206,"2m2CuyvFqLvEqOwCEEIEKMAwBqzjyjysxvxdBfCpwr6wfrww"],["babcd5",57,250,"0A3mtEwCyBwHtIyUxAzAEyCwxuzwCwwtzvxtCtywAqDswotuwpzqxntuvqqqko"],["e3e2f2",90,297,"0Q4xwKCxDAxCAEAxAzCwDszwCADwzuAwAmwnutwpAryswrqtwrutst8vqAuzkFuy"],["cccee7",279,293,"3I4EwACAxBCwzvKwKCGyIuXnwrqqvsrswvvvrprwsAnwgpnqaxuBsEwC"],["babcd5",156,268,"243wsIwAxxvRuEwCuywBJxDzHDDzIvCBAwAqEvyuwsropqurorssusqsuswtswqqprrrur"],["babcd5",275,249,"3S3AvCzGwMuAwBFvxyEwwuAwwyAwyywyDxxxzywyzwwxJxDswmm7vsuwttwqswvqsvwrtvwtuuwuswtBsxwytz"],["e3e2f2",325,222,"4l3fxEABwyCCAFAAADCwxvBvEoEtOwOtIxwqvvtovilwszmyjvtvawntiwuy"],["e3e2f2",118,376,"2l5wtujxtxuCsyjwqsdyuCqAwAAzwzzwyyxOyyEwyuKyCuEwyuGuyuwtDpxsAuwouuwo"],["babcd5",461,182,"7Q2slyryuyrytAsxovsskxqz8swBHIyBFEEICAJuxuFuwqzuywxuxwwuyuGwxkBk"],["e3e2f2",220,316,"2U4HwCBBBCAEwCyyCwAyFwDywyAyyyCwKpwnrkvvwsqpuwutaqcwsx"],["abaee3",331,260,"5M3EixwxpxcwnAqCozuyxEBGwDMRCCAwxuxuyhyvygCpEqAoEn"],["cccee7",362,272,"5W3GowoDrFlHwxsAuKuAuKuywAOyCvEpAozuChyvwuxwzqBtwrurqnto"],["babcd5",256,367,"3R5gvzsxuyqwwGwAsxwBuywBAAwxEExAFIBzxzBwBuyoCqwuyuCoCowmsotuvuoqos"],["abaee3",63,338,"0Q4LpHvyuywCyzxPBEzxxyyxCECyyADwzsAtytvotuuvurwryvwswnlrtowqtupt"],["e3e2f2",51,191,"102uqwuCqAuBqxuAiEwCyxABxAxwyIYwykxvwqvvxavn"],["babcd5",103,343,"1h56vIuzwCCDyAOuAzAxKwAvwpuuwktsowsnrvuyrwrtlxvy"],["babcd5",325,320,"5x4O7uqyvyowvyoxwxmywwwBEDCzyDOwwvJvypBrwszu"],["e3e2f2",327,454,"5q6P2CpBnAvzwABDxBBxyuMxNxxnytwc"],["babcd5",171,357,"2X5khyoAoxpBwAzAzMBwAuEsCwyyAvynyrBtwotv"],["e3e2f2",272,414,"4j64rwtAtDszvWBDyDAwBszuxmApxpyqwrup"],["abaee3",283,460,"4a6YwGyyyFyywHEuJyHpwrtopqqsswvrrrswsA"],["cccee7",212,345,"2W5gwBAxwzyxxyLwzAzxxzzyABCxAmwksswucwwspvrw"],["fcfcfe",211,254,"3g3KwyuwrBuBwBvxwCyACzIwAnyrwpusrstu"],["fcfcfe",502,243,"883G8vuxuDtzvAwEyxAwErCuytwtCuAu"],["fcfcfe",256,363,"3O5IwAyyCyEwEtytwssorvpwqDwy"],["fcfcfe",80,386,"195QwNzFyyFuxrvjvtsvss"]],rp="9c1SnrfwttkwuujxkAsBqAkumyrskxdtikoouqsspnxttrlnkuuukwozqCgBsuqmvltsilitmlmwqCsygxqzoEqGoEjwtvokssowkKmzmrqnkupyqCrysCeHuLwOvOrBoBuAmEkwtAvGjKvzqzoCqzsAwBEEwyyBwDuEwCyFwJuCxVxzAACzCxxzvFoKwEyAwCvCzFKKCzzAzywKkwwAIwACAzCuzxNvCxEuExCtCwyuxsHjAxyzywAACwCsAwwtywygyuBszqEuAyMMzCGGFKEEAyyAuEwHCDxCvIBCxCyAuAyAIwCxKqztzwAuGyFvByDwxnytxbtstnQbxoyuw6ymFkwsHkAuAswsEqysCwxvwttwKaMgJoPwMtCxGrCryuywwtyxAsEnytGiCwEoMyxwNvwvxktsvqx8CqyrCnxqro";var Xo={kvs:[0,0,508,508],dnr:[512,0,508,355],nzd:[1024,0,508,355],kmn:[1536,0,508,355],mtv:[0,512,508,355],nrv:[512,512,508,355],anr:[1024,512,508,355],dkt:[1536,512,508,355],kal:[0,871,508,355],akm:[512,871,508,355],mrn:[1024,871,508,355],krl:[1536,871,508,354],vin:[0,1230,508,339],nkm:[512,1230,508,339],mns:[1024,1230,508,338],lmr:[1536,1230,508,334],kdr:[0,1573,508,322],inf:[512,1573,454,314],art:[970,1573,508,305],esm:[1482,1573,508,305],afn:[0,1899,456,302],lrs:[460,1899,508,277],kad:[972,1899,508,277],mev:[1484,1899,508,254]};var op="/dom/flags-XGGE3GBB.webp";var ap="/dom/zahvat-XLFJDKCQ.webp";function nv(n,t){let e=n.fillText,i=0,r=t;return n.fillText=function(s,o,a){let l=n.getTransform(),c=l.a||1,u=l.a*o+l.e-i,f=n.textAlign,d=(f==="center"?2*Math.min(u,r-u):f==="right"||f==="end"?u:r-u)-16,p=n.measureText(s).width*c;if(p<=d||d<20)return e.call(n,s,o,a);let x=n.font;n.font=x.replace(/([\d.]+)px/,(g,m)=>(m*d/p*.985).toFixed(2)+"px"),e.call(n,s,o,a),n.font=x,globalThis.DOM_TIGHT?.push([String(s),+(d/p).toFixed(2)])},(s,o)=>{i=s,r=o}}var nh=[],ai=class{constructor(t,e,i,r={}){Object.assign(this,{zone:t,W:e,H:i,x:0,y:0,row:0,jobs:[],map:null}),this.mat=new an({toneMapped:!1,color:"#77746c",...r}),nh.push(this)}put(t,e,i){this.x+t>this.W&&(this.x=0,this.y+=this.row,this.row=0);let r=this.x,s=this.y;this.x+=t,this.row=Math.max(this.row,e),s+e>this.H&&console.error("лист полон",this.zone,s+e,this.H),this.jobs.push([r,s,t,e,i]);let o=.6;return[(r+o)/this.W,1-(s+e-o)/this.H,(r+t-o)/this.W,1-(s+o)/this.H]}paint(t){let e=t.getContext("2d"),i=e._cell||(e._cell=nv(e,this.W));this.wait=!1,Il=this;for(let[r,s,o,a,l]of this.jobs)i(r,o),e.save(),e.beginPath(),e.rect(r,s,o,a),e.clip(),e.translate(r,s),l(e,o,a),e.restore();Il=null}wake(){if(this.map)return;let t=document.createElement("canvas");t.width=this.W,t.height=this.H,this.paint(t);let e=this.map=new Xn(t);e.colorSpace=rn,e.anisotropy=8,this.mat.map=e,this.mat.color.set("#ffffff"),this.mat.needsUpdate=!0}sleep(){this.map&&(this.map.dispose(),this.map.image.width=1,this.map=this.mat.map=null,this.mat.color.set("#77746c"),this.mat.needsUpdate=!0)}},iv={mhall:n=>(n>-4?"mm ":"")+(n<4?"mr":""),tun:n=>(Math.abs(n)>8?"mu ":"")+(Math.abs(n+7.5)>7?"sit":""),sit:()=>"mu",club:n=>"mu "+(n>5?"sit":""),mmod:n=>"mr "+(n<-13?"mu":""),mtv:n=>"mu mr "+(n<-27?"mm":""),mroad:n=>"mm "+(n>13?"mu":"")};function cp(n,t,e){let i=(iv[t]?.(e)||"").split(" ");for(let r of nh)n.includes(r.zone)?i.includes(r.zone)||r.wake():r.sleep()}var sv="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",up={};[...sv].forEach((n,t)=>{up[n]=t});function no(n){let t=s=>up[n[s]],e=t(0)*64+t(1),i=t(2)*64+t(3),r=[[e,i]];for(let s=4;s<n.length;s+=2)e+=t(s)-32,i+=t(s+1)-32,r.push([e,i]);return r}var hp=(n,t)=>{n.beginPath(),t.forEach(([e,i],r)=>r?n.lineTo(e,i):n.moveTo(e,i)),n.closePath()},rv=[["Данорисия",542,236,17],["Винезия",705,233,17],["Кирландия",706,172,11,"#fff"],["Назиландия",791,238,14,"#fff"],["Кимония",292,98,16],["Ламария",200,250,16],["Мейва",748,304,13],["Мотивистан",293,172,12],["Челсвик",638,206,12,"#fff"],["Нарвия",246,205,9,"#fff"],["Артостан",113,296,12],["Квасленд",412,222,11],["Берланда",466,226,9,"#fff"],["Кадима",418,405,12,"#fff"],["Лерсика",84,190,9],["Южная Лерсика",84,224,7],["Дакарт",277,335,7,0,1],["Андрос",373,81,8],["Кербия",600,144,8],["Трелия",606,164,7,"#fff"],["Кудрия",670,118,8,0,1],["Акментора",700,459,13],["Менесия",152,322,9]];function lp(n,t,e,i=!0){let r=t/1080;n.save(),n.fillStyle="#8ec3d6",n.fillRect(0,0,t,e),n.scale(r,e/602),n.strokeStyle="rgba(255,255,255,.28)",n.lineWidth=.7;for(let s=1;s<12;s++)n.beginPath(),n.moveTo(s*90,0),n.lineTo(s*90,602),n.stroke();for(let s=1;s<7;s++)n.beginPath(),n.moveTo(0,s*86),n.lineTo(1080,s*86),n.stroke();n.lineJoin="round";for(let s of[0,1])for(let o in zl)for(let a of zl[o].split("."))hp(n,no(a)),s?(n.fillStyle="#"+(o==="ffffff"?"f1ece0":o),n.fill(),n.fillStyle="rgba(255,250,235,.24)",n.fill(),n.strokeStyle="#3a332a",n.lineWidth=1,n.stroke()):(n.strokeStyle="rgba(30,70,90,.35)",n.lineWidth=7,n.stroke());if(i)for(let[s,o,a,l,c,u]of rv)n.font=`700 ${l}px Georgia, serif`,n.textAlign="center",n.textBaseline="middle",n.lineWidth=l*.28,n.strokeStyle=c?"rgba(20,16,30,.75)":"rgba(255,250,235,.85)",n.strokeText(s,o,a-(u?9:0)),n.fillStyle=c||"#221c14",n.fillText(s,o,a-(u?9:0));n.restore()}var Il=null,fp={fn:()=>{}},th={},dp=n=>{fp.fn=n};function pp(n){let t=th[n]||(th[n]={img:null,ask:!1});if(t.img)return t.img;if(Il&&(Il.wait=!0),!t.ask){t.ask=!0;let e=new Image;e.onload=()=>{t.img=e;for(let i of nh)i.map&&i.wait&&(i.paint(i.map.image),i.map.needsUpdate=!0);fp.fn()},e.onerror=()=>{t.ask=!1},e.src=n}return null}var Pl=n=>Xo[n][2]/Xo[n][3],eh=n=>(t,e,i)=>{let r=pp(op);if(!r){t.fillStyle="#b9b5aa",t.fillRect(0,0,e,i);return}let[s,o,a,l]=Xo[n];t.imageSmoothingQuality="high",t.drawImage(r,s,o,a,l,0,0,e,i)},ov=(n,t,e,i,r,s,o=.4,a=-Math.PI/2)=>{n.fillStyle=s,n.beginPath();for(let l=0;l<r*2;l++){let c=a+l*Math.PI/r,u=l%2?i*o:i;n.lineTo(t+Math.cos(c)*u,e+Math.sin(c)*u)}n.closePath(),n.fill()},av=[["dnr","Данорисия","Столица Карновск · 1,42 млрд человек",`46 субъектов и парламент
на 5000 мест. Главная река Дамур`],["vin","Винезия","Столица Лумоис · около 400 млн",`Флаг в Лумоисе висит
на флагштоке высотой 510 метров`],["krl","Кирландия","Столица Обураней · 8,8 млн км²",`Парламент на 500 мест.
Граница с Кудрией идёт по озеру`],["nzd","Назиландия","Столица Хмиенск · около 450 млн",`Первой высадилась на Спарту,
спутник Афины: 5 ноября 2025`],["kmn","Кимония","Столица Конт · около 600 млн",`До октября 2025 Конт
назывался Бухлово`],["lmr","Ламария","Столица Бургас · 26,9 млн км²",`Самая большая страна Афины,
есть горнолыжный курорт`],["mev","Мейва","Столица Тертунья · 22,8 млн км²",`Вторая по площади,
30 официальных городов`],["mtv","Мотивистан","Столица Моград · 39 млн человек","В стране 9 городов"],["nrv","Нарвия","Столица Сальвена",`Банкноты образца 2025 года:
от 1 до 500`],["art","Артостан","Столица Виденья",`Стоит на экваторе. Добывает платину
и свинец. Флагу с августа 2025`],["anr","Андрос","Столица Андросрим","Республика в орбите Кимонии"],["inf","Инарф","Столица Лонэр",`Королевство. До апреля 2023
назывался Завоностан`],["dkt","Дакарт","Столица Дэ-Портэ",`До марта 2025 года
назывался Даксония`],["lrs","Лерсика","Парламент на 113 мест",`Островное государство.
Город Порт-Морисбор`],["nkm","Навакимония","Название с 15 августа 2025",`До этого страна
называлась Новокимонска`],["kdr","Кудрия","Автомобильный код KD",`С октября 2026 года
в Виндорском союзе`],["kvs","Квасленд","Просился в Виндорский союз",`Не взяли
по географическим причинам`],["esm","Эсмения","Автомобильный код EM",`Славянская страна,
с 2024 года Эсменская КР`],["mns","Менесия","Сосед Артостана",`В моде у неё своё древо:
133 фокуса`],["kad","Кадима","Страна с 13 октября 2026",`До референдума была
колонией Винезии, МВКР`],["kal","Каламбия","Республика в орбите Кимонии",`Есть Академия
планетарных исследований`]],lv=(n,t,e,i,r,s)=>{let o="",a=0;for(let l of t.split(" ")){let c=o?o+" "+l:l;n.measureText(c).width>r&&o?(n.fillText(o,e,i+a++*s),o=l):o=c}return n.fillText(o,e,i+a*s),a+1},Ui=(n,t,e)=>(i,r,s)=>{let o=i.createLinearGradient(0,0,r,s);e?i.fillStyle="#1c2733":(o.addColorStop(0,"#f6f0df"),o.addColorStop(1,"#e6dcc2"),i.fillStyle=o),i.fillRect(0,0,r,s),i.strokeStyle=e?"#8fe3ff":"#b08a3c",i.lineWidth=5,i.strokeRect(9,9,r-18,s-18),i.textAlign="center",i.textBaseline="middle",i.fillStyle=e?"#e8f8ff":"#2c2114";let a=s*.24,l=t?t.split(`
`):[];do i.font=`700 ${a}px Georgia, serif`,a--;while(i.measureText(n).width>r-50);i.fillText(n,r/2,l.length?s*(l.length>2?.235:l.length>1?.27:.34):s/2);let c=s*(l.length>2?.13:.155);i.font=`400 ${c}px Georgia, serif`;for(let u of l)for(;i.measureText(u).width>r-44;)i.font=`400 ${--c}px Georgia, serif`;l.forEach((u,f)=>i.fillText(u,r/2,s*(l.length>2?.47:l.length>1?.55:.68)+f*c*1.32))},Ll=[];function mp(n){let{M:t,zone:e,FB:i,HB:r,sit:s,tun:o,mhall:a,mmod:l,mroad:c,mtv:u,hall:f,F:d,H:p}=n,x=Math.cos,g=Math.sin,m=(...J)=>n.B.add(...J),y=us(1313),A=(J,G,D,k,ot,U,H,st,mt=.06,L=0)=>{let rt=new ln(H,st,L?14:1,1),tt=rt.attributes.position,yt=rt.attributes.uv;for(let ht=0;ht<yt.count;ht++)yt.setXY(ht,G[0]+(G[2]-G[0])*yt.getX(ht),G[1]+(G[3]-G[1])*yt.getY(ht)),L&&tt.setZ(ht,Math.sin(tt.getX(ht)/H*11)*L);if(m(J.mat,rt,D+g(U)*mt,k,ot+x(U)*mt,U),mt<.03&&mt>.005){let ht=new Ne(H+.02,st+.02,.01);m(t.wood,ht,D+g(U)*(mt-.0065),k,ot+x(U)*(mt-.0065),U)}},v=(J,G,D,k,ot=0,U=3.3)=>{let H=J.uOf(G,D);J.block.push({u0:H-k/2,u1:H+k/2,v0:ot,v1:U})},C=(J,G,D,k,ot,U,H,st,mt=0)=>{let L=new Ne(U,H,st);m(J,L,G+g(ot)*mt,D,k+x(ot)*mt,ot)},z=(J,G,D,k,ot,U,H,st,mt,L=t.gold)=>{C(L,k,ot,U,H,st+.12,mt+.12,.05,.035),A(J,G,k,ot,U,H,st,mt,.066),D&&v(D,k,U,st+.3,ot-i-mt/2-.15,ot-i+mt/2+.15)},E=i;e("dn",i,r,-1);let N=new ai("sit",2048,1142),Q=new ai("sit",2048,1680),nt=new ai("sit",2048,2290);{let J=N.put(2048,1142,(st,mt,L)=>lp(st,mt,L)),G=-7.5,D=-8.5,k=10.6,ot=k*602/1080;n.lamp(G,D,.8),n.B.slab(t.wood,G,E,D,k+.5,.02,ot+.5),n.B.slab(t.gold,G,E,D,k+.16,.024,ot+.16);{let st=new ln(k,ot);st.rotateX(-Math.PI/2),st.rotateY(Math.PI),m(N.mat,st,G,E+.03,D)}z(N,J,s.s,G,E+2.14,-3,Math.PI,3.9,3.9*602/1080);let U=[[-14.05,-14.5,0],[-12.25,-14.5,0],[-10.45,-14.5,0],[-4.5,-14.5,0],[-2.7,-14.5,0],[-.95,-14.5,0],[-.25,-12.75,-Math.PI/2],[-.25,-11.05,-Math.PI/2],[-.25,-6.9,-Math.PI/2],[-.25,-5.1,-Math.PI/2],[-1.35,-3,Math.PI],[-3.1,-3,Math.PI],[-12.08,-3,Math.PI],[-13.8,-3,Math.PI],[-15.25,-4.6,Math.PI/2],[-15.25,-6.35,Math.PI/2],[-15.25,-8.1,Math.PI/2],[-15.25,-9.85,Math.PI/2],[-15.25,-11.6,Math.PI/2],[-15.25,-13.35,Math.PI/2],[-10.36,-3,Math.PI]],H=st=>st===0?s.n:st===Math.PI?s.s:st>0?s.w:s.e;av.forEach(([st,mt,L,rt],tt)=>{let[yt,ht,Bt]=U[tt],[,,It,Tt]=Xo[st],Dt=nt.put(It,Tt,eh(st)),R=Math.min(1.36,.98*Pl(st)),M=R/Pl(st),it=Q.put(480,238,Ui(mt,L+`
`+rt));A(nt,Dt,yt,E+3.08-M/2,ht,Bt,R,M,.1,.014),((Ct,zt,le,se,Ft)=>{let Vt=new Pe(se,se,Ft,8);Vt.rotateZ(Math.PI/2),m(Ct,Vt,yt+g(Bt)*.1+x(Bt)*zt,E+le,ht+x(Bt)*.1-g(Bt)*zt,Bt)})(t.gold,0,3.095,.022,R+.2),C(t.wood,yt,E+1.62,ht,Bt,1.42,.74,.04,.06),A(Q,it,yt,E+1.62,ht,Bt,1.36,.675,.084),v(H(Bt),yt,ht,1.7)});{let st=nt.put(456,302,eh("afn")),mt=Q.put(480,238,Ui("Планета Афина",`В полтора раза больше Земли.
Спутник: Спарта`,!0));A(nt,st,-5.05,E+2.35,-3,Math.PI,1.06,1.06/Pl("afn"),.1,.02),A(Q,mt,-5.05,E+1.5,-3,Math.PI,1.02,.51,.07),v(s.s,-5.05,-3,1.2)}}let S=n.sign;S("Музей Автора",2.55,E+2.15,-18,0,2.4,.6,"#5b1f24","#f0d58a",void 0,o.n),S(`Вход свободный.
Выход тоже`,-2.3,E+2.15,-18,0,1.9,.6,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",o.n);let P=(J,G,D,k,ot,U)=>{C(t.gold,J,k+1.22,G,D,1.62,2.44,.1,.05),C(t.stone,J,k+1.14,G,D,1.36,2.28,.1,.062);for(let st of[-1,1]){let mt=new Ne(.6,2.16,.03);mt.translate(st*.315,0,0),m(t.roof,mt,J+g(D)*.115,k+1.1,G+x(D)*.115,D)}{let st=new Ne(.12,.2,.03);st.translate(1,0,0),m(t.gold,st,J+g(D)*.06,k+1.25,G+x(D)*.06,D);let mt=new bn(.035,10,8);mt.translate(1,0,0),m(t.fire,mt,J+g(D)*.08,k+1.27,G+x(D)*.08,D)}S(U,J+g(D)*.04,k+2.68,G+x(D)*.04,D,1.5,.36,"#23211f","#f0d58a","700 {s}px system-ui, sans-serif");let H=ot.uOf(J,G);ot.block.push({u0:H-1.2,u1:H+1.2,v0:0,v1:2.95})};e("low",d,p,0),P(4.75,6.55,-Math.PI/2,d,f.e,"Лифт в музей");let gt=["Холл: первые портреты и лифт","Галерея и библиотека: портреты","Большой зал: скромный памятник","Зал книги: собрание цитат","Штаб: мир Афины, карта и флаги","Музей: сайт, мод, дороги, мистер Т"],Mt=(J,G,D)=>{J.fillStyle="#f7f1e0",J.fillRect(0,0,G,D),J.strokeStyle="#7c2a28",J.lineWidth=6,J.strokeRect(12,12,G-24,D-24),J.fillStyle="#7c2a28",J.font="700 46px Georgia, serif",J.textAlign="center",J.textBaseline="middle",J.fillText("Музей Автора: маршрут",G/2,58),gt.forEach((k,ot)=>{let U=122+ot*53;J.fillStyle="#7c2a28",J.beginPath(),J.arc(56,U,21,0,7),J.fill(),J.fillStyle="#fff",J.font="700 26px system-ui, sans-serif",J.textAlign="center",J.fillText(ot+1,56,U+2),J.fillStyle="#2c2114",J.textAlign="left";let H=30;do J.font=`400 ${H--}px Georgia, serif`;while(J.measureText(k).width>G-125);J.fillText(k,92,U+1)}),J.textAlign="center",J.font="italic 400 24px Georgia, serif",J.fillStyle="#6b5a40",J.fillText("Экскурсовода нет. Утка есть, но молчит",G/2,D-38)},K=new ai("low",720,496),bt=K.put(720,496,Mt);{C(t.gold,-4.75,d+1.95,6.5,Math.PI/2,2.12,1.5,.05,.035),A(K,bt,-4.75,d+1.95,6.5,Math.PI/2,2,1.38,.066);let J=f.w.uOf(-4.75,6.5);f.w.block.push({u0:J-1.15,u1:J+1.15,v0:1.1,v1:2.8})}e("mu",i,r,-1);let ut=new ai("mu",2048,1980),At=-24.75;n.lamp(-4.5,At,.75),n.lamp(4.5,At,.75),n.B.slab(t.redEdge,0,E,-21.6,2.3,.012,6.2),n.B.slab(t.red,0,E,-21.6,2.1,.02,6.2),P(-6,-18.5,Math.PI,E,a.s,"Лифт в холл");{let J=ut.put(2048,230,(k,ot,U)=>{k.fillStyle="#5b1f24",k.fillRect(0,0,ot,U),k.strokeStyle="#d9b869",k.lineWidth=8,k.strokeRect(16,16,ot-32,U-32),k.fillStyle="#f0d58a",k.textAlign="center",k.textBaseline="middle",k.font="700 118px Georgia, serif",k.fillText("Музей Автора",ot/2,98),k.font="italic 400 46px Georgia, serif",k.fillText("Автор жив и что-то делает прямо сейчас",ot/2,184)});z(ut,J,a.n,0,E+2.72,-31,0,7,.786);let G=[["11 ноября 2026","Создан репозиторий сайта. Сайта ещё нет, планы уже есть"],["Ноябрь","Вики о мире Афины, генератор парламента, форум и чаты"],["Декабрь","Редактор анимации фронта, редактор схем, громкость Meet до 300 %"],["29 декабря","Открыт Белый дом. Девять портретов и один стол"],["30 декабря","Два корпуса, подвал, чат, книга цитат. Дом больше не похож на небольшой"],["Дальше","Место для следующего раза оставлено нарочно"]],D=ut.put(2048,330,(k,ot,U)=>{k.fillStyle="#f4ecd8",k.fillRect(0,0,ot,U),k.fillStyle="#7c2a28",k.fillRect(0,96,ot,9),k.textAlign="center",k.textBaseline="middle",G.forEach(([H,st],mt)=>{let L=ot*(mt+.5)/G.length;k.fillStyle=mt===5?"#f4ecd8":"#7c2a28",k.beginPath(),k.arc(L,100,19,0,7),k.fill(),k.strokeStyle="#7c2a28",k.lineWidth=6,k.stroke(),k.fillStyle="#7c2a28",k.font="700 37px Georgia, serif",k.fillText(H,L,46),k.fillStyle="#2c2114",k.font="400 28px Georgia, serif",lv(k,st,L,152,ot/G.length-26,36)})});z(ut,D,a.n,0,E+1.5,-31,0,8.6,1.386,t.wood)}{let J=ut.put(720,496,Mt);z(ut,J,a.s,3.3,E+1.85,-18.5,Math.PI,2.1,1.447)}let Et=(J,G,D,k,ot,U,H,st,mt=t.trim,L)=>{n.shadow(G,D,k+.8,k+.8),n.B.slab(mt,G,E,D,k,ot,k),n.B.slab(t.gold,G,E+ot,D,k+.06,.03,k+.06),n.solid(G,D,k+.06,k+.06,ot+.03);let rt=J.put(480,238,Ui(H,st)),tt=Math.min(.82,k-.08),yt=tt*.496;return A(J,rt,G+g(U)*k/2,E+ot-yt/2-.06,D+x(U)*k/2,U,tt,yt,.012),E+ot+.03},St=(J,G,D,k,ot,U)=>{m(t.glass,new Ne(k,ot,U),J,G+ot/2,D);for(let H of[-1,1])for(let st of[-1,1])n.B.slab(t.gold,J+H*k/2,G,D+st*U/2,.02,ot,.02)};{let D=E+.83;n.shadow(0,-26.4,4.4,2.6),n.B.slab(t.wood,0,E,-26.4,3.5,.8,1.5),n.B.slab(t.gold,0,E+.8,-26.4,3.56,.03,1.56),n.solid(0,-26.4,3.56,1.56,.83),n.B.slab(t.leaf2,0,D,-26.4,3.4,.02,1.4);let k=.027,ot=(H,st,mt,L,rt,tt,yt)=>n.B.slab(H,0+st*k,D+.02+tt*k,-26.4+(mt+3)*k,L*k,yt*k,rt*k);ot(t.trim,0,0,31,17,0,10.2),ot(t.stone,0,0,32,18,10.2,.7),ot(t.trim,0,-4,12,16,0,10.2);for(let H of[-1,1]){ot(t.trim,H*23,0,15,17,0,5.6),ot(t.stone,H*23,0,15.6,17.6,5.6,.4),ot(t.trim,H*43.4,-5,25.6,26.5,0,10),ot(t.stone,H*43.4,-5,26.2,27,10,.6);for(let st=0;st<5;st++)for(let mt of[1,5.6])ot(t.fake,H*(34+st*4.6),8.4,1.7,.3,mt,3);for(let st=0;st<3;st++)ot(t.fake,H*(19+st*4),8.6,1.5,.3,1.2,3.2);for(let st of[1,5.8])for(let mt of[3.4,8,12.3])ot(t.fake,H*mt,8.6,1.4,.3,st,3)}ot(t.trim,0,10.6,12,4.4,0,.9);for(let H=0;H<6;H++)m(t.trim,new Pe(.013,.015,8.2*k,8),0+(H-2.5)*2.2*k,D+.02+5*k,-26.4+15.4*k);ot(t.trim,0,10.6,12.6,4.8,9.1,1);{let H=new Pe(6.4*k,6.4*k,4.6*k,3);H.rotateX(Math.PI/2),H.rotateZ(0),H.scale(1,.5,1),m(t.trim,H,0,D+.02+11.6*k,-26.4+13.6*k)}ot(t.red,0,14,2,14,0,.15),n.B.cyl(t.water,0,D+.02,-26.4+.6,.11,.11,.012,18),St(0,D,-26.4,3.4,.55,1.4);let U=ut.put(480,238,Ui("Дом в доме",`Внутри, по слухам,
стоит ещё один такой же`));A(ut,U,0,E+.5,-26.4+.75,0,.9,.446,.012)}{let J=[-6.6,-22.4];n.rugAt(J[0],J[1],2.2,2.2),n.armchair(J[0],J[1],Math.PI/2+Math.PI,t.leather);{let G=ut.put(480,238,Ui("То самое кресло",`Копия. На настоящем
сейчас придумывают дальше`));n.B.cyl(t.gold,J[0]+1.35,E,J[1]+.95,.16,.02,1,10);let D=new Ne(.72,.37,.03);D.rotateX(-.5),m(t.wood,D,J[0]+1.35,E+1.05,J[1]+.95,Math.PI/2);let k=new ln(.68,.337),ot=k.attributes.uv;for(let U=0;U<4;U++)ot.setXY(U,G[0]+(G[2]-G[0])*ot.getX(U),G[1]+(G[3]-G[1])*ot.getY(U));k.translate(0,0,.02),k.rotateX(-.5),m(ut.mat,k,J[0]+1.35,E+1.05,J[1]+.95,Math.PI/2),n.circles.push([J[0]+1.35,J[1]+.95,.16],1.05)}{let[G,D]=[6.6,-22.2],k=Et(ut,G,D,.9,.95,-Math.PI/2,"Кнопка «Готово»",`За всю историю сайта
не нажата ни разу`);n.B.cyl(t.dark,G,k,D,.24,.22,.06,20),n.B.cyl(t.carRed,G,k+.06,D,.17,.16,.08,20),St(G,k,D,.7,.42,.7)}{let[G,D]=[6.6,-27.6],k=Et(ut,G,D,.9,.95,-Math.PI/2,"Следующая идея",`Витрина не пустая,
просто идея ещё сырая`);St(G,k,D,.7,.7,.7),n.B.ball(t.water,G,k+.012,D,.05,8)}{let[G,D]=[-6.6,-27.6],k=Et(ut,G,D,.9,.95,Math.PI/2,"Смотритель музея",`Работает за хлеб.
Всё видел, ничего не расскажет`);n.duck(G,k,D,Math.PI/2,1.5,t.flower2),n.B.cyl(t.navy,G+.32,k+.82,D,.15,.15,.09,14),n.B.cyl(t.dark,G+.4,k+.815,D,.17,.17,.015,14)}{n.shadow(-3.6,-29.7,1.4,1.2);let k=E,ot=[t.red,t.navy,t.green,t.leather,t.curtainRed,t.wood];for(let H=0;H<13;H++)n.B.slab(ot[H%6],-3.6+(y()-.5)*.05,k,-29.7+(y()-.5)*.04,.74,.085,.5,(y()-.5)*.16),n.B.slab(t.paper,-3.6,k+.012,-29.7+.01,.69,.06,.5,0),k+=.09;n.solid(-3.6,-29.7,.78,.55,1.18);let U=ut.put(480,238,Ui("Версии этого дома",`13 томов за два дня.
Читать лучше снизу`));A(ut,U,-3.6,E+.5,-29.7+.29,0,.62,.31,.02)}{n.shadow(3.7,-29.6,3,1.8),n.B.slab(t.wood,3.7,E,-29.6,2.3,.8,1.15),n.B.slab(t.gold,3.7,E+.8,-29.6,2.36,.03,1.21),n.solid(3.7,-29.6,2.36,1.21,.83),n.B.slab(t.paper,3.7,E+.83,-29.6,2.2,.01,1.05);let k=[[34,t.carRed],[22,t.rosePink],[18,t.neonY],[30,t.navy],[16,t.green]],ot=k.reduce((rt,tt)=>rt+tt[0],0),U=[];for(let rt=0;rt<6;rt++){let tt=.38+rt*.11,yt=Math.round(ot*tt/(6*.655));for(let ht=0;ht<yt;ht++)U.push([ht/(yt-1),tt])}U.sort((rt,tt)=>rt[0]-tt[0]);let H=0,st=0,mt=0;for(let[rt,tt]of U){for(;mt<4&&H>=(st+k[mt][0])*U.length/ot;)st+=k[mt++][0];H++,n.B.ball(k[mt][1],3.7-x(rt*Math.PI)*tt,E+.88,-29.6+.42-g(rt*Math.PI)*tt,.038,7)}let L=ut.put(480,238,Ui("Генератор парламента",`Здесь мест немного.
На сайте влезает и пять тысяч`));A(ut,L,3.7,E+.5,-29.6+.575,0,.9,.446,.02)}}{let J=(D,k,ot)=>(U,H,st)=>{U.fillStyle="#20303f",U.fillRect(0,0,H,st),ot(U,H,st-92),U.fillStyle="#f4ecd8",U.fillRect(0,st-92,H,92),U.fillStyle="#2c2114",U.textAlign="center",U.textBaseline="middle",U.font="700 34px Georgia, serif",U.fillText(D,H/2,st-62),U.font="400 23px Georgia, serif",U.fillText(k,H/2,st-26)},G=[J("Вики мира Афины","Страны, войны, выборы и один Автор",(D,k,ot)=>{D.fillStyle="#fff",D.fillRect(60,26,k-120,ot-40),D.fillStyle="#222",D.font="700 27px Georgia, serif",D.textAlign="left",D.fillText("Данорисия",80,62),D.fillStyle="#bbb",D.fillRect(80,80,k-160,2);for(let U=0;U<8;U++)D.fillStyle=U%3?"#c9ccd2":"#7f9fd8",D.fillRect(80,98+U*21,(U<6?175:k-175)-U*37%60,9);D.fillStyle="#eef0f4",D.fillRect(290,96,130,118),D.save(),D.translate(300,100),eh("dnr")(D,110,110/Pl("dnr")),D.restore(),D.fillStyle="#c9ccd2";for(let U=0;U<3;U++)D.fillRect(302,180+U*11,100-U*18,5)}),J("Редактор схем","Шестнадцать видов стрелок. Ни одной лишней",(D,k,ot)=>{D.lineWidth=7;let U=["#ffcf5a","#6ff0a0","#58c8ff","#ff8fd0"],H=[[95,70],[385,70],[95,210],[385,210],[240,140]];H.slice(0,4).forEach(([st,mt],L)=>{D.strokeStyle=U[L],D.setLineDash(L%2?[16,10]:[]),D.beginPath(),D.moveTo(st,mt),D.quadraticCurveTo(240,mt,240,140),D.stroke()}),D.setLineDash([]),H.forEach(([st,mt],L)=>{D.fillStyle=L<4?U[L]:"#fff",D.beginPath(),D.roundRect(st-62,mt-30,124,60,12),D.fill()}),D.fillStyle="#20303f",D.font="700 25px system-ui, sans-serif",D.textAlign="center",["Идея","Карта","Мод","Видео","Сайт"].forEach((st,mt)=>D.fillText(st,H[mt][0],H[mt][1]+3))}),J("Громкость Meet: 300 %","Чтобы услышали даже на Спарте",(D,k,ot)=>{let U=k/2,H=ot*.82,st=165;for(let mt=0;mt<31;mt++){let L=Math.PI*(1+mt/30);D.strokeStyle=mt<11?"#6ff0a0":mt<21?"#ffcf5a":"#ff5a4a",D.lineWidth=9,D.beginPath(),D.moveTo(U+x(L)*st,H+g(L)*st),D.lineTo(U+x(L)*(st-28),H+g(L)*(st-28)),D.stroke()}D.strokeStyle="#fff",D.lineWidth=10,D.lineCap="round",D.beginPath(),D.moveTo(U,H),D.lineTo(U+x(-.12)*128,H+g(-.12)*128),D.stroke(),D.lineCap="butt",D.fillStyle="#fff",D.beginPath(),D.arc(U,H,17,0,7),D.fill(),D.font="700 58px system-ui, sans-serif",D.textAlign="center",D.fillText("300",U,H-62)}),J("Форум и чаты","Говорить можно и голосом",(D,k,ot)=>{let U=(H,st,mt,L,rt)=>{D.fillStyle=L,D.beginPath(),D.roundRect(H,st,mt,52,24),D.fill(),D.beginPath(),D.moveTo(rt?H+14:H+mt-14,st+30),D.lineTo(rt?H-12:H+mt+12,st+60),D.lineTo(rt?H+44:H+mt-44,st+50),D.fill(),D.fillStyle="rgba(20,30,40,.75)"};D.font="600 25px system-ui, sans-serif",D.textAlign="left",U(50,24,250,"#ffffff",1),D.fillText("Дом готов?",76,52),U(170,98,260,"#8fe08a",0),D.fillText("Почти",200,126),U(50,172,330,"#ffffff",1),D.fillText("Ты вчера так говорил",76,200)})];[[a.w,-9,-28.6,Math.PI/2],[a.w,-9,-25.1,Math.PI/2],[a.e,9,-28.6,-Math.PI/2],[a.e,9,-25.1,-Math.PI/2]].forEach(([D,k,ot,U],H)=>z(ut,ut.put(480,340,G[H]),D,k,E+2.05,ot,U,1.9,1.346,t.wood)),S("Зал мода",-9,E+2.2,-22.4,Math.PI/2,1.6,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",a.w),S("Зал дорог",9,E+2.2,-22.4,-Math.PI/2,1.6,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",a.e)}e("mm",i,r,-1);let Pt=new ai("mm",2048,2048);n.lamp(-20.8,At,.7),n.lamp(-13.2,At,.7);let Ut=(J,G,D,k,ot,U)=>(H,st,mt)=>{H.fillStyle="#1b2430",H.fillRect(0,0,st,mt);let L=us(J),rt=9,tt=[],yt=G;for(let Dt=0;Dt<rt;Dt++){let R=Dt===rt-1?yt:Math.min(yt,Math.round(G/rt*(Dt===0?.45:Dt===1?.8:1+.25*Math.sin(Dt*1.3))));tt.push(R),yt-=R}let ht=null,Bt=96,It=(mt-132)/(rt-1),Tt=[];tt.forEach((Dt,R)=>{let M=[];for(let it=0;it<Dt;it++){let dt=[(it+.5)/Dt*(st-40)+20+(L()-.5)*8,Bt+R*It];if(M.push(dt),ht){let Ct=ht[Math.min(ht.length-1,(it+.5)/Dt*ht.length|0)];H.strokeStyle="rgba(200,210,220,.5)",H.lineWidth=2,H.beginPath(),H.moveTo(Ct[0],Ct[1]),H.lineTo(Ct[0],dt[1]-It/2),H.lineTo(dt[0],dt[1]-It/2),H.lineTo(dt[0],dt[1]),H.stroke()}Tt.push(dt)}ht=M}),Tt.forEach(([Dt,R],M)=>{H.fillStyle="#d9b869",H.beginPath();for(let it=0;it<6;it++)H.lineTo(Dt+x(it*1.047)*15,R+g(it*1.047)*13);H.fill(),H.fillStyle=L()>.5?ot:U,H.beginPath();for(let it=0;it<6;it++)H.lineTo(Dt+x(it*1.047)*11.5,R+g(it*1.047)*9.5);H.fill()}),H.fillStyle="#f4ecd8",H.textAlign="center",H.textBaseline="middle",H.font="700 38px Georgia, serif",H.fillText(D,st/2,34),H.font="400 23px Georgia, serif",H.fillStyle="#c9c1ac",H.fillText(k,st/2,68)};z(Pt,Pt.put(1024,480,Ut(11,137,"Артостан: 137 фокусов","Все на месте, можно пересчитать","#2f6fc0","#22a53c")),l.n,-20.7,E+1.98,-31,0,4.9,2.297,t.dark),z(Pt,Pt.put(1024,480,Ut(12,133,"Менесия: 133 фокуса","На четыре меньше. Менесия в курсе","#bb0030","#8a5a2a")),l.n,-13.3,E+1.98,-31,0,4.9,2.297,t.dark),z(Pt,Pt.put(900,330,(J,G,D)=>{let k=J.createLinearGradient(0,0,G,D);k.addColorStop(0,"#3b0f45"),k.addColorStop(1,"#15202c"),J.fillStyle=k,J.fillRect(0,0,G,D),J.fillStyle="#f7e27a",J.textAlign="center",J.textBaseline="middle",J.font="700 92px Georgia, serif",J.fillText("Afina World",G/2,76),J.fillStyle="#f4ecd8",J.font="400 35px Georgia, serif",J.fillText("Мод для Hearts of Iron IV,",G/2,146),J.fillText("в котором вместо Земли Афина",G/2,190),J.font="700 34px system-ui, sans-serif",J.fillStyle="#8fe3ff",J.fillText("Версия 1.15.2, установлена 29 декабря 2026",G/2,243),J.font="italic 400 28px Georgia, serif",J.fillStyle="#c9c1ac",J.fillText("Следующая почти готова. Она всегда почти готова",G/2,286)}),l.s,-17,E+2.05,-18.5,Math.PI,4.2,1.54);{let J=new ai("mm",1024,700),G=-12.3,D=-18.5,k=J.put(1024,576,(U,H,st)=>{U.fillStyle="#111",U.fillRect(0,0,H,st);let mt=pp(ap);mt&&U.drawImage(mt,0,0,H,st),U.fillStyle="rgba(0,0,0,.55)",U.beginPath(),U.arc(H/2,st/2,66,0,7),U.fill(),U.fillStyle="#fff",U.beginPath(),U.moveTo(H/2-20,st/2-34),U.lineTo(H/2+38,st/2),U.lineTo(H/2-20,st/2+34),U.fill()}),ot=J.put(900,120,(U,H,st)=>{U.fillStyle="#1c2733",U.fillRect(0,0,H,st),U.fillStyle="#e8f8ff",U.textAlign="center",U.textBaseline="middle",U.font="700 46px system-ui, sans-serif",U.fillText("Захват карты, эдит, 33,6 секунды",H/2,st/2+2)});z(J,k,l.s,G,E+2.24,D,Math.PI,3,1.6875,t.dark),A(J,ot,G,E+1.19,D,Math.PI,2.2,.293,.03)}{n.shadow(-21.3,-22.4,4,2.8),n.B.slab(t.wood,-21.3,E,-22.4,3,.78,1.8),n.solid(-21.3,-22.4,3.06,1.86,.84),n.B.slab(t.gold,-21.3,E+.78,-22.4,3.06,.02,1.86);let D=E+.8,k=U=>.16*Math.sin(U*5)+.1*Math.sin(U*13+1);for(let U=0;U<18;U++){let H=-23.25+U*.1,st=k(U/17);n.B.slab(t.leaf2,-21.3-1.45+(1.45+st)/2,D,H,1.45+st,.03,.101),n.B.slab(t.redEdge,-21.3+st+(1.45-st)/2,D,H,1.45-st,.03,.101),n.B.slab(t.carRed,-21.3+st,D+.03,H,.035,.014,.101)}let ot=(U,H,st,mt)=>{n.B.slab(mt,U,D+.035,H,.2,.05,.12),n.B.slab(mt,U-st*.01,D+.085,H,.1,.04,.08);let L=new Pe(.008,.008,.13,6);L.rotateZ(Math.PI/2),m(t.dark,L,U+st*.1,D+.105,H);for(let rt of[-1,1])n.B.slab(t.dark,U,D+.03,H+rt*.055,.21,.035,.025)};for(let U=0;U<7;U++){let H=-23.099999999999998+U*.23;ot(-21.3+k((H- -22.4+.85)/1.7)-.3-U%3*.16,H,1,t.green),U%2&&ot(-21.3+k((H- -22.4+.85)/1.7)+.34,H,-1,t.stone)}for(let U=0;U<3;U++){n.B.slab(t.trim,-21.3-.95,D+.03,-22.4-.55+U*.55,.5,.01,.07);let H=new Pe(.09,.09,.012,3);m(t.trim,H,-21.3-.64,D+.036,-22.4-.55+U*.55,Math.PI/2)}A(Pt,Pt.put(480,238,Ui("Редактор фронта",`На столе фронт стоит.
На экране и в редакторе едет`)),-21.3,E+.45,-22.4+.9,0,.9,.446,.014)}{let G=new ai("mm",1024,768),D=(rt,tt,yt,ht)=>{rt.fillStyle="#9fc07f",rt.fillRect(0,0,tt,yt);let Bt=It=>tt*(.3+.4*ht)+16*Math.sin(It/17+1)+9*Math.sin(It/7+ht*2);rt.fillStyle="#d2aa5c",rt.beginPath(),rt.moveTo(tt,0);for(let It=0;It<=yt;It+=6)rt.lineTo(Bt(It),It);rt.lineTo(tt,yt),rt.fill(),rt.strokeStyle="#c22a22",rt.lineWidth=5,rt.beginPath();for(let It=0;It<=yt;It+=6)rt.lineTo(Bt(It),It);rt.stroke();for(let It=0;It<4;It++){let Tt=26+It*44,Dt=Bt(Tt);rt.fillStyle="#2f6b46",rt.fillRect(Dt-46,Tt-9,26,18),rt.strokeStyle="#fff",rt.lineWidth=2,rt.strokeRect(Dt-46,Tt-9,26,18),rt.beginPath(),rt.moveTo(Dt-46,Tt-9),rt.lineTo(Dt-20,Tt+9),rt.moveTo(Dt-20,Tt-9),rt.lineTo(Dt-46,Tt+9),rt.stroke(),rt.fillStyle="#5b4a3a",rt.fillRect(Dt+18,Tt-9,26,18),rt.strokeRect(Dt+18,Tt-9,26,18)}rt.fillStyle="rgba(0,0,0,.55)",rt.fillRect(8,yt-20,tt-16,9),rt.fillStyle="#fff",rt.fillRect(8,yt-20,(tt-16)*ht,9)};for(let rt=0;rt<16;rt++)G.put(256,192,(tt,yt,ht)=>D(tt,yt,ht,rt/15));let k=-24.5,ot=-26.2,U=2.7,H=2.02,st=new ln(U,H),mt=st.attributes.uv;for(let rt=0;rt<4;rt++)mt.setXY(rt,mt.getX(rt)/4,mt.getY(rt)/4);C(t.dark,k,E+2.05,ot,Math.PI/2,U+.16,H+.16,.07,.04);let L=new Le(st,G.mat);L.position.set(k+.08,E+2.05,ot),L.rotation.y=Math.PI/2,n.zones.push(["mm",L]),v(l.w,k,ot,U+.4),Ll.push({zone:"mm",fps:6,tick(rt){if(!G.map)return;let tt=Math.floor(rt*6)%22,yt=Math.min(15,tt);G.map.offset.set(yt%4/4,.75-(yt/4|0)/4)}})}{let k=new ai("mm",1024,512,{}),ot=E+1.95;k.put(1024,512,(L,rt,tt)=>lp(L,rt,tt,!1)),n.shadow(-14,-24.6,3,3),n.B.cyl(t.wood,-14,E,-24.6,.75,.6,.5,24),n.B.cyl(t.gold,-14,E+.5,-24.6,.62,.62,.03,24),n.B.cyl(t.gold,-14,E+.5,-24.6,.05,.05,.5,10),n.circles.push([-14,-24.6,.85]);{let L=new Dn(1.05,.022,8,48);m(t.gold,L,-14,ot,-24.6,.5)}let U=new gn,H=new Le(new bn(.95,40,26),k.mat),st=new Le(new bn(.13,16,12),t.stone),mt=new gn;st.position.set(.95+.55,.25,0),mt.add(st),U.add(H,mt),U.position.set(-14,ot,-24.6),n.zones.push(["mm",U]),Ll.push({zone:"mm",fps:20,tick(L){H.rotation.y=L*.22,mt.rotation.y=-L*.4}}),A(Pt,Pt.put(480,238,Ui("Афина и Спарта",`Планета в полтора раза больше Земли
и её спутник`)),-14,E+.26,-24.6+.72,0,.74,.367,.02)}z(Pt,Pt.put(640,420,(J,G,D)=>{J.fillStyle="#241c14",J.fillRect(0,0,G,D),J.fillStyle="#f0d58a",J.textAlign="center",J.textBaseline="middle",J.font="700 44px Georgia, serif",J.fillText("Что внутри мода",G/2,52),J.textAlign="left",J.font="400 31px Georgia, serif",J.fillStyle="#f4ecd8",["Карта мира, снятая с карты Автора","Свои древа фокусов у стран","Кризисы, от которых не отмахнуться","Парламент и партии Данорисии","Мистер Т. Он в соседней комнате"].forEach((k,ot)=>{J.fillStyle="#d9b869",ov(J,50,124+ot*60,13,5,"#d9b869"),J.fillStyle="#f4ecd8",J.fillText(k,80,126+ot*60)})}),l.e,-9.5,E+2,-26.4,-Math.PI/2,2.7,1.772,t.wood),n.bench2(-17.4,-28.2,0,t.navy),S("Комната мистера Т",-24.5,E+2.2,-22.5,Math.PI/2,2,.45,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif",l.w),n.plant(-10.1,-30.4),n.plant(-23.9,-30.4),e("mt",i,r,-1),n.lamp(-29.25,At,.7),S("Мистер Т. Вас тоже видно",-29.25,E+3.02,-31,0,4.4,.4,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif");for(let[J,G,D,k]of[[-29.25,-30.95,8.3,.04],[-29.25,-18.55,8.3,.04],[-33.45,At,.04,12.3]])n.B.slab(t.neonP,J,E+.22,G,D,.05,k);n.couch(-29.25,-25.6,0,2.2,t.navy,t.rosePink),n.couch(-29.25,-23.9,Math.PI,2.2,t.navy,t.rosePink),n.B.slab(t.dark,-29.25,E,At,2.4,.012,3.6);{n.shadow(-26.75,-20.45,1.4,3.4),n.B.slab(t.dark,-26.75,E,-20.45,.16,2.45,2.5),n.solid(-26.75,-20.45,.16,2.5,2.45);for(let U of[-1,1])n.B.slab(t.neonP,-26.75,E+.05,-20.45+U*(2.5/2+.015),.1,2.45-.1,.03);n.B.slab(t.neonP,-26.75,E+2.45,-20.45,.1,.03,2.5);let ot=new ai("mt",1024,860);A(ot,ot.put(1024,576,(U,H,st)=>{U.fillStyle="#0b0613",U.fillRect(0,0,H,st),U.strokeStyle="#3a1a35",U.lineWidth=3;for(let mt=0;mt<24;mt++)U.beginPath(),U.moveTo(0,mt*24+12),U.lineTo(H,mt*24+12),U.stroke();U.textAlign="center",U.textBaseline="middle",U.shadowColor="#ff4fb4",U.shadowBlur=38,U.fillStyle="#ffd3ec",U.font="700 150px system-ui, sans-serif",U.fillText("МИСТЕР Т",H/2,st*.46),U.shadowBlur=0,U.fillStyle="#ff8fd0",U.font="400 40px system-ui, sans-serif",U.fillText("Он уже знает, что вы здесь",H/2,st*.74)}),-26.75,E+1.5,-20.45,-Math.PI/2,2.2,1.2375,.1),A(ot,ot.put(720,280,(U,H,st)=>{U.fillStyle="#0b0613",U.fillRect(0,0,H,st),U.strokeStyle="#ff6fc0",U.lineWidth=6,U.strokeRect(14,14,H-28,st-28),U.textAlign="center",U.textBaseline="middle",U.fillStyle="#ffd3ec",U.font="700 74px system-ui, sans-serif",U.fillText("Комната мистера Т",H/2,108),U.fillStyle="#ff8fd0",U.font="400 42px system-ui, sans-serif",U.fillText("Обойдите с любой стороны",H/2,196)}),-26.75,E+1.6,-20.45,Math.PI/2,2,.778,.1)}e("mr",i,r,-1);let Gt=new ai("mr",2048,1960);n.lamp(13.6,At,.7),n.lamp(20.6,At,.7);{let J=(Tt,Dt,R,M)=>n.B.slab(t.rubber,Tt,E,Dt,R,.012,M);J(16.6,-19.9,14,1.7),J(22.75,-24.5,1.7,7.5),J(16.6,-29.1,14,1.7),J(10.6,-24.5,1.9,7.5);let G=(Tt,Dt,R,M)=>n.B.slab(t.paper,Tt,E,Dt,R,.018,M);for(let Tt=0;Tt<9;Tt++)G(10.8+Tt*1.4,-19.9,.7,.09),G(10.8+Tt*1.4,-29.1,.7,.09);for(let Tt=0;Tt<5;Tt++)G(22.75,-27.6+Tt*1.5,.09,.7),G(10.6,-27.6+Tt*1.5,.09,.7);let D=5,k=D/640,ot=16.7-313*k,U=-24.5-249*k,H=E+.55;n.shadow(16.7,-24.5,7,5.6),n.B.slab(t.wood,16.7,E,-24.5,5.4,.5,4.6),n.B.slab(t.navy,16.7,E+.5,-24.5,5.3,.05,4.5),n.solid(16.7,-24.5,5.4,4.6,.56);let st=[t.paper,t.stone,t.cushion,t.trim,t.sofa],mt={1:[650/2,444/2],2:[645/2,366/2],3:[594/2,176/2]},L={e3e2f2:0,babcd5:1,abaee3:2,cccee7:3},rt=(Tt,Dt,R,M)=>{let it=new Li(Tt.map(([Ct,zt])=>new Lt(Ct*k,-zt*k))),dt=new Ps(it,{depth:Dt,bevelEnabled:!1});dt.rotateX(-Math.PI/2),m(R,dt,ot,M,U)};rt(no(rp),.06,t.dark,H);for(let[Tt,Dt,R,M]of Qu){let it=Object.values(mt).findIndex(([Ct,zt])=>Math.abs(Ct-Dt)<6&&Math.abs(zt-R)<6)+1,dt=Tt==="fcfcfe";rt(no(M),dt?.13:.075+(Dt*7+R*13)%5*.008,it?t.gold:dt?t.carRed:st[L[Tt]??4],H)}let tt=([Tt,Dt])=>[ot+Tt*k,U+Dt*k],yt=(Tt,Dt)=>{let[R,M]=tt(Tt),[it,dt]=tt(Dt),Ct=Math.hypot(it-R,dt-M);n.B.box(t.rubber,(R+it)/2,H+.125,(M+dt)/2,Ct,.012,.05,Math.atan2(-(dt-M),it-R))},ht=[315,217];yt([211,254],ht),yt(ht,[502,243]),yt([302,101],ht),yt(ht,[327,367]);for(let Tt of[ht,[302,101],[327,367],[322,176]]){let[Dt,R]=tt(Tt);n.B.cyl(t.carRed,Dt,H+.1,R,.035,.035,.05,10)}for(let Tt in mt){let[Dt,R]=tt(mt[Tt]);n.B.cyl(t.gold,Dt+.16,H+.1,R,.012,.012,.75,6);let M=Gt.put(128,88,(it,dt,Ct)=>{it.fillStyle="#c22a22",it.fillRect(0,0,dt,Ct),it.fillStyle="#fff",it.font="700 56px system-ui, sans-serif",it.textAlign="center",it.textBaseline="middle",it.fillText("1."+Tt,dt/2,Ct/2+3)});for(let it of[0,Math.PI])A(Gt,M,Dt+.16+.16,H+.74,R,it,.32,.22,.004)}let Bt=Gt.put(900,150,Ui("Данорисия: 46 субъектов, 52 серии","Золотые уже озвучены. Две главные дороги встречаются в Левинске"));for(let[Tt,Dt]of[[-22.2,0],[-26.8,Math.PI]])A(Gt,Bt,16.7,E+.27,Tt,Dt,2.7,.45,.012);let It=(Tt,Dt,R,M)=>{n.B.cyl(t.stone,Dt,E,R,.04,.04,2.2,8);let it=Gt.put(420,150,(dt,Ct,zt)=>{dt.fillStyle="#1d5fae",dt.fillRect(0,0,Ct,zt),dt.strokeStyle="#fff",dt.lineWidth=7,dt.strokeRect(10,10,Ct-20,zt-20),dt.fillStyle="#fff",dt.textAlign="center",dt.textBaseline="middle";let le=Tt.split(`
`),se=50;do dt.font=`700 ${se--}px system-ui, sans-serif`;while(le.some(Ft=>dt.measureText(Ft).width>Ct-50));le.forEach((Ft,Vt)=>dt.fillText(Ft,Ct/2,zt/2+(Vt-(le.length-1)/2)*54))});C(t.stone,Dt,E+2.2,R,M,1.44,.54,.03,.05),A(Gt,it,Dt,E+2.2,R,M,1.4,.5,.07),n.circles.push([Dt,R,.1])};It(`↑ Левинск
→ Карновск`,13.4,-18.85,-Math.PI/2),It(`Лумоис:
другой сериал`,21.2,-21.3,0),It(`Морск
совсем рядом`,21.2,-27.8,Math.PI)}{let J=U=>Qu.find(([,H,st])=>Math.abs(H-U[0])<6&&Math.abs(st-U[1])<6)[3],G=(U,H,st,mt,L,rt,tt)=>{let yt=H.flatMap(no),ht=yt.map(it=>it[0]),Bt=yt.map(it=>it[1]),It=Math.min(...ht),Tt=Math.max(...ht),Dt=Math.min(...Bt),R=Math.max(...Bt),M=Math.min(L/(Tt-It),rt/(R-Dt));U.save(),U.translate(st+L/2,mt+rt/2),U.scale(M,M),U.translate(-(It+Tt)/2,-(Dt+R)/2),U.fillStyle=tt,U.shadowColor="rgba(0,0,0,.5)",U.shadowBlur=18;for(let it of H)hp(U,no(it)),U.fill();U.restore()},D=[zl.ff0000.split(".").map(U=>[U,no(U)]).filter(([,U])=>U.some(([H,st])=>H>640&&H<780&&st>180&&st<290)).sort((U,H)=>H[1].length-U[1].length)[0][0]],k=(U,H,st,mt,L,rt)=>(tt,yt,ht)=>{let Bt=tt.createLinearGradient(0,0,0,ht);Bt.addColorStop(0,L),Bt.addColorStop(1,rt),tt.fillStyle=Bt,tt.fillRect(0,0,yt,ht),tt.fillStyle="#26262a",tt.beginPath(),tt.moveTo(yt*.47,ht*.6),tt.lineTo(yt*.53,ht*.6),tt.lineTo(yt*.85,ht),tt.lineTo(yt*.15,ht),tt.fill(),tt.fillStyle="#fff";for(let Dt=0;Dt<5;Dt++){let R=Dt/5,M=ht*(.63+R*R*.4),it=4+R*12;tt.fillRect(yt/2-it/2,M,it,8+R*24)}G(tt,mt,yt*.16,ht*.22,yt*.68,ht*.33,"#f7e27a"),tt.fillStyle="#fff",tt.textAlign="center",tt.textBaseline="middle",tt.font="700 27px Georgia, serif",tt.fillText(H,yt/2,ht*.055),tt.font="700 40px Georgia, serif";let It=U.split(`
`),Tt=40;for(;It.some(Dt=>tt.measureText(Dt).width>yt-36);)tt.font=`700 ${--Tt}px Georgia, serif`;It.forEach((Dt,R)=>tt.fillText(Dt,yt/2,ht*.125+R*Tt*1.08)),tt.fillStyle="rgba(15,12,10,.72)",tt.fillRect(0,ht-58,yt,58),tt.fillStyle="#f0d58a",tt.font="400 25px Georgia, serif",tt.fillText(st,yt/2,ht-28)},ot=[[`Центральная
область`,"Дороги Данорисии · 1.1","Озвучена",[J([325,222])],"#28597a","#d98b4a"],[`Понтовской
край`,"Дороги Данорисии · 1.2","Озвучена",[J([322,183])],"#54306e","#d9705a"],[`Республика
Северных Арместанцев`,"Дороги Данорисии · 1.3","Озвучена",[J([297,88])],"#1f4d57","#7fb0a0"],["Фарида","Дороги Винезии","Город Морск на месте",D,"#7a1420","#e09a3a"],["Редемпшн","Дороги Винезии","Едем дальше",D,"#3a2412","#d9a03a"]];[[24.5,-21.2,-Math.PI/2,c.e],[24.5,-23.6,-Math.PI/2,c.e],[24.5,-26,-Math.PI/2,c.e],[24.5,-28.4,-Math.PI/2,c.e],[21.6,-31,0,c.n]].forEach(([U,H,st,mt],L)=>z(Gt,Gt.put(400,560,k(...ot[L])),mt,U,E+1.98,H,st,1.55,2.17,t.dark))}z(Gt,Gt.put(900,330,(J,G,D)=>{J.fillStyle="#101114",J.fillRect(0,0,G,D),J.fillStyle="#25f4ee",J.fillRect(0,0,12,D),J.fillStyle="#fe2c55",J.fillRect(G-12,0,12,D),J.textAlign="center",J.textBaseline="middle",J.fillStyle="#fff",J.font="700 58px system-ui, sans-serif",J.fillText("Часть серий есть в ТикТоке",G/2,92),J.fillStyle="#25f4ee",J.font="700 64px system-ui, sans-serif",J.fillText("@rp_mir_afina",G/2,180),J.fillStyle="#c9ccd2",J.font="400 36px system-ui, sans-serif",J.fillText("Подойдите, появится кнопка",G/2,262)}),c.w,9.5,E+1.95,-25.2,Math.PI/2,3,1.1,t.dark);{n.B.slab(t.wood,14.6,E,-30.82,5.6,2.05,.06);for(let k=0;k<5;k++)n.B.slab(t.wood,14.6,E+.06+k*.49,-30.82+.13,5.6,.04,.26);for(let k of[-1,1])n.B.slab(t.wood,14.6+k*5.6/2,E,-30.82+.13,.05,2.06,.28);for(let k=0;k<52;k++){let ot=k%13,U=3-(k/13|0),H=new Pe(.17,.17,.1,18);H.rotateX(Math.PI/2),m(k<3?t.gold:t.roof,H,14.6-5.6/2+.28+ot*.42,E+.1+U*.49+.17,-30.82+.14),n.B.ball(k<3?t.red:t.dark,14.6-5.6/2+.28+ot*.42,E+.1+U*.49+.17,-30.82+.19,.04,6)}n.solid(14.6,-30.82+.12,5.6+.1,.34),v(c.n,14.6,-30.82,5.6+.3,0,2.2),z(Gt,Gt.put(900,150,Ui("Все 52 серии «Дорог Данорисии»","Три золотые озвучены, сорок девять ждут микрофона")),c.n,14.6,E+2.62,-31,0,4,.667,t.wood)}z(Gt,Gt.put(1e3,330,(J,G,D)=>{J.fillStyle="#14110e",J.fillRect(0,0,G,D),J.fillStyle="#f4ecd8";for(let k=0;k<26;k++)for(let ot of[10,D-30])J.beginPath(),J.roundRect(12+k*38,ot,22,20,4),J.fill();[["Мистер Т","эдит, 13,6 секунды","#6a1b7a"],["Захват карты","эдит, 33,6 секунды","#7c2a28"]].forEach(([k,ot,U],H)=>{let st=20+H*490;J.fillStyle=U,J.fillRect(st,46,470,D-92),J.fillStyle="#fff",J.textAlign="center",J.textBaseline="middle",J.font="700 54px Georgia, serif",J.fillText(k,st+235,136),J.font="400 34px Georgia, serif",J.fillText(ot,st+235,200)})}),c.s,17,E+2.05,-18.5,Math.PI,4.2,1.386,t.dark),n.plant(23.9,-30.3),n.plant(10.1,-30.4)}var Yo=new Y;function gi(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Yo.copy(t),Yo[i]=0,Yo.normalize();let c=.5*o/(o+a),u=1-Yo.angleTo(n)/l;return Math.sign(Yo[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Dl=class extends Ne{constructor(t=1,e=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new Y,l=new Y,c=new Y(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new Y,g=.5/r;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*s,u[m+1]=c.y*Math.sign(a.y)+l.y*s,u[m+2]=c.z*Math.sign(a.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[y+0]=gi(x,l,"z","y",s,i),d[y+1]=1-gi(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),d[y+0]=1-gi(x,l,"z","y",s,i),d[y+1]=1-gi(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),d[y+0]=1-gi(x,l,"x","z",s,t),d[y+1]=gi(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),d[y+0]=1-gi(x,l,"x","z",s,t),d[y+1]=1-gi(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),d[y+0]=1-gi(x,l,"x","y",s,t),d[y+1]=1-gi(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),d[y+0]=gi(x,l,"x","y",s,t),d[y+1]=1-gi(x,l,"y","x",s,e);break}}};var _t=.9,Sn=4.6,xn=1.1,ae=_t+5.1,or=4,Qe=_t+8.2+xn,Ie=-3.8,li=3.6,ui=9.1,Bl=_t+5.22,ti={hall:{name:"Парадный холл",x0:-4.75,x1:4.75,z0:0,z1:8,at:[0,6.6,0]},gallery:{name:"Галерея",x0:-15,x1:-5.25,z0:-8,z1:8,at:[-7,5.4,.95]},library:{name:"Библиотека",x0:5.25,x1:15,z0:-8,z1:8,at:[7.4,4.6,-.35]},oval:{name:"Овальный кабинет",cx:0,cz:-6.5,a:4.7,b:6,at:[0,-1.5,0]},big:{name:"Большой зал",x0:-30,x1:-16,z0:-8,z1:1,at:[-17.3,-4.8,1.45]},cab:{name:"Зал заседаний",x0:-30,x1:-16,z0:1.5,z1:8,at:[-17,6.6,1.25]},dining:{name:"Столовая",x0:16,x1:30,z0:-1.75,z1:8,at:[17.2,.3,-1.95]},cinema:{name:"Кинозал",x0:16,x1:30,z0:-8,z1:-2.25,at:[17,-5.1,-1.57]},stairs:{name:"Лестница",x0:-15,x1:-6.6,z0:-17,z1:-9,at:[-13.8,-9.6,0],both:1},garden:{name:"Зимний сад",x0:6.6,x1:15,z0:-17,z1:-9,at:[13.4,-9.7,.35]},ugal:{name:"Верхняя галерея",x0:-15,x1:-5.25,z0:-8,z1:8,lv:1,at:[-7.6,-6.9,2.75]},uhall:{name:"Верхний холл",x0:-4.75,x1:4.75,z0:0,z1:8,lv:1,at:[0,1,3.14]},ubed:{name:"Спальня",x0:5.25,x1:15,z0:-8,z1:8,lv:1,at:[6.2,4,-1.1]},uoval:{name:"Жёлтая гостиная",cx:0,cz:-6.5,a:4.7,b:6,lv:1,at:[0,-1.5,0]},balcony:{name:"Балкон",lv:1,at:[0,9.6,3.14]},ball:{name:"Бальный зал",x0:-56,x1:-31,z0:-5,z1:8,at:[-32.4,-2.5,1.57]},book:{name:"Зал книги",x0:-56,x1:-40,z0:-18,z1:-5.5,at:[-41.2,-7,1.15]},wst:{name:"Западная лестница",x0:-39.5,x1:-31,z0:-18,z1:-5.5,at:[-35.25,-6.4,0],both:1},pool:{name:"Бассейн",x0:31,x1:56,z0:-5,z1:8,at:[32.3,.7,-1.57]},gym:{name:"Паркур-зал",x0:40,x1:56,z0:-18,z1:-5.5,at:[41,-7,-1.1]},est:{name:"Восточная лестница",x0:31,x1:39.5,z0:-18,z1:-5.5,at:[35.25,-6.4,0],both:1},obs:{name:"Звёздный зал",x0:-56,x1:-40,z0:-18,z1:-5.5,lv:1,at:[-41.2,-7,1.15]},game:{name:"Игровая",x0:31,x1:56,z0:-5,z1:8,lv:1,at:[35.25,-3.8,-2.4]},terw:{name:"Западная терраса",x0:-30.5,x1:-15.5,z0:-8.5,z1:8.5,lv:1,at:[-29.4,-7,-2.2]},tere:{name:"Восточная терраса",x0:15.5,x1:30.5,z0:-8.5,z1:8.5,lv:1,at:[29.4,-7,2.2]},tun:{name:"Подземный ход",x0:-30.5,x1:30.5,z0:-18,z1:-15,lv:-1,at:[-29.6,-16.6,-1.57]},safe:{name:"Сокровищница",x0:-30,x1:-15.75,z0:-14.5,z1:-3,lv:-1,at:[-23,-13.6,3.14]},sit:{name:"Штаб",x0:-15.25,x1:-.25,z0:-14.5,z1:-3,lv:-1,at:[-7.5,-13.6,3.14]},club:{name:"Диско-клуб",x0:.25,x1:15.25,z0:-14.5,z1:-3,lv:-1,at:[8,-13.6,3.14]},mhall:{name:"Музей Автора",x0:-9,x1:9,z0:-31,z1:-18.5,lv:-1,at:[0,-19.4,0]},mmod:{name:"Зал мода",x0:-24.5,x1:-9.5,z0:-31,z1:-18.5,lv:-1,at:[-10.6,-19.9,1.1]},mroad:{name:"Зал дорог",x0:9.5,x1:24.5,z0:-31,z1:-18.5,lv:-1,at:[11.2,-20.3,-.95]},mtv:{name:"Комната мистера Т",x0:-33.5,x1:-25,z0:-31,z1:-18.5,lv:-1,at:[-28.2,-21.2,.9]},gar:{name:"Гараж",x0:15.75,x1:30,z0:-14.5,z1:-3,lv:-1,at:[23,-13.6,3.14]}},ih={name:"Двор",at:[0,30,0]},Ul={gate:{name:"Ворота",at:[0,68,0]},maze:{name:"Лабиринт",at:[-40,-26.5,0]},pond:{name:"Пруд",at:[27,-37,-1.2]},rotunda:{name:"Беседка",at:[0,-41,0]}},lr={x0:-72,x1:72,z0:-72,z1:74},cv=(n,t)=>(n/4.7)**2+((t+6.5)/6)**2<1.04&&t<-.3,ci={id:"stairs",x0:-15,x1:-6.6,xa:-12.6,xb:-9,zn:-17,zs:-9,z0:-10.6,z1:-15,h:2.55},ar={id:"wst",x0:-39.5,x1:-31,xa:-37.1,xb:-33.4,zn:-18,zs:-5.5,z0:-8.6,z1:-15.6,h:2.55,down:1},io={...ar,id:"est",x0:31,x1:39.5,xa:33.4,xb:37.1},Ko={stairs:ci,wst:ar,est:io},jo=n=>!!Ko[n],yp=(n,t,e)=>+(t>ae&&e>Ko[n].z0-.2),vi={x0:36,x1:52.5,z0:-2.6,z1:5.6,d:1.35},sh=(n,t,e)=>!e&&n>vi.x0&&n<vi.x1&&t>vi.z0&&t<vi.z1;function Xe(n,t,e=0){if(e<0)return t<-18.25?n<-24.75?"mtv":n<-9.25?"mmod":n<9.25?"mhall":"mroad":n<-30.75?"wst":n>30.75?"est":t<-14.75?"tun":n<-15.5?"safe":n<0?"sit":n<15.5?"club":"gar";{let i=Math.abs(n);if(i>=30.5&&i<56.25&&t>-18.25&&t<8.25)return t<-5.25?i<39.75?n<0?"wst":"est":n<0?e?"obs":"book":"gym":n<0?"ball":e?"game":"pool";if(e&&i>15.25&&i<30.75&&Math.abs(t)<8.6)return n<0?"terw":"tere"}if(t<-8.3&&t>-17.3){if(n>-15.3&&n<-6.3)return"stairs";if(!e&&n>6.3&&n<15.3)return"garden"}return cv(n,t)?e?"uoval":"oval":e?t>8.3&&t<11.2&&Math.abs(n)<5.7?"balcony":n<-5?"ugal":n>5?"ubed":"uhall":Math.abs(n)<30.5&&Math.abs(t)<8.3?n<-15.5?t<1.25?"big":"cab":n>15.5?t<-2?"cinema":"dining":n<-5?"gallery":n>5?"library":"hall":"yard"}function Oi(n,t,e=0){let i=Xe(n,t,e),r=Ko[i];if(r){if(t<=r.z1)return e<0?Ie:_t+r.h;if(t>=r.z0)return e>0?ae:_t;let s=(r.z0-t)/(r.z0-r.z1);return n<r.xa?_t+r.h*s:n>r.xb?_t+r.h*(2-s):r.down?_t+(Ie-_t)*s:_t}return e<0?Ie:i==="terw"||i==="tere"?Bl:i==="ball"&&n<-51.5?_t+.4:sh(n,t,e)?_t-vi.d*Math.min(1,(n-vi.x0)/4,(vi.x1-n)/.5+.4):i!=="yard"?e?ae:_t:Math.abs(n)<6&&t>=8&&t<=12.5?_t:Math.abs(n)<4&&t>12.5&&t<15.3?_t*(1-(t-12.5)/2.8):Math.hypot(n,t+48)<4.1?.3:0}var so=(n,t)=>{let e=Math.abs(n);return t>8.3?t<=11&&e<=5.5||t<=8.55&&e<30.75:e<=15.4&&t>-8.3||e>=15.2&&e<=30.75&&t>=-8.55||e>30.5&&e<56.25&&t>-18.25&&t<8.25||n>-15.3&&n<-6.3&&t>-17.3||Math.abs(n)<6&&t>-13};function Nl(n,t,e){let i=Ko[Xe(n,t,e)];return i?t>=i.z0?e<0?0:e:t<=i.z1?e:n>i.xb?1:n<i.xa||!i.down?0:-1:e}var Fi=[],hs=class{constructor(t,e,i,r,s,o=_t,a=0){this.fy=o,this.lv=a,this.id=t,this.room=e,this.A=i,this.H=s;let l=r[0]-i[0],c=r[1]-i[1];this.L=Math.hypot(l,c),this.d=[l/this.L,c/this.L],this.n=[-this.d[1],this.d[0]],this.open=[],this.block=[]}at(t){return{x:this.A[0]+this.d[0]*t,z:this.A[1]+this.d[1]*t,nx:this.n[0],nz:this.n[1]}}uOf(t,e){return(t-this.A[0])*this.d[0]+(e-this.A[1])*this.d[1]}hits(t,e){let i=e.x*this.n[0]+e.z*this.n[1];if(Math.abs(i)<1e-6)return[];let r=((this.A[0]-t.x)*this.n[0]+(this.A[1]-t.z)*this.n[1])/i;return r<.001?[]:[{t:r,u:this.uOf(t.x+e.x*r,t.z+e.z*r),front:i<0}]}sag(){return 0}},fs=class{constructor(t,e,i,r,s,o,a,l=_t,c=0){Object.assign(this,{id:t,room:e,cx:i,cz:r,a:s,b:o,H:a,fy:l,lv:c,open:[],block:[]}),this.N=720,this.tab=[0];let u=this.pt(0);for(let f=1;f<=this.N;f++){let d=this.pt(f/this.N*2*Math.PI);this.tab.push(this.tab[f-1]+Math.hypot(d[0]-u[0],d[1]-u[1])),u=d}this.L=this.tab[this.N]}pt(t){return[this.cx-this.a*Math.sin(t),this.cz+this.b*Math.cos(t)]}at(t){t=Math.max(0,Math.min(this.L,t));let e=0,i=this.N;for(;i-e>1;){let u=e+i>>1;this.tab[u]<=t?e=u:i=u}let r=(t-this.tab[e])/(this.tab[i]-this.tab[e]),[s,o]=this.pt((e+r)/this.N*2*Math.PI),a=-(s-this.cx)/this.a**2,l=-(o-this.cz)/this.b**2,c=Math.hypot(a,l);return{x:s,z:o,nx:a/c,nz:l/c}}uOf(t,e){let i=Math.atan2(-(t-this.cx)/this.a,(e-this.cz)/this.b);i<0&&(i+=2*Math.PI);let r=i/(2*Math.PI)*this.N,s=Math.min(this.N-1,r|0);return this.tab[s]+(this.tab[s+1]-this.tab[s])*(r-s)}hits(t,e){let i=(t.x-this.cx)/this.a,r=(t.z-this.cz)/this.b,s=e.x/this.a,o=e.z/this.b,a=s*s+o*o,l=i*s+r*o,c=i*i+r*r-1,u=l*l-a*c;return u<0||a<1e-9?[]:[(-l-Math.sqrt(u))/a,(-l+Math.sqrt(u))/a].map((f,d)=>({t:f,u:this.uOf(t.x+e.x*f,t.z+e.z*f),front:d===1})).filter(f=>f.t>.001)}sag(t,e=0){let i=this.at(e),r=0;for(let s=-6;s<=6;s++){let o=this.at(e+s/6*(t/2+.03));r=Math.max(r,(o.x-i.x)*i.nx+(o.z-i.z)*i.nz)}return r+.012}},ei=n=>Fi.find(t=>t.id===n),Ce=0,Fl=[],Qo=[],ta=[],Te={push:(n,t=1/0)=>Qo.push([...n,Ce,t])},Ni={push:(n,t=1/0)=>ta.push([...n,Ce,t])},he=(n,t,e,i)=>Fl.push([n,t,e,i,Ce]),Yn=(n,t,e,i,r,s=r,o=1)=>Fl.push([n,t,e,i,Ce,r+o,s+o]),Zo=.06;function rh(n,t,e=0,i=.3){let r=0;for(let[s,o,a,l,c]of Qo)c<1/0&&c>r&&(l===e||l===2&&e>=0)&&Math.hypot(n-s,t-o)<a+i&&(r=c);for(let[s,o,a,l,c,u]of ta)u<1/0&&u>r&&(c===e||c===2&&e>=0)&&n>s-i&&n<o+i&&t>a-i&&t<l+i&&(r=u);return r}function xp(n,t,e,i,r=.3){let s=0;for(let[o,a,l,c,u]of Qo)u<=i+Zo&&u>s&&(c===e||c===2&&e>=0)&&Math.hypot(n-o,t-a)<l+r&&(s=u);for(let[o,a,l,c,u,f]of ta)f<=i+Zo&&f>s&&(u===e||u===2&&e>=0)&&n>o-r&&n<a+r&&t>l-r&&t<c+r&&(s=f);return s}var Jo=[47.2,-8.6,1.7,.5],oh=(n,t,e,i)=>!e&&Math.abs(i-Jo[3])<.1&&Math.hypot(n-Jo[0],t-Jo[1])<Jo[2]+.3,ah=n=>["gym","ball","terw","tere","yard"].includes(n)||jo(n)?6.4:1.3;function cr(n,t=0,e=0,i=.32){let r=Oi(n.x,n.z,t)+e;for(let s=0;s<3;s++){for(let[o,a,l,c,u,f,d]of Fl){if((u===2?t<0:u!==t)||n.x<Math.min(o,l)-i||n.x>Math.max(o,l)+i||n.z<Math.min(a,c)-i||n.z>Math.max(a,c)+i)continue;let p=l-o,x=c-a,g=((n.x-o)*p+(n.z-a)*x)/(p*p+x*x);if(g=Math.max(0,Math.min(1,g)),f!==void 0&&r>f+(d-f)*g-Zo)continue;let m=n.x-o-p*g,y=n.z-a-x*g,A=Math.hypot(m,y);A<i&&A>1e-6&&(n.x+=m/A*(i-A),n.z+=y/A*(i-A))}for(let[o,a,l,c,u]of Qo){if((c===2?t<0:c!==t)||u<=e+Zo)continue;let f=n.x-o,d=n.z-a,p=Math.hypot(f,d)||1e-4;p<l+i&&(n.x=o+f/p*(l+i),n.z=a+d/p*(l+i))}for(let[o,a,l,c,u,f]of ta){if((u===2?t<0:u!==t)||f<=e+Zo)continue;let d=n.x-(o-i),p=a+i-n.x,x=n.z-(l-i),g=c+i-n.z;if(d>0&&p>0&&x>0&&g>0){let m=Math.min(d,p,x,g);m===d?n.x=o-i:m===p?n.x=a+i:m===x?n.z=l-i:n.z=c+i}}}n.x=Math.max(lr.x0+.7,Math.min(lr.x1-.7,n.x)),n.z=Math.max(lr.z0+.7,Math.min(lr.z1-.7,n.z))}function uv(n,t,e,i,r){if(n==="yard"||n==="balcony")return Math.abs(t)<6.2&&e>8.4&&e<12.9?i<ae-.2&&Math.abs(t)<5.6&&e<11.1?ae-.26:_t+7.15+xn:99;if(n==="terw"||n==="tere")return 99;let s=Ko[n];return s?r<0?e<=s.z1?_t+s.h-.32:_t+ui:!r&&e>=s.z0?ae-.28:_t+ui:r<0?Ie+li:r?ae+or:_t+(n==="gym"||n==="ball"?ui:Sn)}function lh(n,t,e,i,r,s=.2){let o=Xe(n,e,i),a=Oi(n,e,i);if(t<a+s||t>uv(o,n,e,t,i)-s||r!==o&&t>(i<0?Ie:i?ae:_t)+2.8&&!(r==="yard"&&o==="balcony"))return!1;for(let[l,c,u,f,d,p,x]of Fl){if((d===2?i<0:d!==i)||n<Math.min(l,u)-s||n>Math.max(l,u)+s||e<Math.min(c,f)-s||e>Math.max(c,f)+s)continue;let g=u-l,m=f-c,y=Math.max(0,Math.min(1,((n-l)*g+(e-c)*m)/(g*g+m*m)));if(Math.hypot(n-l-g*y,e-c-m*y)<s&&!(t>p+(x-p)*y+.1))return!1}for(let[l,c,u,f,d]of Qo)if((f===2?i>=0:f===i)&&t<a+d+.1&&Math.hypot(n-l,e-c)<u+s)return!1;for(let[l,c,u,f,d,p]of ta)if((d===2?i>=0:d===i)&&t<a+p+.1&&n>l-s&&n<c+s&&e>u-s&&e<f+s)return!1;return!0}var ro=[],An=(n,t,e,i,r)=>{let s=r||[n-Math.sin(e||0)*.85,t-Math.cos(e||0)*.85];ro.push({x:n,z:t,yaw:e,h:i,out:s,lv:Ce})},ch=[[-48,1.5,26,0,_t+5],[-37,1.5,24,0,_t+5],[-48,-11.7,11,0],[-35.25,-12,16,2],[35.25,-12,16,2],[-48,-11.7,5,1],[38,1.5,10,0],[49,1.5,10,0],[44.5,-12,22,0,_t+5.5],[52,-12,18,0,_t+5.5],[38,1.5,9,1],[49,1.5,9,1],[-26,-16.5,7,-1],[-15.5,-16.5,7,-1],[-5,-16.5,7,-1],[5,-16.5,7,-1],[15.5,-16.5,7,-1],[26,-16.5,7,-1],[-23,-9,14,-1],[-7.5,-8.5,10,-1],[8,-8.5,6,-1],[23,-8.5,12,-1],[-4.5,-24.75,9,-1],[4.5,-24.75,9,-1],[-20.8,-24.75,9,-1],[-13.2,-24.75,9,-1],[13.6,-24.75,9,-1],[20.6,-24.75,9,-1],[-29.25,-24.75,9,-1],[-35.25,-16.8,8,-1],[35.25,-16.8,8,-1],[-10.8,-13,16,2],[10.8,-13,9,0],[-10.1,-3.4,9,1],[-10.1,3.4,9,1],[0,4,7,1],[0,-5.4,7,1],[10.1,0,11,1],[0,4,8],[0,-5.4,7],[10.1,0,13],[-10.1,-3.4,10],[-10.1,3.4,10],[-19.6,-3.5,8],[-26.4,-3.5,8],[-23,4.75,9],[19.6,3.1,8],[26.4,3.1,8],[23,-5.1,4]],hv={hall:"low",oval:"low",gallery:"low",library:"low",big:"w",cab:"w",dining:"e",cinema:"e",stairs:"st",garden:"gd",ugal:"up",uhall:"up",ubed:"up",uoval:"up",ball:"pw",book:"pw",wst:"sw",obs:"ob",pool:"pe",gym:"pe",est:"se",game:"gm",terw:"ter",tere:"ter",tun:"dn",safe:"dn",sit:"dn",club:"dn",gar:"dn",mhall:"mu",mmod:"mm",mroad:"mr",mtv:"mt"},fv={yard:"low w e st gd up front rear pw pe sw se ob gm ter",ball:"pw sw w front low",book:"pw sw rear",wst:"sw pw ob ter dn w front",obs:"ob sw rear ter",pool:"pe se e front low",gym:"pe se rear",est:"se pe gm ter dn e front",game:"gm se front",terw:"ter up sw front rear",tere:"ter up se front rear",tun:"dn sw se mu sit",safe:"dn sw",sit:"dn sit mu",mhall:"mu mm mr mt dn",mmod:"mm mu mt mr",mtv:"mt mm mu mr",mroad:"mr mu mm mt",club:"dn sit mu",gar:"dn se",balcony:"up front low",hall:"low w e front rear",oval:"low rear gd",gallery:"low w st front pw",library:"low e gd front pe",big:"w low front pw sw",cab:"w low front pw sw",dining:"e low front pe se",cinema:"e low pe",garden:"gd low rear",stairs:"st low up rear front",ugal:"up st front ter rear",uhall:"up front rear",ubed:"up front ter",uoval:"up rear"},uh=n=>hv[n],hh=n=>fv[n].split(" ");function wp(n,t){let e=_t,i=Sn,r={};for(let h of["ext","low","w","e","st","gd","up","front","rear","pw","pe","sw","se","ob","gm","ter","dn","mu","mm","mr","mt"])r[h]=new qo(t);let s=r.low,o=r.w,a=r.e,l=us(21),c=_t+5.2,u=h=>{e=h?ae:_t,i=h?or:Sn,Ce=h?1:0},f=h=>{e=h?Ie:_t,i=h?li:Sn,Ce=h?-1:0};function d(h,w,b,T,_,B=0,F=!1,V=0,j=w.L,et=b){let W=new Set([V,j]),O=new Set([b,T]);if(w instanceof fs)for(let X=0;X<=96;X++){let lt=X/96*w.L;lt>V&&lt<j&&W.add(lt)}for(let X of _){for(let lt of[X.u0,X.u1])lt>V&&lt<j&&W.add(lt);for(let lt of[X.v0,X.v1])lt>b&&lt<T&&O.add(lt)}let q=[...W].sort((X,lt)=>X-lt),$=[...O].sort((X,lt)=>X-lt);for(let X=0;X+1<q.length;X++)for(let lt=0;lt+1<$.length;lt++){let Nt=(q[X]+q[X+1])/2,ne=($[lt]+$[lt+1])/2;if(q[X+1]-q[X]<1e-5||_.some(Ue=>Nt>Ue.u0&&Nt<Ue.u1&&ne>Ue.v0&&ne<Ue.v1))continue;let pe=w.at(q[X]),Me=w.at(q[X+1]),Xt=F?-1:1,Be=(Ue,Hn)=>[Ue.x+Ue.nx*B,Hn,Ue.z+Ue.nz*B],Je=Ue=>[Ue.nx*Xt,0,Ue.nz*Xt],Mn=[Be(pe,$[lt]),Be(Me,$[lt]),Be(Me,$[lt+1]),Be(pe,$[lt+1])],xe=[[q[X],$[lt]-et],[q[X+1],$[lt]-et],[q[X+1],$[lt+1]-et],[q[X],$[lt+1]-et]],me=[Je(pe),Je(Me),Je(Me),Je(pe)];F&&(Mn=[Mn[1],Mn[0],Mn[3],Mn[2]],xe=[xe[1],xe[0],xe[3],xe[2]],me=[me[1],me[0],me[3],me[2]]),s.quad(h,Mn,xe,me)}}function p(h,w,b,T,_,B=[],F=e){let V=w instanceof fs?72:1,j=[[0,w.L]];for(let et of B)j=j.flatMap(([W,O])=>et.u1<=W||et.u0>=O?[[W,O]]:[[W,et.u0],[et.u1,O]].filter(q=>q[1]-q[0]>.02));for(let[et,W]of j){let O=Math.max(1,Math.round(V*(W-et)/w.L));for(let q=0;q<O;q++){let $=w.at(et+(W-et)*q/O),X=w.at(et+(W-et)*(q+1)/O),lt=Math.hypot(X.x-$.x,X.z-$.z),Nt=-(X.z-$.z)/lt,ne=(X.x-$.x)/lt;s.box(h,($.x+X.x)/2+Nt*(_/2-.01),F+b+T/2,($.z+X.z)/2+ne*(_/2-.01),lt+(V>1?.02:0),T,_,Math.atan2(Nt,ne))}}}let x=[[0,1],[1,1],[1,0],[0,0]];function g(h,w,b=t.trim){d(w,h,e,e+i,h.open.map(V=>({...V,v0:V.v0+e,v1:V.v1+e})));let T=h.open.filter(V=>V.v0<.1),_=h.open.filter(V=>V.v0<.95),B=V=>({u0:V.u0-.14,u1:V.u1+.14});p(t.trim,h,0,.2,.05,T.map(B)),p(t.trim,h,.92,.07,.05,_.map(B)),p(b,h,.2,.72,.02,_.map(B)),p(t.trim,h,i-.24,.24,.14),p(t.trim,h,i-.34,.11,.07);let F=h instanceof fs?48:1;for(let V=0;V<F;V++){let j=h.at(h.L*V/F),et=h.at(h.L*(V+1)/F),W=.03,O=e+i-.34,q=O-.9;s.quad(t.ao,[[j.x+j.nx*W,q,j.z+j.nz*W],[et.x+et.nx*W,q,et.z+et.nz*W],[et.x+et.nx*W,O,et.z+et.nz*W],[j.x+j.nx*W,O,j.z+j.nz*W]],[[0,1],[1,1],[1,.15],[0,.15]],[j.nx,0,j.nz]);let $=.85,X=e+.012;s.quad(t.ao,[[j.x,X,j.z],[j.x+j.nx*$,X,j.z+j.nz*$],[et.x+et.nx*$,X,et.z+et.nz*$],[et.x,X,et.z]],[[0,0],[0,1],[1,1],[1,0]],[0,1,0])}}function m(h,w,b,T,_,B,F,V=t.trim){let j=Math.cos(b),et=Math.sin(b),W=O=>[h+O*j,w-O*et];for(let O of[-1,1]){let[q,$]=W(O*(T/2+.07));s.box(V,q,e+(_+B)/2,$,.14,B-_,F,b)}s.box(V,h,e+B+.09,w,T+.28,.18,F,b),s.box(V,h,e+B+.21,w,T+.44,.07,F+.1,b),_>.05&&s.box(V,h,e+_-.05,w,T+.36,.1,F+.12,b)}function y(h,w,b,T,_,B,F=2,V=4){let j=Math.cos(b),et=Math.sin(b);s.add(t.glass,new ln(T,B-_),h,e+(_+B)/2,w,b);for(let W=0;W<=F;W++){let O=-T/2+T*W/F;s.box(t.trim,h+O*j,e+(_+B)/2,w-O*et,W%F?.035:.08,B-_,.05,b)}for(let W=0;W<=V;W++)s.box(t.trim,h,e+_+(B-_)*W/V,w,T,W%V?.035:.08,.05,b)}function A(h,w,b,T,_,B,F=1){let V=Math.cos(b),j=Math.sin(b);for(let et of[-1,1]){let W=new ln(.42,_+.15,14,5),O=W.attributes.position;for(let $=0;$<O.count;$++){let X=O.getX($),lt=O.getY($)/(_+.15)+.5,Nt=1-.45*Math.exp(-(((lt-.38)/.16)**2));O.setZ($,Math.sin(X*44)*.035),O.setX($,et*.21+(X-et*.21)*Nt)}W.computeVertexNormals();let q=et*(T/2+.1);s.add(B,W,h+q*V,e+(_+.15)/2+.02,w-q*j,b)}s.box(B,h,e+_+.14,w,T+.8,.34,.16,b),s.box(t.gold,h,e+_+.33,w,T+.86,.05,.2,b)}function v(h,w,b,T,_,B,F=!0){let V=Math.cos(T),j=Math.sin(T),et=(O,q)=>[h+O*V+q*j,b-O*j+q*V],W=(O,q,$,X,lt,Nt,ne)=>{let[pe,Me]=et(q,X);s.box(O,pe,w+$,Me,lt,Nt,ne,T)};W(t.fake,0,B/2,0,_,B,.06);for(let O of[-1,0,1])W(t.trim,O*_/2,B/2,.03,O?.12:.04,B,.1);for(let O=0;O<=4;O++)W(t.trim,0,B*O/4,.03,_,O%4?.04:.12,.1);W(t.trim,0,-.1,.08,_+.4,.12,.26),F&&(W(t.trim,0,B+.16,.06,_+.4,.16,.22),W(t.trim,0,B+.27,.1,_+.6,.07,.34))}let C=(h,w,b,T,_,B=0)=>{let F=(h+w)/2,V=(b+T)/2,j=w-h,et=T-b;s.slab(t.stone,F,_-.3,V,j,.3,et),s.slab(t.stone,F,_-.34-B,V,j+.5,.33,et+.5)},z={v0:0,v1:3},E={v0:.8,v1:3.5};function N(h,w){let b=ti[h],T={n:new hs(h+"-n",h,[b.x0,b.z0],[b.x1,b.z0],i,e,b.both?2:Ce),s:new hs(h+"-s",h,[b.x1,b.z1],[b.x0,b.z1],i,e,b.both?2:Ce),w:new hs(h+"-w",h,[b.x0,b.z1],[b.x0,b.z0],i,e,b.both?2:Ce),e:new hs(h+"-e",h,[b.x1,b.z0],[b.x1,b.z1],i,e,b.both?2:Ce)};for(let[_,B,F,V]of w){let j=T[_],et="ns".includes(_)?j.uOf(B,j.A[1]):j.uOf(j.A[0],B);j.open.push({u0:et-F/2,u1:et+F/2,...V})}return Fi.push(...Object.values(T)),T}let Q=N("hall",[["s",0,2,{v0:0,v1:3.1}],["s",-3.3,1.1,E],["s",3.3,1.1,E],["w",4,1.9,z],["e",4,1.9,z],["n",0,1.9,z]]),nt=N("gallery",[["s",-12.3,1.4,E],["s",-7.9,1.4,E],["e",4,1.9,z],["w",-4.8,1.9,z],["n",-13.85,1.5,z]]),S=N("library",[["s",12.3,1.4,E],["s",7.9,1.4,E],["w",4,1.9,z],["e",.05,1.9,z],["n",13.4,1.5,z]]),P=ti.oval,gt=new fs("oval","oval",P.cx,P.cz,P.a,P.b,i);Fi.push(gt);let Mt=gt.L/2,K={v0:.35,v1:3.6};gt.open.push({u0:0,u1:.96,...z},{u0:gt.L-.96,u1:gt.L,...z});let bt=[Mt-2.35,Mt,Mt+2.35];for(let h of bt)gt.open.push({u0:h-.62,u1:h+.62,...K});let ut=N("big",[["w",-2.5,1.9,z],["e",-4.8,1.9,z],["s",-23,1.9,z]]),At=N("cab",[["n",-23,1.9,z],...[-19,-23,-27].map(h=>["s",h,1.4,E])]),Et=N("dining",[["e",.7,1.9,z],["w",.05,1.9,z],["n",18.6,1.9,z],...[19,23,27].map(h=>["s",h,1.4,E])]),St=N("cinema",[["s",18.6,1.9,z]]);s=o;for(let h of Object.values(ut))g(h,t.wallBig);for(let h of Object.values(At))g(h,t.wallCab,t.wood);s=a;for(let h of Object.values(Et))g(h,t.wallDining);for(let h of Object.values(St))g(h,t.wallCinema,t.wood);s=r.low;for(let h of Object.values(Q))g(h,t.wallHall);for(let h of Object.values(nt))g(h,t.wallGallery);for(let h of Object.values(S))g(h,t.wallLibrary,t.wood);g(gt,t.wallOval),s=r.st,i=9.1;let Pt=N("stairs",[["s",-13.85,1.5,z],["s",-7.7,1.5,{v0:5.1,v1:8.1}],["n",-10.8,2.2,{v0:3.7,v1:7.9}]]);for(let h of Object.values(Pt))g(h,t.wallHall);i=Sn,s=r.gd;let Ut={v0:.5,v1:4},Gt=N("garden",[["s",13.4,1.5,z],...[8.3,10.8,13.3].map(h=>["n",h,1.8,Ut]),...[-11.2,-14.7].flatMap(h=>[["e",h,2,Ut],["w",h,2,Ut]])]);for(let h of Object.values(Gt))g(h,t.wallGarden);u(!0),s=r.up;let J={v0:.8,v1:3},G=N("uhall",[["s",0,1.6,z],["s",-3.3,1.1,J],["s",3.3,1.1,J],["w",4,1.9,z],["e",4,1.9,z],["n",0,1.9,z]]),D=N("ugal",[["w",-6,1.5,z],["s",-12.3,1.3,J],["s",-7.9,1.3,J],["e",4,1.9,z],["n",-7.7,1.5,z]]),k=N("ubed",[["e",2,1.5,z],["s",12.3,1.3,J],["s",7.9,1.3,J],["w",4,1.9,z]]),ot=new fs("uoval","uoval",P.cx,P.cz,P.a,P.b,i,e,1);Fi.push(ot),ot.open.push({u0:0,u1:.96,...z},{u0:gt.L-.96,u1:gt.L,...z});for(let h of bt)ot.open.push({u0:h-.62,u1:h+.62,v0:.5,v1:3});for(let h of Object.values(G))g(h,t.wallHall);for(let h of Object.values(D))g(h,t.wallUp);for(let h of Object.values(k))g(h,t.wallBed);g(ot,t.wallYellow),u(!1);let U={v0:.8,v1:7.4},H={v0:5.1,v1:8.1},st={v0:3.7,v1:7.9},mt={v0:3.6,v1:7.4},L={v0:.5,v1:4},rt=[-53,-48.5,-44,-39.5,-35],tt=rt.map(h=>-h),yt=(h,w,b,T)=>w.map(_=>[h,_,b,T]);i=ui;let ht=N("ball",[["e",-2.5,1.9,z],["n",-35.25,1.9,z],["n",-46.5,1.9,z],...yt("s",rt,1.7,U),...yt("w",[-2,5],1.7,U)]),Bt=N("gym",[["w",-7,1.6,z],["s",53,1.9,z],...yt("n",[44,52],1.7,mt),...yt("e",[-14.5,-9.5],1.7,mt)]),It=N("wst",[["s",-35.25,1.9,z],["w",-7,1.6,z],["w",-7,1.6,H],["e",-7,1.6,H],["n",-35.25,2.2,st]]),Tt=N("est",[["s",35.25,1.9,z],["e",-7,1.6,z],["s",35.25,1.9,H],["w",-7,1.6,H],["n",35.25,2.2,st]]);i=Sn;let Dt=N("book",[["e",-7,1.6,z],["s",-46.5,1.9,z],...yt("n",[-52,-44],1.4,E),...yt("w",[-14.5,-9.5],1.4,E)]),R=N("pool",[["w",.7,1.9,z],["n",35.25,1.9,z],["n",53,1.9,z],...yt("s",tt,2.2,L),...yt("e",[-2,5],2.2,L)]);u(!0);let M=N("obs",[["e",-7,1.6,z]]),it=N("game",[["n",35.25,1.9,z],...yt("s",tt,1.4,J),...yt("e",[-2,5],1.4,J)]);f(!0);let dt={safe:-23,sit:-7.5,club:8,gar:23},Ct=N("tun",[["w",-16.8,1.9,z],["e",-16.8,1.9,z],...yt("s",Object.values(dt),1.9,z),["n",0,1.9,z]]),zt=N("safe",[["n",-23,1.9,z]]),le=N("mhall",[["s",0,1.9,z],["w",-19.9,1.9,z],["e",-19.9,1.9,z]]),se=N("mmod",[["e",-19.9,1.9,z],["w",-20,1.9,z]]),Ft=N("mroad",[["w",-19.9,1.9,z]]),Vt=N("mtv",[["e",-20,1.9,z]]),fe=N("sit",[["n",-7.5,1.9,z],["e",-9,1.9,z]]),kt=N("club",[["n",8,1.9,z],["w",-9,1.9,z],["e",-9,1.9,z]]),nn=N("gar",[["n",23,1.9,z],["w",-9,1.9,z]]),re=(h,w,b,T)=>{s=w;for(let _ of Object.values(h))g(_,b,T)};re(Ct,r.dn,t.wallTun),re(zt,r.dn,t.wallSafe,t.wood),re(fe,r.dn,t.wallSit,t.wood),re(kt,r.dn,t.wallClub,t.dark),re(nn,r.dn,t.concrete),re(le,r.mu,t.wallHall),re(se,r.mm,t.wallSit,t.wood),re(Ft,r.mr,t.wallGarden,t.wood),re(Vt,r.mt,t.wallClub,t.dark),f(!1),i=ui,re(ht,r.pw,t.wallBall),re(Bt,r.pe,t.wallGym,t.wood),re(It,r.sw,t.wallHall),re(Tt,r.se,t.wallHall),i=Sn,re(Dt,r.pw,t.wallBook,t.wood),re(R,r.pe,t.wallPool),u(!0),re(M,r.ob,t.wallNight,t.navy),re(it,r.gm,t.wallGame,t.wood),u(!1),s=r.low;for(let h of Fi){for(let w of h.open)h.block.push({u0:w.u0-(w.v0>.1&&h.room!=="hall"?.5:.3),u1:w.u1+(w.v0>.1&&h.room!=="hall"?.5:.3),v0:w.v0-.2,v1:w.v1+.45});for(Ce of h.lv===2?[0,1]:[h.lv]){let w=h instanceof fs?48:1,b=h.open.filter(_=>h.lv===2&&Ce?_.v0===5.1:_.v0<.1),T=[0,h.L,...b.flatMap(_=>[_.u0,_.u1])];for(let _=1;_<w;_++)T.push(h.L*_/w);T=T.sort((_,B)=>_-B);for(let _=0;_+1<T.length;_++){let B=(T[_]+T[_+1])/2;if(T[_+1]-T[_]<.001||b.some(j=>B>j.u0&&B<j.u1))continue;let F=h.at(T[_]),V=h.at(T[_+1]);he(F.x,F.z,V.x,V.z)}}}Ce=0,m(0,8.25,0,2,0,3.1,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-15.5,-4.8,Math.PI/2,1.9,0,3,1.1),m(15.5,.05,Math.PI/2,1.9,0,3,1.1),m(-23,1.25,0,1.9,0,3,.6),m(18.6,-2,0,1.9,0,3,.6),m(-13.85,-8.5,0,1.5,0,3,1.1),m(13.4,-8.5,0,1.5,0,3,1.1);for(let[h,w]of[[-13.85,0],[13.4,0],[-7.7,1]])for(let b of[-.75,.75])Ce=w,he(h+b,-8,h+b,-9);Ce=0;for(let h of[-1,1])he(h,8,h,8.5),he(h*5.25,3.05,h*4.75,3.05),he(h*5.25,4.95,h*4.75,4.95),he(h*.95,0,h*.95,-.65),he(-15,-4.8+h*.95,-16,-4.8+h*.95),he(15,.05+h*.95,16,.05+h*.95),he(-23+h*.95,1,-23+h*.95,1.5),he(18.6+h*.95,-1.75,18.6+h*.95,-2.25);for(let[h,w,b,T]of[[-1,1,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-16,-15,-5.75,-3.85],[15,16,-.9,1],[-23.95,-22.05,1,1.5],[17.65,19.55,-2.25,-1.75],[-14.6,-13.1,-9,-8],[12.65,14.15,-9,-8]])C(h,w,b,T,e);for(let[h,w]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.4],[-7.9,1.4],[12.3,1.4],[7.9,1.4],...[-27,-23,-19,19,23,27].map(b=>[b,1.4])])m(h,8.25,0,w,E.v0,E.v1,.58),y(h,8.3,0,w,E.v0,E.v1),Math.abs(h)>5&&A(h,7.86,0,w,E.v1,h<-15?t.curtainRed:h<0||h>15?t.curtain:t.curtainRed);for(let h of bt){let w=gt.at(h),b=Math.atan2(w.nx,w.nz);m(w.x-w.nx*.22,w.z-w.nz*.22,b,1.24,K.v0,K.v1,.56),y(w.x-w.nx*.24,w.z-w.nz*.24,b,1.24,K.v0,K.v1),A(w.x+w.nx*.16,w.z+w.nz*.16,b,1.24,K.v1,t.curtain)}{s=r.up,u(!0),m(0,8.25,0,1.6,0,3,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-7.7,-8.5,0,1.5,0,3,1.1);for(let[h,w,b,T]of[[-.8,.8,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-8.45,-6.95,-9,-8]])C(h,w,b,T,e);for(let h of[-1,1])he(h*.8,8,h*.8,8.5),he(h*5.25,3.05,h*4.75,3.05),he(h*5.25,4.95,h*4.75,4.95),he(h*.95,0,h*.95,-.65);for(let[h,w]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.3],[-7.9,1.3],[12.3,1.3],[7.9,1.3]])m(h,8.25,0,w,.8,3,.58),y(h,8.3,0,w,.8,3,2,3),Math.abs(h)>5&&A(h,7.86,0,w,3,h<0?t.curtain:t.curtainBlue);for(let h of bt){let w=ot.at(h),b=Math.atan2(w.nx,w.nz);m(w.x-w.nx*.22,w.z-w.nz*.22,b,1.24,.5,3,.56),y(w.x-w.nx*.24,w.z-w.nz*.24,b,1.24,.5,3,2,3),A(w.x+w.nx*.16,w.z+w.nz*.16,b,1.24,3,t.curtain)}u(!1),s=r.st,m(-10.8,-17.25,0,2.2,3.7,7.9,.58),y(-10.8,-17.3,0,2.2,3.7,7.9,3,5),s=r.gd;for(let h of[8.3,10.8,13.3])m(h,-17.25,0,1.8,.5,4,.58),y(h,-17.3,0,1.8,.5,4,2,4);for(let h of[-11.2,-14.7])for(let w of[6.35,15.25])m(w,h,Math.PI/2,2,.5,4,.58),y(w,h,Math.PI/2,2,.5,4,2,4);s=r.low}{let h=(T,_,B,F,V,j,et=0,W=e)=>{s=T;let O=e;e=W,Ce=et;let q=F==="x";m(_,B,q?0:Math.PI/2,V,W===ae+.06?-.065:0,3,j+.1);let $=W===ae+.06?.06:0;q?C(_-V/2,_+V/2,B-j/2,B+j/2,e,$):C(_-j/2,_+j/2,B-V/2,B+V/2,e,$);for(let X of[-V/2,V/2])q?he(_+X,B-j/2,_+X,B+j/2):he(_-j/2,B+X,_+j/2,B+X);e=O,Ce=0};h(r.pw,-30.5,-2.5,"z",1.9,1),h(r.pe,30.5,.7,"z",1.9,1),h(r.sw,-35.25,-5.25,"x",1.9,.5),h(r.se,35.25,-5.25,"x",1.9,.5),h(r.sw,-39.75,-7,"z",1.6,.5),h(r.se,39.75,-7,"z",1.6,.5),h(r.pw,-46.5,-5.25,"x",1.9,.5),h(r.pe,53,-5.25,"x",1.9,.5),h(r.sw,-39.75,-7,"z",1.6,.5,1,ae),h(r.se,35.25,-5.25,"x",1.9,.5,1,ae),h(r.sw,-30.75,-7,"z",1.6,.5,1,ae+.06),h(r.se,30.75,-7,"z",1.6,.5,1,ae+.06),h(r.up,-15.25,-6,"z",1.5,.5,1,ae+.06),h(r.up,15.25,2,"z",1.5,.5,1,ae+.06);for(let T of Object.values(dt))h(r.dn,T,-14.75,"x",1.9,.5,-1,Ie);h(r.dn,-30.75,-16.8,"z",1.9,.5,-1,Ie),h(r.dn,30.75,-16.8,"z",1.9,.5,-1,Ie),h(r.dn,0,-9,"z",1.9,.5,-1,Ie),h(r.mu,0,-18.25,"x",1.9,.5,-1,Ie),h(r.mu,-9.25,-19.9,"z",1.9,.5,-1,Ie),h(r.mu,9.25,-19.9,"z",1.9,.5,-1,Ie),h(r.mm,-24.75,-20,"z",1.9,.5,-1,Ie),h(r.dn,15.5,-9,"z",1.9,.5,-1,Ie);let w=(T,_,B,F,V,j,et,W,O=_t)=>{s=T;let q=e;e=O;let $=_==="s"||_==="n",X=_==="s"?8.25:_==="n"?-18.25:_==="w"?-56.25:56.25,lt=_==="s"||_==="e"?.05:-.05,Nt=$?0:Math.PI/2;$?m(B,X,Nt,F,V.v0,V.v1,.58):m(X,B,Nt,F,V.v0,V.v1,.58),$?y(B,X+lt,Nt,F,V.v0,V.v1,j,et):y(X+lt,B,Nt,F,V.v0,V.v1,j,et),W&&($?A(B,X-Math.sign(lt)*.39,Nt,F,V.v1,W):A(X-Math.sign(lt)*.39,B,Nt,F,V.v1,W)),e=q};for(let T of rt)w(r.pw,"s",T,1.7,U,2,7,t.curtainRed);for(let T of[-2,5])w(r.pw,"w",T,1.7,U,2,7,t.curtainRed);for(let T of[-52,-44])w(r.pw,"n",T,1.4,E,2,4,t.curtain);for(let T of[-14.5,-9.5])w(r.pw,"w",T,1.4,E,2,4,t.curtain);for(let T of tt)w(r.pe,"s",T,2.2,L,3,3),w(r.gm,"s",T,1.4,J,2,3,t.curtainBlue,ae);for(let T of[-2,5])w(r.pe,"e",T,2.2,L,3,3),w(r.gm,"e",T,1.4,J,2,3,t.curtainBlue,ae);for(let T of[44,52])w(r.pe,"n",T,1.7,mt,2,4);for(let T of[-14.5,-9.5])w(r.pe,"e",T,1.7,mt,2,4);w(r.sw,"n",-35.25,2.2,st,3,5),w(r.se,"n",35.25,2.2,st,3,5);let b=(T,_,B,F,V,j=t.ceil)=>{let et=ti[_];s=T,B&&s.floor(B,et.x0,et.x1,et.z0,et.z1,F),V&&s.floor(j,et.x0,et.x1,et.z0,et.z1,F+V,!1)};b(r.pw,"ball",t.parquet,_t,ui),b(r.pw,"book",t.parquet,_t,Sn),b(r.pe,"gym",t.parquet,_t,ui),b(r.pe,"pool",null,_t,Sn),b(r.ob,"obs",t.carpetDark,ae,or,t.stars),b(r.gm,"game",t.parquet,ae,or),b(r.sw,"wst",null,_t,ui),b(r.se,"est",null,_t,ui),b(r.dn,"tun",t.marble,Ie,li),b(r.dn,"safe",t.stone,Ie,li),b(r.dn,"sit",t.carpetDark,Ie,li),b(r.dn,"club",t.dark,Ie,li,t.dark),b(r.dn,"gar",t.concrete,Ie,li,t.concrete),b(r.mu,"mhall",t.parquet,Ie,li),b(r.mm,"mmod",t.carpetDark,Ie,li),b(r.mr,"mroad",t.stone,Ie,li),b(r.mt,"mtv",t.dark,Ie,li,t.dark);{let T=ti.pool,_=vi;s=r.pe;for(let[V,j,et,W]of[[T.x0,_.x0,T.z0,T.z1],[_.x1,T.x1,T.z0,T.z1],[_.x0,_.x1,T.z0,_.z0],[_.x0,_.x1,_.z1,T.z1]])s.floor(t.tile,V,j,et,W,_t);let B=_t-_.d,F=_.x0+4;s.quad(t.azure,[[_.x0,_t,_.z1],[F,B,_.z1],[F,B,_.z0],[_.x0,_t,_.z0]],[[0,0],[4,0],[4,8],[0,8]]),s.floor(t.azure,F,_.x1,_.z0,_.z1,B);for(let[V,j]of[[[_.x0,_.z0],[_.x1,_.z0]],[[_.x1,_.z0],[_.x1,_.z1]],[[_.x1,_.z1],[_.x0,_.z1]]])d(t.azure,new hs("x","x",V,j,1),B,_t,[]);for(let V of[_.z0-.15,_.z1+.15])s.slab(t.trim,(_.x0+_.x1)/2,_t,V,_.x1-_.x0+.6,.03,.3);s.slab(t.trim,_.x1+.15,_t,1.5,.3,.03,_.z1-_.z0);for(let V of[-.5,1.5,3.5])s.floor(t.navy,F,_.x1,V-.1,V+.1,B+.01);s.floor(t.pool,_.x0+.3,_.x1,_.z0,_.z1,_t-.12)}}s=r.low;function oe(h,w,b){s=w;let T=15,_=(h.z0-h.z1)/T,B=h.h/T,F=h.xa-h.x0,V=h.x0+F/2,j=h.x1-F/2,et=(h.x0+h.x1)/2,W=h.xb-h.xa;for(let Xt=0;Xt<T;Xt++){let Be=h.z0-_*(Xt+.5),Je=B*(Xt+1),Mn=h.h+B*(T-Xt),xe=_+.001;s.slab(t.trim,V,_t,Be,F,Je,xe),s.slab(t.red,V,_t+Je,Be,1.5,.012,xe),s.slab(t.trim,j,_t,Be,F,Mn,xe),s.slab(t.red,j,_t+Mn,Be,1.5,.012,xe)}let O=26,q=(h.z0-h.z1)/O,$=(_t-Ie)/O;for(let Xt=0;Xt<O;Xt++){let Be=h.z0-q*(Xt+.5),Je=_t-$*(Xt+1);s.slab(t.stone,et,Je-.3,Be,W,.3,q+.001),s.slab(t.red,et,Je,Be,1.7,.012,q+.001)}s.slab(t.stone,et,_t-.5,h.z0+.06,W,.494,.12),s.floor(t.marble,h.x0,h.x1,h.z0,h.zs,_t),s.box(t.trim,et,_t+h.h-.16,(h.zn+h.z1)/2,h.x1-h.x0,.3,h.z1-h.zn),s.floor(t.stone,h.x0,h.x1,h.zn,h.z1,_t+h.h),s.box(t.trim,et,ae-.13,(h.z0+h.zs)/2,h.x1-h.x0,.24,h.zs-h.z0),s.floor(t.stone,h.x0,h.x1,h.z0,h.zs,ae),s.floor(t.marble,h.x0,h.x1,h.zn,h.z1,Ie);let X=(Xt,Be,Je=[])=>d(t.wallTun,new hs("x","x",Xt,Be,1),Ie,_t,Je),lt=[{u0:0,u1:0,v0:Ie,v1:Ie+3}],Nt=(Xt,Be)=>(lt[0].u0=Math.abs(Xt-Be)-.95,lt[0].u1=lt[0].u0+1.9,lt);X([h.x0,h.zn],[h.x1,h.zn]),X([h.x0,h.z1],[h.x0,h.zn],b>0?Nt(-16.8,h.z1):[]),X([h.x1,h.zn],[h.x1,h.z1],b<0?Nt(-16.8,h.zn):[]),X([h.xa,h.z1],[h.x0,h.z1]),X([h.x1,h.z1],[h.xb,h.z1]),X([h.xa,h.z0],[h.xa,h.z1]),X([h.xb,h.z1],[h.xb,h.z0]);let ne=_t+h.h;Ti([h.xa,_t,h.z0],[h.xa,ne,h.z1]),Ti([h.xa,ne,h.z1],[h.xb,ne,h.z1]),Ti([h.xb,ne,h.z1],[h.xb,ae,h.z0]),Ti([h.xb,ae,h.z0],[h.x0,ae,h.z0]),Ce=2,Yn(h.xa,h.z0,h.xa,h.z1,_t,ne),Yn(h.xb,h.z0,h.xb,h.z1,ae,ne),Yn(h.xa,h.z1,h.xb,h.z1,ne),Ce=0,he(h.xb,h.z0,h.x1,h.z0),Ce=1,Yn(h.x0,h.z0,h.xb,h.z0,ae),Ce=-1,he(h.xa,h.z0,h.xa,h.z1),he(h.xb,h.z0,h.xb,h.z1),he(h.x0,h.z1,h.xa,h.z1),he(h.xb,h.z1,h.x1,h.z1),he(h.x0,h.zn,h.x1,h.zn);for(let Xt of[h.x0,h.x1])Xt===h.x0==b>0?(he(Xt,h.zn,Xt,-17.75),he(Xt,-15.85,Xt,h.z1)):he(Xt,h.zn,Xt,h.z1);Ce=0;let pe=b<0?It:Tt,Me=(Xt,Be,Je,Mn,xe)=>{let me=Xt===pe.n||Xt===pe.s?[Xt.uOf(Be,Xt.A[1]),Xt.uOf(Je,Xt.A[1])]:[Xt.uOf(Xt.A[0],Be),Xt.uOf(Xt.A[0],Je)];Xt.block.push({u0:Math.min(...me),u1:Math.max(...me),v0:Mn,v1:xe})};Me(pe.n,h.x0,h.x1,0,h.h+.06);for(let Xt=0;Xt<T;Xt++){let Be=h.z0-_*Xt;Me(pe.w,Be,Be-_,0,B*(Xt+1)+.06),Me(pe.e,Be,Be-_,0,h.h+B*(T-Xt)+.06)}for(let Xt of[pe.w,pe.e])Me(Xt,h.zn,h.z1,0,h.h+.06),Me(Xt,h.z0,h.zs,4.8,5.2);Me(pe.s,h.x0,h.x1,4.8,5.2)}for(let h of[-1,1])s.slab(t.wood,h*1.02,e,7.45,.07,3.05,.95),s.ball(t.gold,h*.95,e+1.1,7.1,.05,8);let Ht=ti;s.floor(t.marble,Ht.hall.x0,Ht.hall.x1,0,8,e),s.floor(t.parquet,Ht.gallery.x0,Ht.gallery.x1,-8,8,e),s.floor(t.parquet,Ht.library.x0,Ht.library.x1,-8,8,e),s=o;for(let h of["big","cab"])s.floor(t.parquet,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e);s=a,s.floor(t.parquet,16,30,-1.75,8,e),s.floor(t.carpetDark,16,30,-8,-2.25,e);for(let h of["big","cab","dining","cinema"])s=h==="big"||h==="cab"?o:a,s.floor(t.ceil,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e+i,!1);s=r.low;for(let h of["hall","gallery","library"])s.floor(t.ceil,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e+i,!1);u(!0),s=r.up;for(let[h,w]of[["uhall",t.parquet],["ugal",t.parquet],["ubed",t.carpetBed]])s.floor(w,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e),s.floor(t.ceil,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e+i,!1);u(!1),s=r.st,s.floor(t.marble,-15,-6.6,-17,-9,_t),s.floor(t.ceil,-15,-6.6,-17,-9,_t+9.1,!1),s=r.gd,s.floor(t.tile,6.6,15,-17,-9,_t),s.floor(t.ceil,6.6,15,-17,-9,_t+Sn,!1),s.floor(t.sky,7.8,13.8,-15.8,-10.2,_t+Sn-.05,!1);for(let h=0;h<=6;h++)s.box(t.trim,7.8+h,_t+Sn-.07,-13,.07,.1,5.7);for(let h of[-15.8,-13,-10.2])s.box(t.trim,10.8,_t+Sn-.07,h,6.1,.1,.07);s=r.low;let Qt=(h,w,b,T,_)=>{let B=new Kr(1,64);if(_){let F=B.attributes.position,V=B.attributes.uv;for(let j=0;j<F.count;j++)V.setXY(j,F.getX(j)*P.a*b,F.getY(j)*P.b*b)}B.scale(P.a*b,P.b*b,1),B.rotateX(T?-Math.PI/2:Math.PI/2),s.add(h,B,P.cx,w,P.cz)};Qt(t.parquet,e,1,!0,!0),Qt(t.ceil,e+i,1,!1),Qt(t.carpetOval,e+.015,.74,!0);{let h=new Dn(1,.02,6,64);h.scale(P.a*.62,P.b*.62,2),h.rotateX(Math.PI/2),s.add(t.trim,h,P.cx,e+i-.02,P.cz)}u(!0),s=r.up,Qt(t.parquet,e,1,!0,!0),Qt(t.ceil,e+i,1,!1),Qt(t.carpetOval,e+.015,.62,!0),u(!1),s=r.low,s.slab(t.redEdge,0,e,4,1.8,.012,7.7),s.slab(t.red,0,e,4,1.62,.02,7.7);let ee=(h,w,b=1)=>{let T=Ce===1?.85:1.5*Math.min(1,b),_=e+i-T;s.cyl(t.gold,h,_,w,.02,.02,T,6);for(let[B,F,V]of[[.62*b,10,-.08],[.36*b,6,.28]]){let j=new Dn(B,.022,6,36);j.rotateX(Math.PI/2),s.add(t.gold,j,h,_+V,w);for(let et=0;et<F;et++){let W=et/F*2*Math.PI,O=h+Math.cos(W)*B,q=w+Math.sin(W)*B;s.cyl(t.trim,O,_+V,q,.02,.02,.12,6),s.ball(t.bulb,O,_+V+.16,q,.042,8),et%2===0&&s.box(t.gold,h+Math.cos(W)*B/2,_+V,w+Math.sin(W)*B/2,B,.016,.016,-W)}}};ee(0,4),ee(0,-5.2),ee(10.1,1),s.floor(t.sky,-11.7,-8.55,-5.6,5.6,e+i-.05,!1);for(let h=0;h<=7;h++)s.box(t.trim,-10.125,e+i-.07,-5.6+11.2*h/7,3.3,.1,h%7?.06:.16);for(let h of[-11.7,-10.125,-8.55])s.box(t.trim,h,e+i-.07,0,h===-10.125?.06:.16,.1,11.3);let Jt=(h,w,b,T,_,B,F,V=0,j=.05)=>s.add(h,new Dl(_,B,F,2,j),w,b+B/2,T,V),jt=(h,w,b,T,_=0)=>{let B=new ln(b,T);B.rotateX(-Math.PI/2),s.add(t.shade,B,h,e+.028,w,_)},Z=(h,w,b,T,_)=>Ni.push([h-b/2,h+b/2,w-T/2,w+T/2],_),Ot=(h,w,b,T,_,B,F=.06)=>{for(let V of[-1,1])for(let j of[-1,1])s.slab(h,w+V*(T/2-F/2),e,b+j*(_/2-F/2),F,B,F)},wt=(h,w,b,T)=>{for(let _ of Fi){if(_.fy!==e||_ instanceof fs)continue;let B=_.uOf(h,w),F=(h-_.A[0])*_.n[0]+(w-_.A[1])*_.n[1];F>0&&F<b+.14&&B>-b&&B<_.L+b&&_.block.push({u0:B-b,u1:B+b,v0:0,v1:T})}};for(let h of[-3.6,1]){jt(-10.1,h,1.3,2.7),Jt(t.leather,-10.1,e+.36,h,.72,.14,2),Ot(t.wood,-10.1,h,.64,1.9,.37),Z(-10.1,h,.7,2,.5);for(let w of[-.5,.5])An(-10.1,h+w,null,.5,[-11.1,h+w])}for(let h of[-1,1]){let w=h*4.42,b=1.5;jt(w,b,1,1.9),s.slab(t.stone,w,e+.82,b,.5,.05,1.35),s.slab(t.gold,w,e+.74,b,.42,.08,1.25),Ot(t.gold,w,b,.42,1.25,.76,.05),Z(w,b,.5,1.35),wt(w,b,.34,1.62),wt(w,b,.74,.9),s.cyl(t.trim,w,e+.87,b,.08,.15,.3,14);for(let T=0;T<26;T++){let _=l()*6.28,B=l()*.24;s.ball(T%3?t.leaf2:t.flower,w+Math.cos(_)*B,e+1.24+l()*.26,b+Math.sin(_)*B,.05+l()*.035,6)}}let Rt=(h,w)=>{jt(h,w,1,1),s.cyl(t.pot,h,e,w,.2,.28,.46,14);for(let b=0;b<16;b++){let T=b*2.4,_=.1+l()*.34;s.ball(b%2?t.leaf:t.leaf2,h+Math.cos(T)*_,e+.75+l()*.95,w+Math.sin(T)*_,.17+l()*.09,7)}Te.push([h,w,.32]),wt(h,w,.71,1.96)};Rt(-14.4,7.3),Rt(-5.85,-7.4),Rt(4.2,7.3),Rt(-4.2,7.3);{jt(0,-9.6,2.9,1.9),s.slab(t.wood,0,e+.74,-9.6,2.15,.07,1.12);for(let w of[-1,1]){s.slab(t.wood,w*.76,e,-9.6,.56,.74,1);for(let b of[0,1,2])w>0&&b===2||(s.slab(t.wood,w*.76,e+.08+b*.21,-9.6-.5,.46,.18,.04),s.ball(t.gold,w*.76,e+.17+b*.21,-9.6-.53,.02,6))}s.slab(t.wood,0,e+.08,-9.6+.42,1,.66,.06);for(let w of[-.72,0,.72])s.slab(t.gold,w,e+.14,-9.6+(w?.505:.455),w?.4:.7,.46,.012),s.slab(t.wood,w,e+.16,-9.6+(w?.51:.46),w?.36:.66,.42,.014);Z(0,-9.6,2.15,1.12,.81),s.slab(t.leather,0,e+.81,-9.6-.05,.8,.008,.5),s.slab(t.paper,.06,e+.82,-9.6-.06,.24,.006,.32,.1),s.slab(t.navy,-.72,e+.81,-9.6,.2,.05,.28,.2),s.slab(t.red,-.72,e+.86,-9.6,.18,.04,.26,.05),s.cyl(t.gold,.8,e+.81,-9.6+.1,.09,.02,.3,12),s.cyl(t.green,.8,e+1.1,-9.6+.1,.19,.1,.16,16),jt(0,-9.6-1.15,1.2,1.2),Jt(t.leather,0,e+.42,-9.6-1.1,.66,.14,.62),Jt(t.leather,0,e+.5,-9.6-1.42,.64,.85,.14);for(let w of[-1,1])Jt(t.leather,w*.34,e+.5,-9.6-1.1,.09,.24,.5,0,.03);s.cyl(t.dark,0,e+.06,-9.6-1.1,.05,.05,.38,8),s.cyl(t.dark,0,e,-9.6-1.1,.32,.28,.06,10),Te.push([0,-9.6-1.1,.38]),An(0,-9.6-1.05,Math.PI,.56,[.95,-9.6-1.25]);for(let w of[-1,1]){let b=w*1.75,T=-5.6;jt(b,T,1.5,2.9),Jt(t.sofa,b,e+.1,T,.92,.34,2.15),Jt(t.sofa,b+w*.36,e+.3,T,.24,.56,2.15);for(let _ of[-1,1])Jt(t.sofa,b,e+.2,T+_*1,.9,.44,.2),Jt(t.sofa,b-w*.06,e+.4,T+_*.46,.64,.14,.88),Jt(t.cushion,b+w*.14,e+.52,T+_*.7,.14,.36,.36);Z(b,T,.95,2.2,.54);for(let _ of[-.46,.46])An(b-w*.08,T+_,w*Math.PI/2,.54,[b-w*.82,T+_])}jt(0,-5.6,1.4,1.9),s.slab(t.wood,0,e+.4,-5.6,.85,.05,1.35),Ot(t.wood,0,-5.6,.78,1.26,.4),s.cyl(t.trim,0,e+.45,-5.6,.14,.2,.08,16);for(let w=0;w<9;w++)s.ball(t.flower2,(l()-.5)*.26,e+.56+l()*.05,-5.6+(l()-.5)*.26,.055,7);Z(0,-5.6,.85,1.35,.45)}let Wt=(h,w,b,T,_=!0)=>{let B=Math.cos(b),F=Math.sin(b),V=(et,W,O,q,$,X,lt)=>s.slab(et,h+W*B+q*F,e+O,w-W*F+q*B,$,X,lt,b);V(T,0,.42,0,.48,.07,.46),V(t.wood,0,.38,0,.5,.05,.48),V(T,0,.56,.215,.4,.46,.05);for(let et of[-1,1])V(t.wood,et*.22,0,.22,.045,1.08,.045),V(t.wood,et*.22,0,-.2,.045,.4,.045);V(t.wood,0,1.04,.22,.5,.07,.05),Te.push([h,w,.24],.49);let j=_?1:-1;An(h,w,b,.49,[h+F*.8*j,w+B*.8*j])};s=o;{ee(-19.6,-3.5,1.15),ee(-26.4,-3.5,1.15);let h=new ln(6.4,9.6);h.rotateX(-Math.PI/2),h.rotateY(Math.PI/2),s.add(t.rug,h,-23,e+.014,-3.5);for(let B of[-20.4,-25.6]){jt(B,-3.5,1.3,2.7),Jt(t.cushion,B,e+.36,-3.5,.72,.14,2),Ot(t.gold,B,-3.5,.64,1.9,.37),Z(B,-3.5,.7,2,.5);for(let F of[-.5,.5])An(B,-3.5+F,null,.5,[B+(B<-23?.95:-.95),-3.5+F])}let w=-28,b=-6.1,T=new Li;T.moveTo(-.75,.75),T.lineTo(.75,.75),T.lineTo(.75,-.1),T.bezierCurveTo(.75,-.7,.15,-.55,.05,-1.1),T.bezierCurveTo(-.05,-1.45,-.75,-1.4,-.75,-.9),T.closePath();let _=new Ps(T,{depth:.28,bevelEnabled:!1,curveSegments:10});_.rotateX(Math.PI/2),s.add(t.dark,_,w,e+1,b,0),jt(w,b,2.4,3);for(let[B,F]of[[-.62,.6],[.62,.6],[-.4,-1]])s.cyl(t.dark,w+B,e,b+F,.04,.06,.74,8);s.slab(t.dark,w,e+.78,b+.86,1.5,.1,.26),s.slab(t.paper,w,e+.88,b+.87,1.3,.015,.2);for(let B=0;B<24;B++)[2,6,9,13,16,20].includes(B)||s.slab(t.dark,w-.62+B*.054,e+.892,b+.82,.022,.014,.11);s.slab(t.paper,w,e+1.02,b+.45,.5,.3,.02),s.slab(t.leather,w,e+.44,b+1.5,.8,.08,.36),Ot(t.dark,w,b+1.5,.74,.3,.44,.05),Z(w,b-.15,1.55,2.2),Te.push([w,b+1.5,.26],.5),An(w,b+1.5,0,.5,[w,b+2.35]),Rt(-29.4,.4),Rt(-16.6,.4),Rt(-16.6,-7.4)}{ee(-23,4.75,1.1);let h=-23,w=4.75;jt(h,w,8.4,3.2);let b=new Pe(1,1,.08,40);b.scale(3.6,1,.95),s.add(t.wood,b,h,e+.76,w);let T=new Pe(1,1,.03,40);T.scale(3.45,1,.82),s.add(t.leather,T,h,e+.805,w);for(let _ of[-1.9,0,1.9])s.slab(t.wood,h+_,e,w,.5,.72,.7);for(let[_,B]of[[-3,.5],[-2,.72],[-1,.85],[0,.88],[1,.85],[2,.72],[3,.5]])Ni.push([h+_-.5,h+_+.5,w-B,w+B],.82);for(let _ of[-2.4,-1.2,0,1.2,2.4])for(let B of[-1,1])Wt(h+_,w+B*(1.28-Math.abs(_)*.09),B>0?0:Math.PI,t.leather),s.slab(t.paper,h+_,e+.82,w+B*.5,.22,.006,.3);Wt(h-4.05,w,-Math.PI/2,t.red),Wt(h+4.05,w,Math.PI/2,t.red);for(let _ of[-1.7,1.7])s.cyl(t.gold,h+_,e+.82,w,.09,.02,.3,12),s.cyl(t.green,h+_,e+1.1,w,.19,.1,.16,14);Rt(-29.4,7.3),Rt(-16.6,2.1)}s=a;{ee(19.6,3.1),ee(26.4,3.1);let h=23,w=3.4,b=new ln(4.6,10.6);b.rotateX(-Math.PI/2),b.rotateY(Math.PI/2),s.add(t.rug,b,h,e+.014,w),jt(h,w,9,2.6),s.slab(t.trim,h,e+.3,w,7.4,.44,1.36),s.slab(t.trim,h,e+.74,w,7.5,.04,1.46),Ot(t.wood,h,w,7.1,1.1,.4,.1),Z(h,w,7.5,1.46,.78);for(let T of[-3,-1.8,-.6,.6,1.8,3])for(let _ of[-1,1])Wt(h+T,w+_*1.12,_>0?0:Math.PI,t.curtainRed),s.cyl(t.paper,h+T,e+.78,w+_*.5,.12,.14,.015,16),s.cyl(t.gold,h+T+.2,e+.78,w+_*.3,.035,.045,.13,8);Wt(h-4.15,w,-Math.PI/2,t.curtainRed),Wt(h+4.15,w,Math.PI/2,t.curtainRed);for(let T of[-2.4,0,2.4]){s.cyl(t.gold,h+T,e+.78,w,.08,.025,.34,10);for(let _ of[-.14,0,.14])s.cyl(t.trim,h+T+_,e+1.12,w,.014,.014,.16,6),s.ball(t.bulb,h+T+_,e+1.3,w,.024,6);if(s.box(t.gold,h+T,e+1.12,w,.32,.02,.03),T)for(let _=0;_<8;_++)s.ball(_%2?t.flower2:t.leaf2,h+T-1.2*Math.sign(T)+(l()-.5)*.3,e+.88+l()*.1,w+(l()-.5)*.3,.07,6)}Rt(29.4,7.3),Rt(16.6,7.3),Rt(29.4,-1.1)}{St.e.block.push({u0:St.e.L/2-2.4,u1:St.e.L/2+2.4,v0:1,v1:4.05});let h=St.e,w=h.L/2,b=h.at(w-2.35),T=h.at(w+2.35),_=et=>[et.x+et.nx*.006,et.z+et.nz*.006],[B,F]=_(b),[V,j]=_(T);s.quad(t.paper,[[B,e+1.05,F],[V,e+1.05,j],[V,e+4,j],[B,e+4,F]]);for(let et of[20.6,22.9,25.2])for(let W of[-1.65,-.55,.55,1.65]){let O=-5.12+W;s.slab(t.red,et,e+.16,O,.66,.3,.74),s.slab(t.red,et-.32,e+.3,O,.16,.8,.74);for(let q of[-1,1])s.slab(t.dark,et-.02,e+.1,O+q*.46,.7,.56,.12);An(et+.02,O,-Math.PI/2,.48,[et+.85,O])}for(let et of[20.6,22.9,25.2])Z(et-.05,-5.12,.85,4.5,.48),jt(et,-5.12,1.6,5.4);for(let et of[19,27.4])for(let W of[-7.9,-2.35]){let O=W<-5?1:-1;if(!(et<20&&O<0)){s.box(t.gold,et,e+2.5,W+O*.06,.16,.34,.1);{let q=O>0?St.n:St.s,$=q.uOf(et,q.A[1]);q.block.push({u0:$-.12,u1:$+.12,v0:2.28,v1:2.86})}s.ball(t.bulb,et,e+2.76,W+O*.12,.07,10)}}}s=r.low;let _e=[],Oe,dn=["#6d2a26","#274336","#2b3b58","#7a5a2c","#3c2a22","#8b7a5a","#4b2f49","#a08a5c","#5a2020","#1f3a40"];function zn(h,w,b,T){let _=Math.cos(T),B=Math.sin(T),F=(q,$)=>[h+q*_+$*B,w-q*B+$*_],V=.4,j=3.25,et=(q,$,X,lt,Nt,ne,pe)=>{let[Me,Xt]=F($,lt);s.slab(q,Me,e+X,Xt,Nt,ne,pe,T)};et(t.wood,0,0,.03,b,j,.05);for(let q of[-1,1])et(t.wood,q*(b/2-.03),0,V/2,.07,j,V);et(t.wood,0,j,V/2,b+.1,.12,V+.1),et(t.wood,0,0,V/2,b,.5,V+.04);for(let q=0;q<7;q++){let $=.52+q*.39;et(t.wood,0,$-.02,V/2,b-.1,.03,V-.02);let X=-b/2+.09;for(;X<b/2-.11;){let lt=.028+l()*.034,Nt=.22+l()*.1;if(l()<.05){X+=.09;continue}let[ne,pe]=F(X+lt/2,V-.13);_e.push([ne,e+$+.012+Nt/2,pe,lt*.94,Nt,.2,T,dn[l()*dn.length|0]]),X+=lt}}let[W,O]=[F(-b/2,0),F(b/2,V+.03)];Ni.push([Math.min(W[0],O[0]),Math.max(W[0],O[0]),Math.min(W[1],O[1]),Math.max(W[1],O[1])])}for(let h of[-6.35,-3.15,3.25,6.1])zn(15,h,h>6?2.45:3.15,-Math.PI/2);for(let h of[-4.75,4.85])s.slab(t.wood,14.84,e,h,.34,3.3,.09);S.e.block.push({u0:0,u1:S.e.L,v0:0,v1:3.5}),zn(6.95,-8,2.9,0);{let h=S.n.uOf(6.95,-8);S.n.block.push({u0:h-1.6,u1:h+1.6,v0:0,v1:3.5})}zn(11.88,-8,.95,0);{let h=S.n.uOf(11.88,-8);S.n.block.push({u0:h-.55,u1:h+.55,v0:0,v1:3.5})}{for(let T of[-1,1])s.slab(t.trim,10+T*.82,e,-8+.2,.34,1.2,.4);s.slab(t.trim,10,e+1.02,-8+.2,1.98,.24,.4),s.slab(t.stone,10,e+1.26,-8+.24,2.2,.07,.52),s.slab(t.dark,10,e,-8+.03,1.32,1.04,.05),s.slab(t.stone,10,e,-8+.5,2.1,.04,1);for(let[T,_]of[[-.12,.3],[.14,-.25],[0,.05]]){let B=new Pe(.055,.055,.7,8);B.rotateZ(Math.PI/2),s.add(t.trunk,B,10+T,e+.1+Math.abs(_)*.3,-8+.2,_)}for(let T=0;T<7;T++)s.add(t.fire,new cs(.05+l()*.05,.2+l()*.22,6),10+(l()-.5)*.5,e+.3,-8+.18);s.cyl(t.gold,10-.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10-.85,e+1.59,-8+.25,.018,.018,.16,6),s.cyl(t.gold,10+.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10+.85,e+1.59,-8+.25,.018,.018,.16,6),Ni.push([10-1.1,10+1.1,-8,-8+.55]);let b=S.n.uOf(10,-8);S.n.block.push({u0:b-1.15,u1:b+1.15,v0:0,v1:1.5})}{let h=new ln(4.2,6.2);h.rotateX(-Math.PI/2),s.add(t.rug,h,10.1,e+.014,-2.2);for(let w of[-1,1]){let b=10.1+w*1.35,T=-4.6,_=-w*.5;jt(b,T,1.5,1.5);let B=Math.cos(_),F=Math.sin(_),V=(et,W)=>[b+et*B+W*F,T-et*F+W*B],j=(et,W,O,q,$,X)=>{let[lt,Nt]=V(et,W);Jt(t.leather,lt,e+O,Nt,q,$,X,_,.06)};j(0,0,.14,.8,.3,.8),j(0,.36,.3,.8,.75,.18),j(-.36,0,.3,.16,.36,.78),j(.36,0,.3,.16,.36,.78),Te.push([b,T,.5],.46),An(b,T,_,.46)}jt(10.1,-.6,2.8,1.8),s.slab(t.wood,10.1,e+.73,-.6,2.1,.06,1.05),Ot(t.wood,10.1,-.6,1.95,.92,.73,.09),Z(10.1,-.6,2.1,1.05,.79),s.slab(t.navy,9.6,e+.79,-.6,.26,.06,.34,.3),s.slab(t.red,9.62,e+.85,-.6,.24,.05,.32,.1),s.slab(t.paper,10.2,e+.79,-.55,.42,.02,.3,-.1),s.cyl(t.gold,10.9,e+.79,-.6,.09,.02,.3,12),s.cyl(t.green,10.9,e+1.08,-.6,.19,.1,.16,16),s.cyl(t.wood,7.4,e,-4.9,.26,.05,.5,12);{let w=new Dn(.42,.025,6,32);w.rotateX(Math.PI/2),s.add(t.wood,w,7.4,e+.86,-4.9)}for(let w of[0,1,2])s.cyl(t.wood,7.4+Math.cos(w*2.09)*.4,e,-4.9+Math.sin(w*2.09)*.4,.02,.02,.86,6);s.ball(t.globe,7.4,e+.88,-4.9,.36,26),jt(7.4,-4.9,1.3,1.3),Te.push([7.4,-4.9,.44])}let ke=h=>{let w=new pl(new Ne(1,1,1),new Di,h.length),b=new De,T=new xi,_=new jn,B=new Ee;return h.forEach((F,V)=>{_.set(0,F[6],0),b.compose(new Y(F[0],F[1],F[2]),T.setFromEuler(_),new Y(F[3],F[4],F[5])),w.setMatrixAt(V,b),w.setColorAt(V,B.set(F[7]))}),w.computeBoundingSphere(),w};Oe=ke(_e),_e.length=0;let wn=(h,w,b,T,_=.72,B=t.wood)=>{jt(h,w,b+.6,T+.6),s.slab(B,h,e+_-.05,w,b,.05,T),Ot(B,h,w,b-.1,T-.1,_-.05),Z(h,w,b,T,_)},$n=(h,w,b,T=t.flower,_=t.flower2)=>{s.cyl(t.trim,h,w,b,.07,.11,.24,12);for(let B=0;B<14;B++){let F=l()*6.28,V=l()*.17;s.ball(B%3?B%2?T:_:t.leaf2,h+Math.cos(F)*V,w+.32+l()*.18,b+Math.sin(F)*V,.045+l()*.025,6)}},di=(h,w,b,T,_,B=t.cushion)=>{let F=Math.cos(b),V=Math.sin(b),j=(O,q,$,X,lt,Nt,ne,pe=.05)=>Jt(O,h+q*F+$*V,e+X,w-q*V+$*F,lt,Nt,ne,b,pe);jt(h,w,T+.7,1.6,b),j(_,0,0,.1,T,.34,.9),j(_,0,.36,.3,T,.56,.22);for(let O of[-1,1])j(_,O*(T/2-.08),0,.2,.2,.44,.9),j(_,O*T*.23,-.05,.4,T*.42,.14,.62),j(B,O*T*.34,.16,.52,.34,.34,.13);let et=Math.abs(F)*T/2+Math.abs(V)*.45,W=Math.abs(V)*T/2+Math.abs(F)*.45;Z(h,w,et*2,W*2,.54);for(let O of[-1,1]){let q=h+O*T*.23*F,$=w-O*T*.23*V;An(q,$,b,.54,[q-V*.95,$-F*.95])}},Vi=(h,w,b,T)=>{let _=Math.cos(b),B=Math.sin(b),F=(V,j,et,W,O,q)=>Jt(T,h+V*_+j*B,e+et,w-V*B+j*_,W,O,q,b,.06);jt(h,w,1.5,1.5),F(0,0,.14,.8,.3,.8),F(0,.36,.3,.8,.75,.18),F(-.36,0,.3,.16,.36,.78),F(.36,0,.3,.16,.36,.78),Te.push([h,w,.5],.46),An(h,w,b,.46)},Ei=(h,w,b,T)=>{let _=new ln(b,T);_.rotateX(-Math.PI/2),s.add(t.rug,_,h,e+.014,w)},Ti=(h,w)=>{let b=w[0]-h[0],T=w[1]-h[1],_=w[2]-h[2],B=Math.hypot(b,_),F=Math.hypot(B,T);for(let[j,et,W]of[[1,.09,t.wood],[.12,.05,t.trim]]){let O=new Ne(F+.05,j>.5?.07:.05,et);O.rotateZ(Math.atan2(T,B)),O.rotateY(Math.atan2(-_,b)),s.add(W,O,(h[0]+w[0])/2,(h[1]+w[1])/2+j,(h[2]+w[2])/2)}let V=Math.round(B/.24);for(let j=1;j<V;j++){let et=j/V;s.box(t.trim,h[0]+b*et,h[1]+T*et+.55,h[2]+_*et,.035,.9,.035)}for(let j of[h,w])s.slab(t.trim,j[0],j[1],j[2],.13,1.08,.13),s.ball(t.gold,j[0],j[1]+1.15,j[2],.075,10)};{s=r.st;let h=15,w=(ci.z0-ci.z1)/h,b=ci.h/h,T=2.4;for(let B=0;B<h;B++){let F=ci.z0-w*(B+.5),V=b*(B+1),j=ci.h+b*(h-B),et=w+.001;s.slab(t.trim,-13.8,_t,F,T,V,et),s.slab(t.red,-13.8,_t+V,F,1.5,.012,et),s.slab(t.trim,-7.8,_t,F,T,j-b*0,et),s.slab(t.red,-7.8,_t+j,F,1.5,.012,et)}s.slab(t.trim,-10.8,_t,-16,8.4,ci.h-.02,2),s.floor(t.stone,-15,-6.6,-17,-15,_t+ci.h),s.box(t.trim,-10.8,ae-.13,-9.8,8.4,.24,1.6),s.floor(t.stone,-15,-6.6,-10.6,-9,ae);{let B=(F,V,j,et,W)=>{let O=F===Pt.n||F===Pt.s?[F.uOf(V,F.A[1]),F.uOf(j,F.A[1])]:[F.uOf(F.A[0],V),F.uOf(F.A[0],j)];F.block.push({u0:Math.min(...O),u1:Math.max(...O),v0:et,v1:W})};B(Pt.n,-15,-6.6,0,ci.h+.06);for(let F=0;F<h;F++){let V=ci.z0-w*F;B(Pt.w,V,V-w,0,b*(F+1)+.06),B(Pt.e,V,V-w,0,ci.h+b*(h-F)+.06)}for(let F of[Pt.w,Pt.e])B(F,-17,-15,0,ci.h+.06),B(F,-10.65,-9,4.8,5.2);B(Pt.s,-15,-6.6,4.8,5.2),B(Pt.w,-10.7,-10.5,4.8,6.3)}let _=_t+ci.h;Ti([-12.6,_t,-10.6],[-12.6,_,-15]),Ti([-12.6,_,-15],[-9,_,-15]),Ti([-9,_,-15],[-9,ae,-10.6]),Ti([-9,ae,-10.6],[-15,ae,-10.6]),Ce=2,Yn(-12.6,-10.6,-12.6,-15,_t,_),Yn(-9,-10.6,-9,-15,ae,_),Yn(-12.6,-15,-9,-15,_),Ce=0,he(-9,-10.6,-6.6,-10.6),Ce=1,Yn(-15,-10.6,-9,-10.6,ae),Ce=0,jt(-10.8,-14,1.6,1.6),s.slab(t.stone,-10.8,_t,-14.2,.8,.9,.8),$n(-10.8,_t+.9,-14.2),Z(-10.8,-14.2,.8,.8);{let B=e;e=ae-.1,ee(-10.8,-13,1.35),e=B}}{s=r.gd;let h=(w,b,T)=>{jt(w,b,1.5,1.5),s.cyl(t.pot,w,e,b,.32,.42,.55,14),s.cyl(t.trunk,w,e+.5,b,.07,.05,1.7*T,7);for(let _=0;_<11;_++){let B=_*2.4,F=new cs(.16,1.25,4);F.scale(1,1,.25),F.translate(0,.62,0),F.rotateX(1.05+_%3*.28),s.add(_%2?t.leaf:t.leaf2,F,w,e+.5+1.7*T,b,B)}Te.push([w,b,.45]),wt(w,b,1.3,3)};h(7.5,-16.2,1),h(14.1,-16.2,1.1),h(7.5,-9.9,.9),h(7.4,-13,.8),h(14.2,-13,.9),s.cyl(t.stone,10.8,e,-13,1.25,1.25,.45,28),s.cyl(t.water,10.8,e+.36,-13,1.08,1.08,.12,28),s.cyl(t.stone,10.8,e+.4,-13,.16,.12,.75,12),s.cyl(t.stone,10.8,e+1.1,-13,.15,.5,.12,18),s.cyl(t.water,10.8,e+1.19,-13,.45,.45,.05,18),Te.push([10.8,-13,1.25]);for(let[w,b,T]of[[10.8,-16.1,Math.PI],[10.6,-9.85,0]]){s.slab(t.wood,w,e+.4,b,1.7,.07,.46);for(let _ of[-.7,.7])s.slab(t.dark,w+_,e,b,.07,.4,.4);Z(w,b,1.7,.46,.48);for(let _ of[-.42,.42])An(w+_,b,T,.48)}for(let[w,b]of[[9.2,-16.4],[12.5,-16.4],[14.4,-14.9],[14.4,-11.3],[7.2,-11.4],[7.2,-14.7]]){s.cyl(t.pot,w,e,b,.16,.22,.3,10);for(let T=0;T<9;T++){let _=T*2.4,B=.05+l()*.2;s.ball(T%3?t.leaf2:T%2?t.flower:t.flower2,w+Math.cos(_)*B,e+.4+l()*.28,b+Math.sin(_)*B,.09+l()*.05,6)}Te.push([w,b,.25])}}u(!0),s=r.up,ee(0,4,.95),Ei(0,4,3.4,5.4),jt(0,4,1.7,1.7),s.cyl(t.wood,0,e+.7,4,.62,.62,.05,28),s.cyl(t.wood,0,e,4,.3,.07,.7,12),Te.push([0,4,.62],.75),$n(0,e+.75,4,t.flower2,t.flower),di(-3.95,1.45,-Math.PI/2,2,t.navy),di(3.95,1.45,Math.PI/2,2,t.navy),Rt(4.25,7.4),Rt(-4.25,7.4);{ee(-10.1,-3.6,.95),ee(-10.1,3.6,.95);for(let h of[-2.6,1.6]){jt(-10.1,h,1.3,2.7),Jt(t.curtainRed,-10.1,e+.36,h,.72,.14,2),Ot(t.gold,-10.1,h,.64,1.9,.37),Z(-10.1,h,.7,2,.5);for(let w of[-.5,.5])An(-10.1,h+w,null,.5,[-11.1,h+w])}Rt(-14.4,7.3),Rt(-14.4,-7.3),Rt(-5.9,7.3),Rt(-9.5,-7.4)}{ee(10.1,0,.95),Ei(9.6,-1.2,5,7);let h=13.5,w=-4;jt(h,w,3.6,3.2),s.slab(t.wood,h,e,w,2.5,.34,2.1),Jt(t.sofa,h,e+.32,w,2.42,.3,2.02,0,.08),Jt(t.curtainBlue,h-.45,e+.36,w,1.5,.3,2.08,0,.07);for(let b of[-.5,.5])Jt(t.paper,h+.85,e+.6,w+b,.5,.16,.8,0,.07);s.slab(t.wood,h+1.28,e,w,.1,1.35,2.1);for(let b of[-1.2,1.24])for(let T of[-1.02,1.02])s.slab(t.wood,h+b,e,w+T,.08,2.5,.08);s.slab(t.curtainBlue,h,e+2.46,w,2.62,.1,2.22);for(let b of[-1.08,1.08])s.slab(t.gold,h,e+2.4,w+b,2.6,.06,.04);s.slab(t.gold,h-1.3,e+2.4,w,.04,.06,2.2),Z(h,w,2.6,2.2),An(h-.5,w,Math.PI/2,.62,[h-1.75,w]),k.e.block.push({u0:k.e.uOf(15,w-1.2),u1:k.e.uOf(15,w+1.2),v0:0,v1:2.7});for(let b of[-1.65,1.65])wn(14.6,w+b,.55,.55,.6),s.cyl(t.gold,14.6,e+.6,w+b,.08,.02,.28,10),s.cyl(t.paper,14.6,e+.86,w+b,.16,.1,.2,14);wn(10.1,6.7,1.7,.75,.74),s.slab(t.paper,10.1,e+.74,6.6,.3,.008,.22,.2),s.cyl(t.gold,10.75,e+.74,6.8,.08,.02,.26,10),s.cyl(t.green,10.75,e+.98,6.8,.17,.09,.15,14),Wt(10.1,5.95,Math.PI,t.curtainBlue),Vi(7,-5.6,-2.4,t.cushion),Vi(7,-2.9,-.75,t.cushion),wn(6.2,-4.2,.6,.6,.5);{let b=k.n,T=b.uOf(9.8,-8);s.slab(t.wood,9.8,e,-7.7,2.2,2.4,.6);for(let _ of[-.55,.55])s.slab(t.trim,9.8+_,e+.1,-7.39,1,2.15,.03),s.ball(t.gold,9.8+_*.12,e+1.2,-7.35,.035,8);Ni.push([8.7,10.9,-8,-7.38]),b.block.push({u0:T-1.2,u1:T+1.2,v0:0,v1:2.5})}Rt(14.4,7.3),Rt(5.95,7.3)}ee(0,-6,.95),di(-2.6,-6.6,-Math.PI/2,2.1,t.curtain,t.paper),di(2.6,-6.6,Math.PI/2,2.1,t.curtain,t.paper),jt(0,-6.6,1.7,1.7),s.cyl(t.trim,0,e+.46,-6.6,.6,.6,.04,28),s.cyl(t.gold,0,e,-6.6,.26,.06,.46,12),Te.push([0,-6.6,.6],.5),$n(0,e+.5,-6.6,t.flower2,t.paper),Vi(-1.25,-9.7,Math.PI+.45,t.sofa),Vi(1.25,-9.7,Math.PI-.45,t.sofa),u(!1),s=r.low,s=r.ext;let ie=15.5,we=8.5,ge=-8.5,ks=4.86,sn=(h,w,b=[],T=Qe)=>{let _=new hs("x","x",h,w,1),B=b.map(([F,V,j,et])=>{let W=Math.abs(_.d[0])>.5?_.uOf(F,h[1]):_.uOf(h[0],F);return{u0:W-V/2,u1:W+V/2,v0:j+_t,v1:et+_t}});d(t.plinth,_,0,_t,B),d(t.facade,_,_t,T,B),p(t.trim,_,_t-.06,.14,.1,B.filter(F=>F.v0<=_t+.01),0),T===Qe&&p(t.trim,_,_t+4.55,.16,.1,[],0),p(t.trim,_,T-.75,.2,.16,[],0),p(t.trim,_,T-.3,.16,.42,[],0),p(t.trim,_,T-.14,.16,.62,[],0);for(let F=.3;F<_.L;F+=.52){let V=_.at(F);s.box(t.trim,V.x+V.nx*.2,T-.39,V.z+V.nz*.2,.2,.16,.26,Math.atan2(V.nx,V.nz))}return _},uc=[[0,2,0,3.1],...[-12.3,-7.9,7.9,12.3].map(h=>[h,1.4,E.v0,E.v1]),[-3.3,1.1,E.v0,E.v1],[3.3,1.1,E.v0,E.v1],[0,1.6,5.1,8.1],...[-12.3,-7.9,7.9,12.3].map(h=>[h,1.3,5.9,8.1]),[-3.3,1.1,5.9,8.1],[3.3,1.1,5.9,8.1]];sn([-ie,we],[ie,we],uc),sn([ie,we],[ie,ge],[[.05,1.9,0,3],[2,1.5,5.1,8.1]]),sn([-ie,ge],[-ie,we],[[-4.8,1.9,0,3],[-6,1.5,5.1,8.1]]);for(let h of[-1,1]){let w=h*30.5,b=[19,23,27].map(T=>[h*T,1.4,E.v0,E.v1]);h>0?sn([ie,we],[w,we],b,c):sn([w,we],[-ie,we],b,c),h>0?sn([w,ge],[ie,ge],[],c):sn([-ie,ge],[w,ge],[],c),s.floor(t.roof,Math.min(h*ie,w),Math.max(h*ie,w),ge,we,c+.02);for(let T of[we-.15,ge+.15]){s.box(t.trim,h*23,c+.1,T,15,.2,.3),s.box(t.trim,h*23,c+.98,T,15,.1,.34);for(let _=0;_<=30;_++)_%6?s.cyl(t.trim,h*(15.6+_*.493),c+.2,T,.07,.05,.74,6):s.slab(t.trim,h*(15.6+_*.493),c+.2,T,.3,.74,.3)}for(let T of[19,23,27])v(h*T,_t+E.v0,ge-.02,Math.PI,1.4,2.7);he(h*ie,we,w,we),he(w,ge,h*ie,ge),s.slab(t.hedge,h*23,0,9.4,12.4,.7,.9),Ni.push(h>0?[16.8,29.2,8.5,9.9]:[-29.2,-16.8,8.5,9.9],.7)}sn([ie,ge],[ks,ge],[[13.4,1.5,0,3]]),sn([-ks,ge],[-ie,ge],[[-13.85,1.5,0,3],[-7.7,1.5,5.1,8.1]]);{sn([-ie,-17.5],[-ie,ge]),sn([-6.1,-17.5],[-ie,-17.5],[[-10.8,2.2,3.7,7.9]]),sn([-6.1,ge],[-6.1,-17.5]),s.floor(t.roof,-ie,-6.1,-17.5,ge,Qe+.02);let w=[-11.2,-14.7].map(b=>[b,2,.5,4]);sn([ie,-17.5],[6.1,-17.5],[8.3,10.8,13.3].map(b=>[b,1.8,.5,4]),c),sn([ie,ge],[ie,-17.5],w,c),sn([6.1,-17.5],[6.1,ge],w,c),s.floor(t.roof,6.1,ie,-17.5,ge,c+.02),s.box(t.trim,10.8,c+.3,-17.5+.15,9.4,.5,.24);for(let b of[6.25,ie-.15])s.box(t.trim,b,c+.3,-13,.24,.5,9);Ce=0,he(-ie,-17.5,-ie,ge),he(-ie,-17.5,-6.1,-17.5),he(-6.1,-17.5,-6.1,ge),he(6.1,-17.5,6.1,ge),he(6.1,-17.5,ie,-17.5),he(ie,-17.5,ie,ge);for(let b of[-9.5,-15.6])v(-6.08,_t+1,b,Math.PI/2,1.1,2.4);for(let b of[-10.5,-13,-15.5])v(-ie-.02,_t+5.9,b,-Math.PI/2,1.1,2.1)}let I=0,at=0;for(let h=0;h<gt.L;h+=.02){let w=gt.at(h);w.z-w.nz*.45<ge&&(I||(I=h),at=h)}{let h=[...gt.open.filter(T=>T.v0>.1).map(T=>({...T,v0:T.v0+_t,v1:T.v1+_t})),...ot.open.filter(T=>T.v0>.1).map(T=>({...T,v0:T.v0+ae,v1:T.v1+ae}))];d(t.plinth,gt,0,_t,h,-.45,!0,I,at),d(t.facade,gt,_t,Qe,h,-.45,!0,I,at);let w=28;for(let T=0;T<w;T++){let _=gt.at(I+(at-I)*T/w),B=gt.at(I+(at-I)*(T+1)/w),F=lt=>[lt.x-lt.nx*.45,lt.z-lt.nz*.45],V=F(_),j=F(B),et=Math.hypot(j[0]-V[0],j[1]-V[1])+.1,W=-(_.nx+B.nx)/2,O=-(_.nz+B.nz)/2,q=Math.atan2(W,O),$=(V[0]+j[0])/2,X=(V[1]+j[1])/2;for(let[lt,Nt,ne]of[[_t-.06,.14,.1],[_t+4.55,.16,.1],[Qe-.75,.2,.16],[Qe-.3,.16,.42],[Qe-.14,.16,.62]])s.box(t.trim,$+W*ne/2,lt+Nt/2,X+O*ne/2,et+ne*.12,Nt,ne,q);s.box(t.trim,$-W*.1,Qe+.94,X-O*.1,et,.14,.3,q),s.box(t.trim,$-W*.1,Qe+.1,X-O*.1,et,.2,.3,q);for(let lt of[-.25,.25])s.cyl(t.trim,$-W*.1+O*lt*et,Qe+.2,X-O*.1-W*lt*et,.06,.06,.68,6);T&&he(V[0],V[1],j[0],j[1])}let b=new Kr(1,48);b.scale(P.a+.4,P.b+.4,1),b.rotateX(-Math.PI/2),s.add(t.roof,b,P.cx,Qe+.02,P.cz)}for(let h of[7.9,12.3])v(h,_t+5.95,ge-.02,Math.PI,1.3,2.1);for(let h of[-6,-2,2,6])for(let w of[-1,1])h!==(w<0?-6:2)&&v(w*(ie+.02),_t+6,h,w*Math.PI/2,1.3,2.1);s.floor(t.roof,-ie,ie,ge,we,Qe+.02);{let h=new Pe(.62,1,1.5,4,1);h.rotateY(Math.PI/4),h.scale(1.414,1,1.414),s.add(t.roof,h,0,Qe+.75,0,0,12.6,1,6.2)}let xt=(h,w,b,T,_=.36)=>{let B=Math.hypot(b-h,T-w),F=Math.atan2(-(T-w),b-h),V=(h+b)/2,j=(w+T)/2;s.box(t.trim,V,Qe+.1,j,B,.2,.34,F),s.box(t.trim,V,Qe+.94,j,B+.1,.14,.34,F);let et=Math.round(B/_);for(let W=0;W<=et;W++){let O=W/et,q=h+(b-h)*O,$=w+(T-w)*O;W%8===0?s.slab(t.trim,q,Qe+.2,$,.4,.7,.4):s.cyl(t.trim,q,Qe+.2,$,.075,.055,.68,6)}},ct=.15;xt(-ie+ct,we-ct,-5.9,we-ct),xt(5.9,we-ct,ie-ct,we-ct),xt(-ie+ct,-17.5+ct,-6.1-ct,-17.5+ct),xt(-6.1-ct,-17.5+ct,-6.1-ct,ge+ct),xt(-ie+ct,-17.5+ct,-ie+ct,ge+ct),xt(ks,ge+ct,ie-ct,ge+ct),xt(-ie+ct,ge+ct,-ie+ct,we-ct),xt(ie-ct,ge+ct,ie-ct,we-ct);for(let h of[-10.5,10.5])for(let w of[-3,3])s.slab(t.facade,h,Qe+.6,w,1.5,2.3,.8),s.slab(t.trim,h,Qe+2.9,w,1.7,.15,1);for(let h of[-1,1]){let w=h*30.5,b=h*56.5,T=Math.min(w,b),_=Math.max(w,b),B=h<0?rt:tt,F=h<0?U:L,V=h<0?[-52,-44].map(O=>[O,1.4,.8,3.5]):[44,52].map(O=>[O,1.7,3.6,7.4]),j=[[-2,h<0?1.7:2.2,F.v0,F.v1],[5,h<0?1.7:2.2,F.v0,F.v1],...[-14.5,-9.5].map(O=>h<0?[O,1.4,.8,3.5]:[O,1.7,3.6,7.4]),...h>0?[[-2,1.4,5.9,8.1],[5,1.4,5.9,8.1]]:[]];sn([T,we],[_,we],[...B.map(O=>[O,h<0?1.7:2.2,F.v0,F.v1]),...h>0?B.map(O=>[O,1.4,5.9,8.1]):[]]);let et=[[h<0?-2.5:.7,1.9,0,3],[-7,1.6,5.16,8.1]];if(h<0?sn([_,we],[_,-18.5],et):sn([T,-18.5],[T,we],et),h<0?sn([T,-18.5],[T,we],j):sn([_,we],[_,-18.5],j),sn([_,-18.5],[T,-18.5],[...V,[h*35.25,2.2,3.7,7.9]]),h<0){for(let O of[-52,-44])v(O,_t+5.95,-18.52,Math.PI,1.3,2.1);for(let O of[-14.5,-9.5])v(-56.52,_t+5.95,O,-Math.PI/2,1.3,2.1)}s.floor(t.roof,T,_,-18.5,we,Qe+.02),xt(T,we-.15,_,we-.15,.8),xt(T,-18.35,_,-18.35,.8),xt(T+.15,-18.5,T+.15,we,.8),xt(_-.15,-18.5,_-.15,we,.8);for(let O of[30.95,41.9,46.2,56.05])s.slab(t.trim,h*O,_t,we+.08,.8,7.3+xn,.2),s.slab(t.trim,h*O,_t+7+xn,we+.1,1,.3,.3);{let O=new Pe(.6,1,1.4,4,1);O.rotateY(Math.PI/4),O.scale(1.414,1,1.414),s.add(t.roof,O,h*43.5,Qe+.7,1.5,0,10,1,5)}{let O=h*48,q=-11.7;s.cyl(t.trim,O,Qe,q,4.6,4.5,1,32);let $=new bn(4.3,28,9,0,6.2832,0,Math.PI/2);$.scale(1,.72,1),s.add(t.copper,$,O,Qe+1,q),s.ball(t.gold,O,Qe+4.3,q,.3,10)}he(w,we,b,we),he(b,we,b,-18.5),he(b,-18.5,w,-18.5),he(w,-18.5,w,ge),Ce=1;for(let[O,q]of[[-8.5,-7.8],[-6.2,8.5]])he(w,O,w,q);let W=h<0?-6:2;he(h*ie,-8.5,h*ie,W-.75),he(h*ie,W+.75,h*ie,8.5);for(let O of[-8.15,8.15])Yn(h*ie,O,w,O,Bl);Ce=0,s.slab(t.hedge,h*43.5,0,9.4,24,.7,.9),Ni.push(h>0?[31.5,55.5,8.5,9.9]:[-55.5,-31.5,8.5,9.9],.7)}s.box(t.plinth,0,_t/2-.02,10.5,12,_t-.04,4),s.floor(t.stone,-6,6,8.5,12.5,_t);for(let h=0;h<6;h++)s.slab(t.stone,0,0,12.5+(h+1)*.467/2,8,_t-(h+1)*.15+.15-0,(h+1)*.467);for(let h of[-1,1])s.slab(t.plinth,h*4.35,0,13.6,.7,_t+.02,2.6),s.slab(t.trim,h*4.35,_t,13.6,.85,.1,2.75),s.cyl(t.pot,h*4.35,_t+.1,14.4,.2,.36,.5,14),s.ball(t.hedge,h*4.35,_t+.85,14.4,.42,12);let vt=[[0,0],[.6,0],[.6,.12],[.56,.16],[.56,.26],[.5,.32],[.46,.36],[.455,.4],[.45,1.8],[.425,4],[.38,6.45+xn],[.42,6.5+xn],[.42,6.56+xn],[.39,6.6+xn],[.4,6.7+xn],[.55,6.95+xn],[0,6.95+xn]].map(h=>new Lt(...h)),$t=(h,w)=>{s.add(t.trim,new $r(vt,22),h,_t+.12,w),s.slab(t.trim,h,_t,w,1.3,.13,1.3),s.slab(t.trim,h,_t+7.05+xn,w,1.12,.15,1.12);for(let b of[-1,1]){let T=new Dn(.11,.055,6,14);s.add(t.trim,T,h+b*.46,_t+6.93+xn,w+.42)}Te.push([h,w,.55])};for(let h of[-4.95,-1.65,1.65,4.95])$t(h,11.7);for(let h of[-4.95,4.95])s.slab(t.trim,h,_t,8.62,.9,7.2+xn,.26),s.slab(t.trim,h,_t+6.9+xn,8.65,1.1,.3,.36);s.box(t.trim,0,_t+7.6+xn,10.45,11.3,.8,3.9),s.box(t.trim,0,_t+8.06+xn,10.5,11.9,.16,4.3),s.box(t.trim,0,_t+8.2+xn,10.5,12.3,.14,4.6);for(let h=-5.7;h<=5.71;h+=.52)s.box(t.trim,h,_t+7.93+xn,12.5,.2,.13,.3);{let h=_t+8.27+xn;((_,B,F,V,j)=>{let et=new Li;et.moveTo(-_,0),et.lineTo(_,0),et.lineTo(0,B),et.closePath();let W=new Ps(et,{depth:F,bevelEnabled:!1});s.add(j,W,0,h,V)})(5.6,1.95,3.8,8.5,t.facade);let b=Math.atan2(2.15,6.15),T=Math.hypot(2.15,6.15)+.12;for(let _ of[-1,1]){let B=new Ne(T,.2,4.6);B.rotateZ(-_*b),s.add(t.trim,B,_*3.07,h+1.13,10.5);let F=new Ne(T*.97,.12,.3);F.rotateZ(-_*b),s.add(t.trim,F,_*2.95,h+.96,12.38)}{let _=new Pe(.55,.55,.12,28);_.rotateX(Math.PI/2),s.add(t.trim,_,0,h+.82,12.32);let B=new Pe(.42,.42,.06,28);B.rotateX(Math.PI/2),s.add(t.fake,B,0,h+.82,12.37)}}{let h=new Pe(.13,.22,.5,6);s.cyl(t.dark,0,_t+4.65,10.2,.012,.012,.25,5),s.add(t.bulb,h,0,_t+4.35,10.2),s.box(t.dark,0,_t+4.63,10.2,.36,.06,.36),s.box(t.dark,0,_t+4.08,10.2,.24,.05,.24)}{s.box(t.trim,0,ae-.12,9.75,11,.24,2.5),s.floor(t.stone,-5.5,5.5,8.5,11,ae+.005);for(let[h,w,b,T]of[[-5.4,10.9,5.4,10.9],[-5.4,8.6,-5.4,10.9],[5.4,8.6,5.4,10.9]]){let _=Math.hypot(b-h,T-w),B=Math.atan2(-(T-w),b-h);s.box(t.trim,(h+b)/2,ae+1,(w+T)/2,_+.1,.08,.12,B),s.box(t.trim,(h+b)/2,ae+.1,(w+T)/2,_,.06,.08,B);let F=Math.round(_/.26);for(let V=0;V<=F;V++)s.box(t.trim,h+(b-h)*V/F,ae+.5,w+(T-w)*V/F,.035,.95,.035)}Ce=1,Yn(-5.4,10.9,5.4,10.9,ae),Yn(-5.4,8.5,-5.4,10.9,ae),Yn(5.4,8.5,5.4,10.9,ae),he(-5.4,8.5,-.8,8.5),he(.8,8.5,5.4,8.5),e=ae,Wt(-3,9.3,Math.PI,t.navy,!1),Wt(3,9.3,Math.PI,t.navy,!1),e=_t,Ce=0}he(-ie,we,-1,we),he(1,we,ie,we),he(-6.1,ge,-ks,ge),he(ks,ge,6.1,ge);for(let h of[-1,1])Yn(h*6,8.5,h*6,12.5,_t,_t,0),Yn(h*6,12.5,h*4,12.5,_t,_t,0),he(h*4,12.5,h*4,15),Ni.push(h>0?[4,4.7,12.4,14.9]:[-4.7,-4,12.4,14.9]);let Yt=h=>{s=h>=0?r.front:r.rear},te=t.gravel;s=r.ext;{let h=new Li(Array.from({length:48},(_,B)=>new Lt(Math.cos(B*Math.PI/24)*300,Math.sin(B*Math.PI/24)*300)));for(let[_,B,F,V]of[[ar.x0,ar.x1,-18,ar.z0],[io.x0,io.x1,-18,io.z0],[vi.x0,vi.x1,vi.z0,vi.z1]])h.holes.push(new nr([[_,-F],[B,-F],[B,-V],[_,-V]].map(j=>new Lt(...j))));let w=new vl(h);w.rotateX(-Math.PI/2);let b=w.attributes.position,T=w.attributes.uv;for(let _=0;_<b.count;_++)T.setXY(_,b.getX(_),b.getZ(_));s.add(t.grass,w,0,0,0)}let ue=(h,w,b,T,_,B)=>{let F=new Kr(1,40),V=F.attributes.position,j=F.attributes.uv;for(let et=0;et<V.count;et++)j.setXY(et,V.getX(et)*T,V.getY(et)*_);F.scale(T,_,1),F.rotateX(-Math.PI/2),s.add(h,F,w,B,b)};Yt(1),s.floor(te,-2.8,2.8,15,74,.02),s.floor(te,-62.5,62.5,15.6,19,.025),ue(te,0,50,9.5,9.5,.03);for(let h of[-1,1])s.floor(te,h*61-1.5,h*61+1.5,0,16,.02),s.floor(te,h>0?2.8:-26,h>0?26:-2.8,37,39,.02);Yt(-1);for(let h of[-1,1])s.floor(te,h*61-1.5,h*61+1.5,-26,0,.02);s.floor(te,-62.5,62.5,-28,-25,.022),s.floor(te,-1.5,1.5,-45,-28,.02),s.floor(te,-41.5,-38.5,-33,-28,.02),s.floor(te,25.5,28.5,-38,-28,.02);let ve=(h,w)=>{Yt(w),s.cyl(t.dark,h,0,w,.12,.05,2.6,8),s.add(t.bulb,new Pe(.17,.11,.36,6),h,2.82,w),s.cyl(t.dark,h,3,w,.22,.02,.16,6),Te.push([h,w,.15])};for(let h of[-1,1])for(let w of[19.6,32.6,42,58,66])ve(h*(w>40&&w<60?10.4:3.4),w);for(let[h,w]of[[-33,-23],[33,-23],[-58.6,-22],[58.6,-22],[-58.6,12],[58.6,12],[-3,-36],[3,-36],[-43,-29],[30,-31]])ve(h,w);let ce=(h,w,b)=>{Yt(w);let T=Math.cos(b),_=Math.sin(b),B=(j,et,W,O,q,$,X)=>s.slab(j,h+et*T+O*_,W,w-et*_+O*T,q,$,X,b);for(let j of[-.14,.02,.18])B(t.wood,0,.42,j,1.9,.05,.13);for(let j of[.55,.74])B(t.wood,0,j,.27,1.9,.13,.04);for(let j of[-.8,.8])B(t.dark,j,0,0,.07,.42,.46),B(t.dark,j,.4,.3,.06,.5,.04);let F=Math.abs(T)*1.9+Math.abs(_)*.6,V=Math.abs(_)*1.9+Math.abs(T)*.6;Z(h,w,F,V,.5);for(let j of[-.45,.45])An(h+j*T,w-j*_,b,.5)};for(let h of[-1,1])ce(h*8.2,45.2,h>0?2.1:-2.1),ce(h*8.2,54.8,h>0?1.05:-1.05),ce(h*4,64,h*Math.PI/2);let de=(h,w,b)=>{Yt(w),s.cyl(t.stone,h,0,w,2.7*b,2.7*b,.5,32),s.cyl(t.water,h,.38,w,2.45*b,2.45*b,.15,32),s.cyl(t.stone,h,.5,w,.3*b,.22*b,.9*b,14),s.cyl(t.stone,h,.45+.9*b,w,.35*b,1*b,.22,24),s.cyl(t.water,h,.6+.9*b,w,.92*b,.92*b,.09,24),Te.push([h,w,2.7*b])};for(let h of[-1,1])de(h*11.5,26,1),s.cyl(t.stone,h*11.5,1.55,26,.13,.1,.6,10),s.ball(t.stone,h*11.5,2.25,26,.16,10);de(0,50,1.7),s.cyl(t.stone,0,2,50,.3,.2,1,12),s.cyl(t.stone,0,2.9,50,.25,.95,.18,22),s.cyl(t.water,0,3.02,50,.87,.87,.08,22),s.ball(t.gold,0,3.3,50,.3,14);{let h=(w,b,T,_,B,F)=>{for(let V=0;V<9;V++){let j=V/8;s.ball(t.spray,w+Math.cos(_)*B*j,b+F*4*j*(1-j),T+Math.sin(_)*B*j,.05+j*.03,5)}};for(let w=0;w<10;w++)h(0,2.2,50,w*.628,3.4,1.3);for(let w of[-1,1])for(let b=0;b<6;b++)h(w*11.5,1.6,26,b*1.047,1.8,.8)}for(let h of[-1,1]){s.slab(t.hedge,h*3.4,0,26,.6,.55,12),Ni.push(h>0?[3.1,3.7,20,32]:[-3.7,-3.1,20,32],.55),s.slab(t.hedge,h*10.2,0,9.4,7.6,.7,.9),Ni.push(h>0?[6.4,14,8.5,9.9]:[-14,-6.4,8.5,9.9],.7);for(let w=0;w<22;w++)s.ball(w%2?t.flower:t.flower2,h*(6.7+w*.33),.2+l()*.1,10.15+l()*.22,.13,6)}{Yt(1),s.floor(te,25,39,31,45,.024);for(let b of[-1,1])for(let T of[-1,1]){let _=32+b*3.7,B=38+T*3.7;s.slab(t.hedge,_,0,B,4.6,.32,4.6),Z(_,B,4.6,4.6,.32);for(let F=0;F<42;F++)s.ball(F%3?b+T?t.flower:F%2?t.rosePink:t.paper:t.leaf2,_+(l()-.5)*4.1,.38+l()*.22,B+(l()-.5)*4.1,.14+l()*.06,5)}s.cyl(t.stone,32,0,38,.5,.34,.95,14),s.cyl(t.gold,32,.95,38,.42,.42,.03,20),s.box(t.dark,32,1.1,38,.02,.28,.34),Te.push([32,38,.5]);for(let b of[-1,1])ce(32,38+b*7.6,b>0?0:Math.PI)}{Yt(1),s.slab(t.stone,-32,0,38,13,.03,13);for(let F=0;F<8;F++)for(let V=0;V<8;V++)s.floor((F+V)%2?t.dark:t.trim,-32+(F-4)*1.5,-32+(F-3)*1.5,38+(V-4)*1.5,38+(V-3)*1.5,.04);let _=new $r([[0,0],[.42,0],[.42,.1],[.2,.25],[.14,.75],[.24,.8],[.12,.88],[.27,1.05],[.2,1.28],[0,1.36]].map(F=>new Lt(...F)),10),B=[1.35,1.2,1.25,1.55,1.7,1.25,1.2,1.35];for(let F=0;F<8;F++)for(let[V,j]of[[0,t.dark],[1,t.dark],[6,t.paper],[7,t.paper]]){let et=-32+(F-3.5)*1.5,W=38+(V-3.5)*1.5,O=V%7?1:B[F];if(F===3&&V===6){s.add(j,_,et,.04,W-2*1.5),Te.push([et,W-2*1.5,.4]);continue}s.add(j,_,et,.04,W,0,1,O,1),V%7||(F===4?(s.box(t.gold,et,.04+1.36*O+.14,W,.08,.34,.08),s.box(t.gold,et,.04+1.36*O+.17,W,.24,.08,.08)):F===3?s.ball(t.gold,et,.04+1.36*O+.06,W,.12,8):(F===0||F===7)&&s.cyl(j,et,.04+1.36*O-.16,W,.24,.28,.24,8)),Te.push([et,W,.42])}ce(-32+7.6,38,Math.PI/2),ce(-32-7.6,38,-Math.PI/2)}{Yt(-1),s.cyl(t.stone,0,0,-48,4.3,4.1,.3,36);for(let h=0;h<8;h++){let w=(h+.5)*Math.PI/4,b=Math.cos(w)*3.5,T=-48+Math.sin(w)*3.5;s.cyl(t.trim,b,.3,T,.2,.16,3,12),s.slab(t.trim,b,.3,T,.5,.14,.5),s.slab(t.trim,b,3.2,T,.46,.12,.46),Te.push([b,T,.24])}{let h=new Pe(4,4,.4,36);s.add(t.trim,h,0,3.5,-48);let w=new bn(3.8,28,9,0,6.2832,0,Math.PI/2);w.scale(1,.62,1),s.add(t.copper,w,0,3.68,-48)}s.ball(t.gold,0,6.2,-48,.22,12),e=.3;for(let h of[-1,1]){let w=h*1.9;s.slab(t.stone,w,.72,-48,.5,.08,1.9);for(let b of[-.7,.7])s.slab(t.stone,w,.3,-48+b,.4,.42,.2);Z(w,-48,.5,1.9,.5);for(let b of[-.45,.45])An(w,-48+b,h*Math.PI/2,.5)}e=_t}let Ge=(h,w,b,T,_,B=t.paper)=>{let F=Math.cos(T),V=Math.sin(T),j=(et,W,O,q,$=1,X=1,lt=1)=>{let Nt=new bn(q,10,7);Nt.scale($,X,lt),s.add(et,Nt,h+W*V*_,w+O*_,b+W*F*_,T,_,_,_)};if(j(B,0,.16,.24,.8,.7,1.25),j(B,-.3,.24,.1,.8,.6,1.3),j(B,.22,.42,.13),j(t.beak,.37,.4,.06,1,.5,1.4),B!==t.gold)for(let et of[-1,1])s.ball(t.dark,h+(.3*V+et*.08*F)*_,w+.46*_,b+(.3*F-et*.08*V)*_,.022*_,5)};{Yt(-1);let h=34,w=-47;ue(t.stone,h,w,13.6,9.1,.03),ue(t.water,h,w,13,8.5,.06);let b=26,T=_=>{let B=_/b*6.2832;return[h+Math.cos(B)*13.4,w+Math.sin(B)*8.9]};for(let _=0;_<b;_++){let B=T(_),F=T(_+1);Yn(...B,...F,0,0,.55);for(let V=0;V<2;V++){let j=(V+l()*.8)/2;s.add(t.stone,new Is(.28+l()*.25,0),B[0]+(F[0]-B[0])*j,.08,B[1]+(F[1]-B[1])*j,l()*6)}}for(let[_,B,F,V]of[[29,-44,.6,1],[30.4,-45,.8,.6],[30.9,-45.9,.7,.6],[31.5,-46.6,.9,.6],[38,-49,3.4,1.1],[41,-45,4.6,1],[34,-51,1.8,1]])Ge(_,.08,B,F,V*1.5,V<.8?t.flower2:t.paper);for(let _=0;_<9;_++){let B=l()*6.28,F=.35+l()*.5;s.cyl(t.leaf2,h+Math.cos(B)*11*F,.07,w+Math.sin(B)*7*F,.4,.4,.015,10),_%3===0&&s.ball(t.rosePink,h+Math.cos(B)*11*F,.16,w+Math.sin(B)*7*F,.13,7)}for(let _=0;_<22;_++){let B=2.2+l()*2.4,F=h-Math.cos(B)*12.2,V=w+Math.sin(B)*7.9;s.cyl(t.leaf,F,0,V,.03,.01,1+l()*.7,4)}ce(27,-36,0),ce(23.4,-38.2,.5)}{Yt(-1);let h=7,w=3.4,b=-40-h*w/2,T=-32-h*w,_=Array(h*h).fill(!1),B=Array.from({length:h},()=>Array(h+1).fill(!0)),F=Array.from({length:h+1},()=>Array(h).fill(!0));s.floor(te,b,b+h*w,T,T+h*w,.018);let V=(O,q)=>{_[q*h+O]=!0;let $=[[1,0],[-1,0],[0,1],[0,-1]].map(X=>[l(),X]).sort((X,lt)=>X[0]-lt[0]);for(let[,[X,lt]]of $){let Nt=O+X,ne=q+lt;Nt<0||ne<0||Nt>=h||ne>=h||_[ne*h+Nt]||(X?B[q][Math.max(O,Nt)]=!1:F[Math.max(q,ne)][O]=!1,V(Nt,ne))}};V(3,3),F[h][3]=!1;for(let[O,q]of[[1,2],[4,5],[5,2]])B[O][q]=!1;let j=(O,q,$,X)=>{s.slab(t.hedge,O,0,q,$,2.05,X),Z(O,q,$,X)};for(let O=0;O<h;O++)for(let q=0;q<=h;q++)B[O][q]&&j(b+q*w,T+(O+.5)*w,.7,w+.7);for(let O=0;O<=h;O++)for(let q=0;q<h;q++)F[O][q]&&j(b+(q+.5)*w,T+O*w,w-.7,.7);let et=-40,W=T+3.5*w;s.slab(t.stone,et,0,W,.8,.75,.8),Ge(et,.75,W,.3,1.7,t.gold),Z(et,W,.8,.8)}{let h=(F,V,j=1)=>{Yt(V),s.slab(t.plinth,F,0,V,.8*j,2.5*j,.8*j),s.slab(t.trim,F,2.5*j,V,1*j,.16,1*j),s.ball(t.trim,F,2.5*j+.4,V,.3*j,10)},w=(F,V,j,et)=>{let W=Math.hypot(j-F,et-V),O=Math.round(W/9),q=Math.atan2(-(et-V),j-F);for(let $=0;$<O;$++){let X=F+(j-F)*$/O,lt=V+(et-V)*$/O,Nt=F+(j-F)*($+1)/O,ne=V+(et-V)*($+1)/O,pe=(X+Nt)/2,Me=(lt+ne)/2;h(X,lt),Yt(Me),s.slab(t.plinth,pe,0,Me,W/O,.45,.4,q);for(let Xt of[.6,1.95])s.box(t.dark,pe,Xt,Me,W/O,.06,.05,q);for(let Xt=1;Xt<16;Xt++){let Be=Xt/16;s.cyl(t.dark,X+(Nt-X)*Be,.45,lt+(ne-lt)*Be,.025,.02,1.75,4)}}},{x0:b,x1:T,z0:_,z1:B}=lr;w(-3.6,B,b,B),w(b,B,b,_),w(b,_,T,_),w(T,_,T,B),w(T,B,3.6,B);for(let F of[-1,1]){h(F*3.6,B,1.35),Yt(1),s.add(t.bulb,new bn(.3,12,8),F*3.6,4.05,B);for(let V of[.35,2.1])s.box(t.dark,F*1.6,V,B,3.05,.08,.08);for(let V=0;V<=12;V++){let j=F*(.08+V*.255);s.cyl(t.dark,j,.15,B,.03,.025,2.5+.75*(1-V/12),5),s.ball(t.gold,j,2.72+.75*(1-V/12),B,.055,6)}}}let Vn=(h,w,b)=>{Yt(w),s.cyl(t.trunk,h,0,w,.24*b,.15*b,2.6*b,7);let T=l()>.5?t.leaf:t.leaf2;for(let _=0;_<4;_++){let B=_*2.1+l(),F=_?1.05*b:0,V=new Is((_?1.3:1.7)*b,1);s.add(T,V,h+Math.cos(B)*F,(3.4+(_?l()*1.4:1.1))*b,w+Math.sin(B)*F,l()*6)}Te.push([h,w,.3*b])},pn=(h,w,b)=>{Yt(w),s.cyl(t.trunk,h,0,w,.2*b,.16*b,1*b,6);for(let T=0;T<4;T++)s.add(t.fir,new cs((1.7-T*.36)*b,1.9*b,9),h,(1.6+T*1.12)*b,w,l());Te.push([h,w,.3*b])},Ci=[[-65,65,-29,21],[-6,6,14,74],[-11,11,39,61],[-42,-22,28,48],[22,42,27,49],[-16,16,21,31],[-44,39,-30,-23],[-6,6,-55,-20],[-54,-26,-58,-28],[18,50,-58,-34],[-28,28,35,41]],qe=[];for(let h=0;h<900&&qe.length<62;h++){let w=lr.x0+4+l()*136,b=lr.z0+4+l()*138;Ci.some(T=>w>T[0]-2&&w<T[1]+2&&b>T[2]-2&&b<T[3]+2)||qe.some(T=>Math.hypot(T[0]-w,T[1]-b)<6)||(qe.push([w,b]),(l()>.72?pn:Vn)(w,b,1.15+l()*.6))}for(let h=0;h<76;h++){let w=h/76*6.283,b=1/Math.max(Math.abs(Math.cos(w))/72,Math.abs(Math.sin(w))/73)+9+l()*12,T=1+Math.sin(w)*b;Yt(T),s.add(l()>.5?t.leaf:t.hedge,new Is(5+l()*3.4,1),Math.cos(w)*b,2.4+l()*2,T,l()*6)}e=_t,i=Sn,Ce=0;let ye=[],po=(()=>{let h=us(77),w=Math.cos,b=Math.sin,T=W=>W[h()*W.length|0];oe(ar,r.sw,-1),oe(io,r.se,1);let _=(W,O,q,$,X,lt,Nt,ne="#1d1a16",pe="#f0d58a",Me="700 {s}px Georgia, serif",Xt)=>{let Je=Math.round(1024*Nt/lt),Mn=Fe(1024,Je,me=>{ne&&(me.fillStyle=ne,me.fillRect(0,0,1024,Je),me.strokeStyle=pe,me.lineWidth=8,me.strokeRect(20,20,984,Je-40));let Ue=W.split(`
`),Hn=Je/Ue.length*.56;for(me.fillStyle=pe,me.textAlign="center",me.textBaseline="middle";Hn>12&&(me.font=Me.replace("{s}",Hn|0),!Ue.every(pi=>me.measureText(pi).width<914));Hn-=3);Ue.forEach((pi,mi)=>me.fillText(pi,1024/2,Je/2+(mi-(Ue.length-1)/2)*Hn*1.3))},1);Mn.wrapS=Mn.wrapT=yn;let xe=new Di({map:Mn});if(s.add(xe,new ln(lt,Nt),O+b(X)*.03,q,$+w(X)*.03,X),Xt){let me=Xt.uOf(O,$);Xt.block.push({u0:me-lt/2-.1,u1:me+lt/2+.1,v0:q-e-Nt/2-.1,v1:q-e+Nt/2+.1})}},B=(W,O,q,$=t.leather,X=2)=>{let lt=Math.abs(w(q)),Nt=Math.abs(b(q));jt(W,O,X*lt+1.2*Nt,X*Nt+1.2*lt),Jt($,W,e+.36,O,X*lt+.7*Nt,.14,X*Nt+.7*lt),Ot(t.gold,W,O,(X-.1)*lt+.64*Nt,(X-.1)*Nt+.64*lt,.37),Z(W,O,X*lt+.7*Nt,X*Nt+.7*lt,.5);for(let ne of[-.5,.5])An(W+ne*w(q),O-ne*b(q),q,.5)},F=(W,O,q,$)=>{s=W,e=O,i=q,Ce=$};F(r.pw,_t,ui,0),ee(-46,1.5,2.4),ee(-37,1.5,1.9);{s.floor(t.redEdge,-42.5-6.2,-42.5+6.2,1.5-4.3,1.5+4.3,e+.008),s.floor(t.marble,-42.5-6,-42.5+6,1.5-4.1,1.5+4.1,e+.014);for(let lt of[-52.6,-46.3,-37.4,-32.6])for(let Nt of[-4,7])Nt<0&&lt===-46.3||(s.slab(t.trim,lt,e,Nt,.95,.2,.95),s.cyl(t.trim,lt,e+.2,Nt,.36,.31,7.9,18),s.slab(t.gold,lt,e+8.05,Nt,.8,.12,.8),s.slab(t.trim,lt,e+8.17,Nt,.95,.93,.95),Te.push([lt,Nt,.46]),wt(lt,Nt,.5,ui));s.slab(t.wood,-53.75,e,1.5,4.5,.4,12.96),s.slab(t.red,-53.7,e+.4,1.5,4.2,.012,1.7),s.slab(t.gold,-51.5,e+.3,1.5,.05,.1,12.96);let q=e+.4,$=-54.9,X=1.5;s.slab(t.gold,$,q,X,1.1,.3,1.2),Jt(t.curtainRed,$+.05,q+.3,X,.9,.18,.95),Jt(t.curtainRed,$-.42,q+.45,X,.16,1.5,.95),s.slab(t.gold,$-.54,q,X,.12,2.35,1.2);for(let lt of[-1,1])s.slab(t.gold,$+.02,q+.3,X+lt*.54,.95,.42,.13),s.ball(t.gold,$+.5,q+.78,X+lt*.54,.1,8),s.ball(t.gold,$-.54,q+2.42,X+lt*.5,.11,8);for(let lt=0;lt<5;lt++)s.add(t.gold,new cs(.09,.32,6),$-.54,q+2.5,X+(lt-2)*.2);Ni.push([$-.6,$+.5,X-.6,X+.6],.48),ro.push({x:$+.08,z:X,yaw:-Math.PI/2,h:.48,out:[$+1.1,X],lv:0}),ht.w.block.push({u0:5,u1:8,v0:0,v1:3.2});for(let lt of[-1,1]){s.cyl(t.pot,-54.6,q,X+lt*2.2,.24,.3,.5,12);for(let Nt=0;Nt<12;Nt++)s.ball(Nt%3?t.leaf:t.flower2,-54.6+(h()-.5)*.6,q+.7+h()*.8,X+lt*2.2+(h()-.5)*.6,.16,6);Te.push([-54.6,X+lt*2.2,.34])}for(let lt of[-1,1]){s.slab(t.dark,-53.2,q,X+lt*5.4,.8,1.5,.7);for(let[Nt,ne]of[[.45,.27],[1.05,.19]]){let pe=new Pe(ne,ne,.04,16);pe.rotateZ(Math.PI/2),s.add(t.stone,pe,-52.79,q+Nt,X+lt*5.4)}Z(-53.2,X+lt*5.4,.8,.7)}for(let lt of[-49.4,-43,-40.3,-34.8])B(lt,6.9,0,t.curtainRed);B(-41.8,-4.2,Math.PI,t.curtainRed)}F(r.pw,_t,Sn,0),ee(-48,-11.7,1.4),Ei(-48,-11.7,6,7);for(let[W,O,q,$]of[[-40,-10.4,3.3,-Math.PI/2],[-40,-14.6,3.6,-Math.PI/2],[-48,-18,5.4,0],[-54.2,-5.5,2.6,Math.PI],[-50.4,-5.5,3.6,Math.PI],[-42.6,-5.5,3.4,Math.PI]]){zn(W,O,q,$);let X=$===0?Dt.n:$===Math.PI?Dt.s:Dt.e,lt=X.uOf(W,O);X.block.push({u0:lt-q/2-.1,u1:lt+q/2+.1,v0:0,v1:3.5})}{let W=$o.x,O=$o.z-.95;s.cyl(t.stone,W,e,O,1.15,1.05,.16,28),s.cyl(t.wood,W,e+.16,O,.34,.2,.74,16),s.cyl(t.gold,W,e+.86,O,.26,.3,.05,16),Te.push([W,O,.62]);let q=($,X,lt,Nt,ne)=>{X.translate(lt,Nt,ne),X.rotateX(.42),s.add($,X,W,e+1.05,O)};q(t.wood,new Ne(1.5,.05,1),0,0,0),q(t.curtainRed,new Ne(1.36,.03,.9),0,.04,0);for(let $ of[-1,1]){q(t.paper,new Ne(.62,.09,.82),$*.325,.1,0);for(let X=0;X<9;X++)q(t.leather,new Ne(.44-X%3*.06,.004,.016),$*.325,.148,-.3+X*.075)}q(t.gold,new Ne(.05,.012,1),.02,.152,.06);for(let $ of[-1,1])s.cyl(t.gold,W+$*1.5,e,O,.2,.03,1.25,12),s.cyl(t.trim,W+$*1.5,e+1.25,O,.035,.035,.2,8),s.ball(t.bulb,W+$*1.5,e+1.5,O,.05,8),Te.push([W+$*1.5,O,.2])}_("«Сегодня — это раньше, чем завтра»",-56,e+2.35,-12,Math.PI/2,2.6,1.2,"#2a2016","#f0d58a","italic 700 {s}px Georgia, serif",Dt.w),Vi(-52.4,-9,-2.2,t.leather),Vi(-52.4,-14.4,-.95,t.leather),Vi(-43.4,-14.4,.95,t.leather),Rt(-55.4,-17.3),Rt(-40.7,-17.3),F(r.ob,ae,or,1);{for(let X=0;X<3;X++){let lt=new Pe(.035,.05,1.35,8);lt.rotateZ(.38),s.add(t.wood,lt,-51.5+w(X*2.094)*.28,e+.62,-11.7-b(X*2.094)*.28,X*2.094)}let q=new Pe(.14,.19,1.9,18);q.rotateX(Math.PI/2-.55),s.add(t.gold,q,-51.5,e+1.55,-11.7);let $=new Pe(.21,.21,.16,18);$.rotateX(Math.PI/2-.55),s.add(t.dark,$,-51.5,e+2.03,-11.7-.8),Te.push([-51.5,-11.7,.7]),jt(-51.5,-11.7,2,2)}{let q=[[0,.5,t.neonY],[1.1,.1,t.stone],[1.6,.16,t.beak],[2.2,.17,t.globe],[2.8,.13,t.red],[3.6,.36,t.wood],[4.5,.3,t.redEdge]];s.cyl(t.dark,-46,e+2.9,-12,.012,.012,1.1,5),q.forEach(([$,X,lt],Nt)=>{let ne=Nt*2.3,pe=-46+w(ne)*$,Me=-12+b(ne)*$;if(s.ball(lt,pe,e+2.75,Me,X,18),Nt){let Xt=new Dn($,.008,4,56);Xt.rotateX(Math.PI/2),s.add(t.gold,Xt,-46,e+2.75,-12)}if(Nt===6){let Xt=new Dn(.5,.05,3,32);Xt.rotateX(Math.PI/2-.4),s.add(t.paper,Xt,pe,e+2.75,Me)}})}for(let[W,O,q]of[[-47.5,-9,t.cushion],[-45.6,-9.4,t.curtainRed],[-43.8,-10.4,t.curtain],[-48.8,-14.6,t.sofa],[-46.6,-15.2,t.cushion],[-44.4,-14.8,t.rosePink]]){jt(W,O,1.5,1.5);let $=new bn(.58,16,10);$.scale(1,.62,1),s.add(q,$,W,e+.3,O),Te.push([W,O,.5],.46),An(W,O,null,.46,[W,O+.95])}_("Звёзды сегодня бесплатно",-56,e+2.2,-11.7,Math.PI/2,3.4,.7,"#10152c","#ffe9a8",void 0,M.w),Rt(-55.4,-6.3),Rt(-55.4,-17.3),Rt(-40.6,-17.3),F(r.pe,_t,Sn,0),ee(38.5,-3.8),ee(49,6.9);for(let W of[38,41.2,44.4,47.6]){jt(W,-3.9,1,2.2),s.slab(t.wood,W,e+.22,-3.9,.72,.07,1.9),Jt(t.paper,W,e+.29,-3.9+.15,.66,.1,1.5);{let q=new Ne(.66,.1,.75);q.translate(0,0,-.36),q.rotateX(.75),s.add(t.paper,q,W,e+.36,-3.9-.5)}Ot(t.wood,W,-3.9,.7,1.8,.22),Z(W,-3.9,.72,1.9,.4),An(W,-3.9+.1,Math.PI,.4,[W,-3.9+1.35])}for(let[W,O,q]of[[42,3.6,t.flower],[48.5,-.8,t.flower2],[50.3,4,t.rosePink]]){let $=new Dn(.45,.16,10,24);$.rotateX(Math.PI/2),s.add(q,$,W,e-.06,O)}Ge(46.4,e-.22,1.6,-.9,3.1,t.flower2),Te.push([46.4,1.6,1.05]);for(let[W,O]of[[55.2,-4.2],[55.2,7.2],[32,7.2],[32,-4.2]])Rt(W,O);s.slab(t.stone,54.2,e,1.5,1.6,.42,.7),s.slab(t.navy,54.2-.3,e+.42,1.5,2.2,.06,.55),Z(54.2,1.5,1.6,.7,.48),_("Не бегать. Прыгать можно",45,e+2.35,-5,0,3.4,.75,"#0f4a63","#f2fbff","700 {s}px system-ui, sans-serif",R.n),F(r.pe,_t,ui,0),ee(44.5,-11.7,1.9);let V=[[42,-9.6,1.7,.7],[41.5,-12.3,1.6,1.4],[41.6,-15.4,1.7,2.1],[44.6,-16.6,1.5,2.8],[48,-16.8,1.4,3.5],[51.2,-16.6,1.4,4.2],[54.2,-16.2,2.4,4.9]],j=[t.red,t.flower2,t.leaf2,t.cushion,t.beak,t.rosePink,t.gold];V.forEach(([W,O,q,$],X)=>{jt(W,O,q+.9,q+.9),s.slab(X%2?t.wood:t.stone,W,e,O,q,$-.12,q),s.slab(j[X],W,e+$-.12,O,q+.06,.12,q+.06),Z(W,O,q,q,$),wt(W,O,q*.75,$+2)}),Ge(54.6,e+4.9,-16.7,-2.4,1.7,t.gold),Te.push([54.6,-16.7,.4]);{let[W,O,q,$]=Jo;jt(W,O,4.6,4.6),s.cyl(t.rubber,W,e+$-.06,O,q-.16,q-.16,.05,32);{let X=new Dn(q,.11,8,36);X.rotateX(Math.PI/2),s.add(t.curtainBlue,X,W,e+$-.04,O)}for(let X=0;X<8;X++){let lt=X*.785;s.cyl(t.stone,W+w(lt)*q,e,O+b(lt)*q,.035,.035,$-.06,6)}Te.push([W,O,q],$)}{s.slab(t.trim,55.9-.06,e+2.7,-7,.08,1.1,1.6);let q=new Dn(.26,.022,6,22);q.rotateX(Math.PI/2),s.add(t.beak,q,55.9-.42,e+2.95,-7),s.ball(t.beak,54.6,e+.13,-6.6,.13,12),Bt.e.block.push({u0:Bt.e.uOf(56,-7)-1,u1:Bt.e.uOf(56,-7)+1,v0:2,v1:4.2})}s.cyl(t.dark,50.4,e+1.9,-12,.015,.015,7.2,5),s.cyl(t.leather,50.4,e+.75,-12,.22,.22,1.2,16),Te.push([50.4,-12,.26]),jt(50.4,-12,1,1),B(53.6,-10.9,-Math.PI/2,t.navy),_("Утка наверху. Допрыгни",56,e+5.4,-12,-Math.PI/2,2.6,.62,"#7c2a28","#ffe9a8",void 0,Bt.e),s.floor(t.navy,40.4,55.6,-17.6,-5.9,e+.01),F(r.gm,ae,or,1),Ei(49.5,2,5,3.6),Ei(38.8,3.2,4.6,3.4),ee(38,1.5,.95),ee(49,1.5,.95),[[41.2,t.neonP],[42.5,t.neonB],[43.8,t.neonG],[45.1,t.neonY],[46.4,t.neonP]].forEach(([W,O],q)=>{jt(W,-4.5,1.3,1.3),s.slab(t.dark,W,e,-4.5,.82,.95,.8),s.slab(t.dark,W,e+.95,-4.5-.22,.82,1.05,.36),s.slab(O,W,e+1.72,-4.5-.02,.78,.22,.05);{let X=new ln(.62,.5);X.rotateX(-.25),s.add(q%2?t.screen2:t.screen,X,W,e+1.35,-4.5+.02)}s.ball(t.red,W-.18,e+1.06,-4.5+.2,.045,8),s.cyl(t.trim,W-.18,e+.95,-4.5+.2,.012,.012,.1,5);for(let X of[.02,.14,.26])s.ball(O,W+X,e+.97,-4.5+.22,.03,6);Z(W,-4.5,.84,.84),wt(W,-4.5,.6,2.1)});{jt(49.5,2,3.6,2.4),s.slab(t.wood,49.5,e+.62,2,2.7,.2,1.5),s.slab(t.green,49.5,e+.8,2,2.46,.03,1.26),Ot(t.wood,49.5,2,2.5,1.3,.62,.14);for(let q=0;q<9;q++)s.ball(T([t.red,t.flower2,t.navy,t.paper,t.beak]),49.5+.3+q%3*.1+(q/3|0)*.02,e+.87,2-.1+(q/3|0)*.1,.04,8);s.ball(t.paper,49.5-.7,e+.87,2,.04,8),Z(49.5,2,2.7,1.5,.84)}{jt(38.8,3.2,3.6,2.4),s.slab(t.navy,38.8,e+.7,3.2,2.7,.05,1.5),Ot(t.dark,38.8,3.2,2.5,1.3,.7),s.slab(t.paper,38.8,e+.752,3.2,2.7,.004,.03),s.slab(t.trim,38.8,e+.75,3.2,.02,.16,1.6),s.ball(t.paper,38.8+.6,e+.78,3.2+.2,.03,8);for(let q of[-1,1])s.cyl(q>0?t.red:t.dark,38.8+q*1.1,e+.755,3.2+q*.3,.09,.09,.015,14);Z(38.8,3.2,2.7,1.5,.76)}di(53.4,1.5,-Math.PI/2,2.4,t.navy,t.curtain),di(51.6,6.6,0,2.2,t.navy,t.curtain);{s.slab(t.dark,55.95-.06,e+1.15,1.5,.08,1.3,2.3);let O=new ln(2.16,1.16);s.add(t.screen,O,55.95-.11,e+1.8,1.5,-Math.PI/2),it.e.block.push({u0:5,u1:8,v0:0,v1:2.7})}_("Рекорд: 1 из 1",50.5,e+2.3,-5,0,2.4,.6,"#221a3a","#ff9ccc","700 {s}px system-ui, sans-serif",it.n),Rt(55.3,7.3),Rt(31.8,7.3),Rt(55.3,-4.3);for(let[W,O,q,$,X]of[[r.sw,ar,It,"Книга и звёзды: налево","Вниз: подвал"],[r.se,io,Tt,"Паркур: направо","Вниз: подвал"]]){F(W,_t,ui,0);let lt=(O.x0+O.x1)/2;{let Nt=i;e=ae-.1,i=Sn,ee(lt,-12,1.35),e=_t,i=Nt}_(X,lt,_t+1.75,O.z1+.17,0,2.4,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif"),_($,O.x0+2.05,_t+2.35,O.zs,Math.PI,2.2,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",q.s)}for(let W of[-1,1]){F(r.ter,Bl,or,1),s.slab(t.stone,W*23,Bl-.3,0,15,.304,16.4);for(let O of[19.5,26.5])for(let q of[-3.2,4]){let $=W*O;s.cyl(t.dark,$,e,q,.3,.3,.05,14),s.cyl(t.dark,$,e,q,.04,.04,2.5,6),s.cyl(t.trim,$,e+.7,q,.62,.62,.04,22);{let X=new cs(1.7,.6,8,1,!0);s.add(q>0?t.curtainRed:t.curtain,X,$,e+2.55,q)}Te.push([$,q,.6],.75);for(let[X,lt]of[[1.05,Math.PI/2],[-1.05,-Math.PI/2]])Wt($+X,q,lt,t.navy)}for(let O of[17.4,23,28.6])for(let q of[-7.6,7.6])if(!(q<0&&O>28)){s.slab(t.stone,W*O,e,q,2.6,.5,.6);for(let $=0;$<9;$++)s.ball(T([t.leaf,t.leaf2,t.flower,t.flower2,t.rosePink]),W*O+($-4)*.28,e+.6+h()*.12,q+(h()-.5)*.3,.18,6);Z(W*O,q,2.6,.6,.62)}}F(r.dn,Ie,li,-1);for(let W=0;W<9;W++){let O=-28+W*7;s.slab(t.bulb,O,e+i-.06,-16.5,1.6,.05,.22)}s.slab(t.redEdge,0,e,-16.5,60,.012,1.1),s.slab(t.red,0,e,-16.5,60,.02,.95);let et={safe:"Сокровищница",sit:"Штаб",club:"Диско-клуб",gar:"Гараж"};for(let W in et){let O=dt[W],q=Ct.s;_(et[W],O+2.4,e+2.15,-15,Math.PI,1.9,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",q)}_("Подземный ход: 61 метр без единого поворота",9.6,e+2.1,-18,0,5.4,.65,"#3b2f22","#f0d58a",void 0,Ct.n);for(let W of[-15.5,15.5])B(W,-17.5,Math.PI,t.leather);for(let W of[-29.7,29.7])Rt(W,-15.5);{ee(-23,-9,.8);let W=(q,$,X,lt)=>{jt(q,$,X*2.6,X*2.6),s.add(t.gold,new cs(X,lt,18),q,e+lt/2,$);for(let Nt=0;Nt<70;Nt++){let ne=h()*6.28,pe=Math.sqrt(h())*X*1.15,Me=Math.max(0,lt*(1-pe/X)),Xt=new Pe(.07,.07,.02,8);Xt.rotateX(h()*1.2),s.add(t.gold,Xt,q+w(ne)*pe,e+Me+.03,$+b(ne)*pe,h()*6)}Te.push([q,$,X*.82])};W(-28,-5.2,1.5,1.3),W(-17.9,-5.1,1.3,1.1),W(-28.3,-12,1.1,.9);for(let q=0;q<3;q++)for(let $=0;$<5-q;$++)for(let X=0;X<2;X++)s.slab(t.gold,-23+($-(4-q)/2)*.62,e+q*.19,-3.9+(X-.5)*.34,.54,.17,.28);Z(-23,-3.9,3.1,.75,.57),wt(-23,-3.9,1.6,.7);let O=(q,$,X)=>{let Me=(xe,me,Ue,Hn,pi)=>{me.translate(Ue,Hn,pi),s.add(xe,me,q,e,$,X)},Xt=(xe,me,Ue,Hn,pi,mi,Gs)=>Me(xe,new Ne(pi,mi,Gs),me,Ue+mi/2,Hn);jt(q,$,1.8,1.8),Xt(t.wood,0,0,0,1.1,.06,.7);for(let xe of[-1,1]){Xt(t.wood,0,0,xe*(.7/2-.025),1.1,.5,.05),Xt(t.wood,xe*(1.1/2-.025),0,0,.05,.5,.7-.1),Xt(t.gold,0,.5-.05,xe*(.7/2+.004),1.1+.03,.055,.02),Xt(t.gold,xe*(1.1/2+.004),.5-.05,0,.02,.055,.7);for(let me of[-.4,0,.4])Xt(t.gold,me,0,xe*(.7/2+.004),.06,.5,.014)}Xt(t.gold,0,.5-.2,.7/2+.012,.16,.16,.03);let Be=(xe,me,Ue)=>{me.rotateY(Math.PI/2),me.translate(Ue,0,.35),me.rotateX(-1.95),Me(xe,me,0,.5,-.7/2)},Je=(xe,me,Ue,Hn,pi)=>{let mi=new Li;mi.absarc(0,0,xe,0,Math.PI,!1),me&&mi.absarc(0,0,me,Math.PI,0,!0),mi.closePath(),Be(pi,new Ps(mi,{depth:Ue,bevelEnabled:!1,curveSegments:14}),Hn)};Je(.35,.35-.045,1.1,-1.1/2,t.wood);for(let xe of[-1.1/2,1.1/2-.045])Je(.35-.01,0,.045,xe,t.wood);for(let xe of[-.43,-.03,.37])Je(.35+.012,.35-.002,.06,xe,t.gold);{let xe=new bn(.5,20,6,0,6.2832,0,Math.PI/2);xe.scale(.98,.42,.58),Me(t.gold,xe,0,.36,0)}for(let xe=0;xe<46;xe++){let me=h()*6.28,Ue=Math.sqrt(h())*.92,Hn=w(me)*Ue*.47,pi=b(me)*Ue*.27,mi=.36+.21*Math.sqrt(1-Ue*Ue);if(xe%5){let Gs=new Pe(.055,.055,.016,10);Gs.rotateX((h()-.5)*1.4),Gs.rotateZ((h()-.5)*1.4),Me(t.gold,Gs,Hn,mi+.015,pi)}else{let Gs=new Is(.045,0);Me(T([t.red,t.neonB,t.neonG,t.neonP]),Gs,Hn,mi+.035,pi)}}for(let xe=0;xe<9;xe++){let me=new Pe(.06,.06,.016,10);Me(t.gold,me,(h()-.5)*1.5,.01,.55+h()*.35)}let Mn=Math.abs(w(X))>.7;Z(q,$,Mn?1.1:.7,Mn?.7:1.1)};O(-17.6,-12.4,-Math.PI/2),O(-20.2,-4.2,Math.PI),s.cyl(t.stone,-23,e,-9,.7,.6,.16,20),s.cyl(t.navy,-23,e+.16,-9,.42,.36,.9,18),Ge(-23,e+1.06,-9,Math.PI,1.3,t.gold),Te.push([-23,-9,.7]),_(`Утку руками не трогать.
Она тоже вас не трогает`,-23,e+2.35,-3,Math.PI,3.2,.95,"#2a2016","#f0d58a",void 0,zt.s)}{let q=[t.neonP,t.neonB,t.neonG,t.neonY];s.slab(t.gold,8,e,-8.7,8.5,.02,6.3);for(let X=0;X<7;X++)for(let lt=0;lt<5;lt++)s.floor((X+lt)%2?q[((X+lt+1)/2+lt)%4]:t.rubber,3.8+X*1.2+.04,3.8+(X+1)*1.2-.04,-11.8+lt*1.24+.04,-11.8+(lt+1)*1.24-.04,e+.03);s.cyl(t.dark,8,e+3.05,-8.7,.012,.012,.55,5);let $=new Is(.42,2);s.add(t.mirror,$,8,e+2.75,-8.7);for(let X=0;X<22;X++){let lt=h()*6.28;s.ball(T(q),8+w(lt)*(1+h()*6),e+3.55,-8.7+b(lt)*(1+h()*4.4),.06,6)}for(let[X,lt]of[[1.6,t.neonP],[14,t.neonB]])for(let Nt of[-3.5]){s.slab(t.dark,X,e,Nt,1,1.9,.8);for(let[ne,pe]of[[.5,.34],[1.3,.26]]){let Me=new Pe(pe,pe,.04,18);Me.rotateX(Math.PI/2),s.add(t.stone,Me,X,e+ne,Nt-.41);let Xt=new Dn(pe,.025,6,24);s.add(lt,Xt,X,e+ne,Nt-.43)}Z(X,Nt,1,.8),wt(X,Nt,.7,2.1)}s.slab(t.dark,8,e,-4.1,2.6,1,.8),s.slab(t.neonP,8,e+.3,-4.52,2.3,.06,.02),s.slab(t.neonB,8,e+.6,-4.52,2.3,.06,.02);for(let X of[-.7,.7])s.cyl(t.rubber,8+X,e+1,-4.1,.3,.3,.03,22),s.cyl(t.red,8+X,e+1.03,-4.1,.09,.09,.006,12);s.slab(t.stone,8,e+1,-4.1,.4,.06,.5),Z(8,-4.1,2.6,.8,1.03);for(let X of[.25,2.75])for(let[lt,Nt,ne,pe]of[[8,-14.47,14.9,.04],[8,-3.03,14.9,.04]])for(let Me of X<1?[[lt-4.4,ne/2-1.6],[lt+4.4,ne/2-1.6]]:[[lt,ne]])s.slab(X<1?t.neonB:t.neonP,Me[0],e+X,Nt,Me[1],.05,pe);di(1.2,-12.6,-Math.PI/2,2,t.curtainBlue,t.rosePink),di(14.4,-12.6,Math.PI/2,2,t.curtainBlue,t.rosePink),_("Танцуют все, кто нашёл вход",8,e+2.1,-3,Math.PI,3.4,.7,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif",kt.s)}{for(let O of[-11.5,-8.7,-5.9])s.slab(t.bulb,23,e+i-.06,O,6,.05,.16);let W=(O,q,$=.36)=>{let X=new Pe($,$,.24,20);X.rotateX(Math.PI/2),s.add(t.rubber,X,O,e+$,q);let lt=new Pe($*.55,$*.55,.26,12);lt.rotateX(Math.PI/2),s.add(t.stone,lt,O,e+$,q)};{jt(22.6,-4.6,9.6,3.2),Jt(t.carBlack,22.6,e+.3,-4.6,8.2,.62,1.9,0,.16),Jt(t.carBlack,22.6+.5,e+.88,-4.6,5.6,.62,1.7,0,.18);for(let $ of[-1,1]){for(let X=0;X<5;X++)s.slab(t.fake,22.6-1.75+X*1.08,e+1,-4.6+$*.853,.94,.36,.02);for(let X of[-2.9,2.9])W(22.6+X,-4.6+$*.86);s.slab(t.gold,22.6,e+.62,-4.6+$*.955,7.6,.04,.015);for(let X of[-.62,.62])s.ball($<0?t.bulb:t.red,22.6+$*4.06,e+.66,-4.6+X,.11,10)}Z(22.6,-4.6,8.3,1.95)}{jt(19.6,-10.6,5,3),Jt(t.carRed,19.6,e+.28,-10.6,4.1,.42,1.8,0,.14),Jt(t.carRed,19.6-1.35,e+.55,-10.6,1.4,.24,1.7,0,.1),Jt(t.carRed,19.6+1.6,e+.55,-10.6,.9,.26,1.7,0,.1);for(let $ of[-1,1]){Jt(t.carRed,19.6+.2,e+.55,-10.6+$*.82,2.2,.24,.14,0,.05);for(let X of[-1.3,1.3])W(19.6+X,-10.6+$*.82,.34);for(let[X,lt]of[[-2.04,t.bulb],[2.04,t.beak]])s.ball(lt,19.6+X,e+.56,-10.6+$*.6,.1,10)}for(let $ of[-.42,.42])Jt(t.sofa,19.6+.35,e+.42,-10.6+$,.55,.16,.62),Jt(t.sofa,19.6+.68,e+.5,-10.6+$,.16,.62,.62),An(19.6+.32,-10.6+$,Math.PI/2,.56,[19.6+.3,-10.6+($<0?-1.35:1.35)]);{let $=new ln(1.5,.42);$.rotateX(-.5),s.add(t.glass,$,19.6-.55,e+1,-10.6,-Math.PI/2);let X=new Dn(.17,.02,6,20);X.rotateY(Math.PI/2),s.add(t.dark,X,19.6-.22,e+.86,-10.6+.42)}Z(19.6,-10.6,4.15,1.85,.79)}{s.slab(t.wood,28.4,e+.8,-13.6,2.6,.08,.7),Ot(t.dark,28.4,-13.6,2.5,.6,.8,.08);for(let $=0;$<6;$++)s.slab(T([t.red,t.navy,t.flower2,t.stone]),28.4-1+$*.4,e+.88,-13.6+(h()-.5)*.2,.24,.08+h()*.2,.16);Z(28.4,-13.6,2.6,.7,.9),wt(28.4,-13.6,1.35,1.3);for(let[$,X]of[[29.4,3],[28.6,2]])for(let lt=0;lt<X;lt++){let Nt=new Dn(.26,.12,8,20);Nt.rotateX(Math.PI/2),s.add(t.rubber,Nt,$,e+.13+lt*.24,-7.6)}Te.push([29.4,-7.6,.4],.74),Te.push([28.6,-7.6,.4],.5)}_(`Лимузин длиннее,
чем дорога до магазина`,30,e+2.1,-10.4,-Math.PI/2,2.9,.9,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",nn.e),s.floor(t.flower2,24.6,24.7,-13.4,-7.6,e+.012)}return mp({M:t,zone:(W,O,q,$)=>F(r[W],O,q,$),get B(){return s},FB:Ie,HB:li,F:_t,H:Sn,sit:fe,tun:Ct,mhall:le,mmod:se,mroad:Ft,mtv:Vt,hall:Q,lamp:ee,plant:Rt,sign:_,shadow:jt,solid:Z,circles:Te,armchair:Vi,rugAt:Ei,duck:Ge,bench2:B,couch:di,zones:ye}),F(r.low,_t,Sn,0),ke(_e)})(),ze={};for(let h in r)ze[h]=new gn,n.add(ze[h]),r[h].build(ze[h],new Set([t.glass,t.ao,t.shade,t.grass,t.gravel,t.sky,t.bulb,t.pool]),new Map([[t.ao,1],[t.shade,1],[t.pool,4],[t.glass,5]]));for(let[h,w]of ye)ze[h].add(w);{ze.low.add(Oe),ze.pw.add(po);let h=new qo(t);h.slab(t.wood,0,0,0,.46,.18,.04),h.slab(t.wood,0,.01,.2,.42,.02,.4);for(let b of[-.2,.2])h.slab(t.wood,b,.01,.2,.02,.14,.4);h.ball(t.gold,0,.09,-.03,.02,6),h.box(t.gold,.12,.09,-.022,.03,.05,.01),h.slab(t.paper,0,.035,.16,.26,.008,.3);let w=new gn;h.build(w),w.position.set(.76,_t+.5,-10.1),ze.low.add(w),ze.drawer=w}return ze}var fh=[{x:3.9,z:6.55,lv:0,room:"hall",to:[-6,-20,0,-1],text:"В музей"},{x:-6,z:-19.4,lv:-1,room:"mhall",to:[3.4,6.55,1.57,0],text:"В холл"}],dh=[{room:"mroad",x:9.5,z:-25.2,r:2.6,url:"https://www.tiktok.com/@rp_mir_afina",text:"Открыть ТикТок"},{room:"mroad",x:23.6,z:-21.2,r:1.5,url:"https://www.tiktok.com/@rp_mir_afina",text:"Смотреть в ТикТоке, часть"},{room:"mmod",x:-12.3,z:-20,r:2.1,film:"/dom/video/zahvat-2.mp4",title:"Захват карты",text:"Смотреть эдит"}],$o={x:-48,z:-10.75},ph={x:.76,z:-10.5};var dv=new Di({color:"#4d86d8",transparent:!0,opacity:.5,depthWrite:!1}),mh=(n,t)=>{let e=new gl(t,n-2*t,3,8);return e.translate(0,-n/2,0),e},Ol={head:new bn(.15,16,12),body:mh(.6,.06),limb:mh(.42,.042),arm:mh(.31,.036)};function yh(n,t){let e=t||dv,i=new gn,r=new gn;i.add(r);let s=(p,x,g,m,y)=>{let A=new Le(p,e);return A.position.set(g,m,y),A.renderOrder=3,x.add(A),A};s(Ol.body,r,0,.6,0),s(Ol.head,r,0,.75,0);let o=(p,x,g,m)=>{let y=new gn;y.position.set(x,g,0),r.add(y),s(p,y,0,0,0);let A=new gn;return A.position.y=-m,y.add(A),s(p,A,0,0,0),[y,A]},a=[-1,1].map(p=>o(Ol.limb,p*.09,0,.41)),l=[-1,1].map(p=>o(Ol.arm,p*.13,.53,.3)),c=Qn(512,96,(p,x,g)=>{p.font="600 46px system-ui, sans-serif";let m=Math.min(x-8,p.measureText(n).width+44);p.fillStyle="rgba(16,18,22,.62)",p.beginPath(),p.moveTo((x-m)/2,10),p.lineTo((x+m)/2,10),p.lineTo((x+m)/2,g-10),p.lineTo((x-m)/2,g-10),p.fill(),p.fillStyle="#fff",p.textAlign="center",p.textBaseline="middle",p.fillText(n,x/2,g/2+2,x-40)}),u=new Xn(c);u.colorSpace=rn;let f=new Bo(new Zr({map:u,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));f.scale.set(1.5,1.5*96/512,1),f.renderOrder=6,i.add(f);let d={g:i,hip:r,legs:a,arms:l,tag:f,name:n,dispose(){u.dispose(),f.material.dispose(),this.hush?.()}};return kl(d,0,0),d}function kl(n,t,e,i=0){let r=e?Math.sin(e):0;if(n.hip.position.y=t?t+.06:.83-Math.abs(r)*.02,n.tag.position.y=n.hip.position.y+1.16,n.bub&&(n.bub.position.y=n.tag.position.y+.16+n.bub.scale.y/2),n.legs.forEach(([s,o],a)=>{let l=a?-r:r;s.rotation.x=t?1.5:l*.55,o.rotation.x=t?-1.45:-Math.max(0,-l)*.7}),i>0&&!t){let s=Math.min(1,i/.3);n.legs.forEach(([o,a],l)=>{o.rotation.x=s*(l?.75:.35),a.rotation.x=-s*1.1})}n.arms.forEach(([s,o],a)=>{let l=a?r:-r;s.rotation.x=t?.5:l*.45,s.rotation.z=(a?1:-1)*.13,o.rotation.x=t?.8:.22,i>0&&!t&&(s.rotation.z=(a?1:-1)*(.13+Math.min(1,i/.3)*1.1))})}function gp(n,t,e){n.hush?.();let i=640,r=44,s=Qn(i,10,()=>{}),o=s.getContext("2d");o.font=`600 ${r}px system-ui, sans-serif`;let a=i-56,l=[],c="",u=A=>{for(;o.measureText(A).width>a&&A.length>1;){let v=A.length-1;for(;v>1&&o.measureText(A.slice(0,v)).width>a;)v--;l.push(A.slice(0,v)),A=A.slice(v)}return A};for(let A of t.split(" ")){let v=c?c+" "+A:A;o.measureText(v).width<=a?c=v:(c&&l.push(c),c=u(A))}c&&l.push(c),l.length>3&&(l.length=3,l[2]=l[2].slice(0,-1)+"…");let f=l.length*r*1.25+40,d=Math.max(...l.map(A=>o.measureText(A).width))+48,p=Qn(i,f,A=>{A.fillStyle="rgba(250,250,246,.95)",A.beginPath();let v=(i-d)/2;A.moveTo(v,6),A.lineTo(v+d,6),A.lineTo(v+d,f-22),A.lineTo(i/2+14,f-22),A.lineTo(i/2,f-4),A.lineTo(i/2-14,f-22),A.lineTo(v,f-22),A.fill(),A.fillStyle="#17181c",A.font=`600 ${r}px system-ui, sans-serif`,A.textAlign="center",A.textBaseline="middle",l.forEach((C,z)=>A.fillText(C,i/2,16+r*1.25*(z+.5)))}),x=new Xn(p);x.colorSpace=rn,x.generateMipmaps=!1,x.minFilter=Tn,x.wrapS=x.wrapT=yn;let g=new Zr({map:x,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),m=new Bo(g);m.scale.set(1.9,1.9*f/i,1),m.renderOrder=7,m.position.y=n.tag.position.y+.16+m.scale.y/2,n.g.add(m),n.bub=m;let y=setTimeout(()=>{n.hush(),e()},7e3);n.hush=()=>{clearTimeout(y),n.g.remove(m),x.dispose(),g.dispose(),n.bub=n.hush=null},e()}var vp=["#8fb8ff","#ffb38a","#9be2a5","#f3a4d0","#ffe08a","#8fe0e6","#c9b1ff","#ff9f9f"],_p=n=>vp[[...n].reduce((t,e)=>t*31+e.codePointAt(0)>>>0,7)%vp.length];function bp(n,{bubble:t,near:e,unlock:i,touch:r}){let s=0,o=!0,a=!1,l=!1,c=0,u=!1,f=0,d=0,p=new Map,x=()=>window.Auth?.me?.username,g=n("talkL"),m=(nt,S,P)=>{let gt=document.createElement(nt);return S&&(gt.className=S),P!==void 0&&(gt.textContent=P),gt},y=nt=>{n("talkE").textContent=nt||"",n("talkE").hidden=!nt},A=()=>{n("talkN").hidden=!c,n("talkN").textContent=c>9?"9+":c,n("talkBtn").setAttribute("aria-label",c?`Чат, новых сообщений: ${c}`:"Чат")},v=()=>{n("talk0").hidden=p.size>0};function C(nt,S){if(u)return;let P=n("feed"),gt=m("div"),Mt=m("b","",nt);for(Mt.style.color=_p(nt),gt.append(Mt," "+S),P.append(gt);P.childNodes.length>3;)P.firstChild.remove();setTimeout(()=>gt.remove(),8e3)}function z(nt,S){if(p.has(nt.i))return;let P=m("div","msg"),gt=m("div","mh"),Mt=m("b","",nt.n),K=new Date(nt.a);if(Mt.style.color=_p(nt.n),gt.append(Mt,m("time","",Number.isNaN(+K)?"":K.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}))),nt.n===x()||window.Auth?.isAdmin){let ut=m("button","del","Удалить");ut.type="button",ut.setAttribute("aria-label","Удалить сообщение: "+nt.t.slice(0,40)),ut.onclick=async()=>{ut.disabled=!0;try{await Auth.rpc("dom_chat_del",{p_token:Auth.token,p_id:nt.i}),P.remove(),p.delete(nt.i),v()}catch(At){ut.disabled=!1,y(String(At.message||At).slice(0,120))}},gt.append(ut)}P.append(gt,m("div","mt",nt.t));let bt=g.scrollHeight-g.scrollTop-g.clientHeight<60;g.append(P),p.set(nt.i,P),(bt||nt.n===x())&&(g.scrollTop=g.scrollHeight),!S&&nt.n!==x()&&(t(nt.n,nt.t),C(nt.n,nt.t),u||(c++,A()))}async function E(){if(a||l||!x())return;a=!0;let nt=d;try{let S=await Auth.rpc("dom_chat_get",{p_token:Auth.token,p_after:s});if(nt!==d)return;for(let P of Array.isArray(S?.m)?S.m:[])Number.isFinite(P.i)&&typeof P.n=="string"&&typeof P.t=="string"&&(z({i:P.i,n:P.n.slice(0,40),t:P.t.slice(0,200),a:P.a},o),s=Math.max(s,P.i));if(Array.isArray(S?.ids)){let P=new Set(S.ids);for(let[gt,Mt]of p)P.has(gt)||(Mt.remove(),p.delete(gt))}o=!1,v(),f=Date.now()+(u?2500:e()?4e3:1e4)}catch(S){f=Date.now()+15e3,/find the function|does not exist|PGRST202/i.test(S.message||"")&&(l=!0,n("talkBtn").hidden=!0)}finally{a=!1}}function N(nt){nt===u||nt&&l||(u=nt,n("talk").hidden=!nt,n("talkBtn").setAttribute("aria-expanded",nt),document.body.classList.toggle("talking",nt),nt?(i(),c=0,A(),n("feed").replaceChildren(),f=0,y(),v(),g.scrollTop=g.scrollHeight,r||n("talkT").focus()):(n("talkT").blur(),n("talkBtn").focus({preventScroll:!0}),n("talkBtn").blur()))}n("talkBtn").onclick=()=>N(!u),n("talkX").onclick=()=>N(!1),n("talk").addEventListener("keydown",nt=>{nt.stopPropagation(),nt.key==="Escape"&&N(!1)}),n("talkF").onsubmit=async nt=>{nt.preventDefault();let S=n("talkT").value.trim(),P=n("talkOk");if(!(!S||P.disabled)){P.disabled=!0,y();try{await Auth.rpc("dom_say",{p_token:Auth.token,p_body:S}),n("talkT").value="",await E(),g.scrollTop=g.scrollHeight}catch(gt){y(String(gt.message||gt).slice(0,120))}P.disabled=!1,r||n("talkT").focus()}};let Q=window.visualViewport;if(Q){let nt=()=>n("talk").style.setProperty("--kb",Math.max(0,innerHeight-Q.height-Q.offsetTop)+"px");Q.addEventListener("resize",nt),Q.addEventListener("scroll",nt)}return{poll:E,show:N,get due(){return!l&&Date.now()>=f},get open(){return u},reset(){d++,s=0,o=!0,f=0,c=0,p.clear(),g.replaceChildren(n("talk0")),n("feed").replaceChildren(),A(),N(!1)}}}var Gl=["Сегодня — это раньше, чем завтра","Если долго идти вперёд, рано или поздно окажешься не здесь.","Чем больше дом, тем дальше холодильник.","Вчера я уже был. Завтра ещё не проверял.","Я никогда не опаздываю. Просто остальные приходят раньше меня.","Половина дела лучше, чем треть, но хуже, чем всё.","Прежде чем открыть дверь, убедись, что она закрыта.","Стул придумал человек, который устал стоять.","Не бойся прыгать через стулья. Бойся стульев, которые прыгают через тебя.","Лестница ведёт вверх только тех, кто не идёт вниз.","Ночью темно не потому, что поздно, а потому, что свет выключили.","Кто рано встаёт, тот весь день об этом рассказывает.","Будущее наступит, даже если его не звать.","Отложи дело на завтра, и завтра у тебя уже будет план.","Памятник ставят тому, кто никуда не торопится. Я торопился, поэтому сразу гора.","Круглый кабинет хорош тем, что в угол не поставят.","Я не спорю. Я объясняю, почему уже прав.","Домашнее задание не волк, но смотрит так же.","Чтобы найти выход, сначала надо войти.","План был хороший. Жаль, что он не познакомился с реальностью.","Тишина это когда слышно, как думает холодильник.","Самый короткий путь тот, по которому уже не надо идти.","Любую карту можно понять, если перестать держать её вверх ногами.","Я запомнил всё, кроме того, что забыл.","Если тебя никто не видит, проверь: возможно, ты дома один.","Дождь идёт, а мы стоим. Кто из нас быстрее?","Сон это тренировка перед тем, чтобы ещё полежать.","Понедельник начинается в воскресенье вечером. Я засекал.","Великие люди тоже искали второй носок.","Ошибиться может каждый, но у меня это выходит увереннее.","Утка молчит не потому, что ей нечего сказать, а потому, что она золотая.","Если бассейн слишком глубокий, значит, пол слишком низкий.","Деньги любят счёт, а я люблю, когда он сходится.","Скромность украшает. Поэтому портретов всего восемнадцать.","Хороший совет ничего не стоит, поэтому я раздаю их пачками.","Последняя страница становится первой, если открыть книгу с конца."];function Vl(n){let t=["title",[0]];for(let p=1;p<Gl.length;p+=2)t.push(Gl[p+1]===void 0?[p]:[p,p+1]);t.length%2&&t.push([]);let e=()=>innerWidth>=700,i=0,r=null,s=(p,x,g)=>{let m=document.createElement(p);return x&&(m.className=x),g&&(m.textContent=g),m};function o(p){let x=s("div","pg"),g=t[p];if(g==="title")return x.classList.add("ttl"),x.append(s("h2","","Большая книга мыслей"),s("p","","Записано в этом доме"),s("small","","Первая цитата настоящая. Остальные придуманы для смеха.")),x;if(!g?.length)x.classList.add("ttl"),x.append(s("p","","Здесь будет следующая мысль. Она уже в пути."));else{p===1&&x.classList.add("one");for(let m of g)x.append(s("blockquote","","«"+Gl[m].replace(/\.$/,"")+"»"))}return x.append(s("i","no",String(p))),x}function a(p=0){let x=e();x&&(i-=i%2),i=Math.max(0,Math.min(t.length-(x?2:1),i));let g=n("bookP");g.className=x?"two":"",g.replaceChildren(o(i),...x?[o(i+1)]:[]),p&&(g.offsetWidth,g.classList.add(p>0?"fwd":"rev")),n("bookB").disabled=i===0,n("bookF").disabled=i+(x?2:1)>=t.length,n("bookN").textContent=`Страница ${x?`${i} и ${i+1}`:i} из ${t.length-1}`}let l=p=>{let x=i;i+=p*(e()?2:1),a(p),i===x&&(n("bookP").className=e()?"two":"")},c=()=>{r=document.activeElement,i=e()?0:1,a(),n("book").hidden=!1,n("bookF").focus()},u=()=>{n("book").hidden=!0,r?.focus?.()};n("bookB").onclick=()=>l(-1),n("bookF").onclick=()=>l(1),n("bookX").onclick=u,n("book").onclick=p=>{p.target===n("book")&&u()},n("book").addEventListener("keydown",p=>{if(p.key==="ArrowRight"||p.key==="PageDown")l(1);else if(p.key==="ArrowLeft"||p.key==="PageUp")l(-1);else if(p.key==="Escape")u();else{p.stopPropagation();return}p.preventDefault(),p.stopPropagation()});let f=null,d=n("bookP");return d.addEventListener("pointerdown",p=>{f=p.clientX}),d.addEventListener("pointerup",p=>{if(f===null)return;let x=p.clientX-f;f=null,Math.abs(x)>40&&l(x<0?1:-1)}),d.addEventListener("pointercancel",()=>{f=null}),addEventListener("resize",()=>{n("book").hidden||a()}),{open:c,close:u,get at(){return i},pages:t}}function Ap(n,t){let e=n("film"),i=n("filmV"),r=n("filmN"),s=null,o=null,a=0;function l(){a++,e.hidden=!0;try{i.pause?.()}catch{}i.removeAttribute("src");try{i.load?.()}catch{}s&&(URL.revokeObjectURL(s),s=null),o?.focus?.()}async function c(u,f){t(),o=document.activeElement;let d=++a;n("filmT").textContent=u,e.hidden=!1,n("filmX").focus(),r.hidden=!1,r.textContent="Загружаю…";try{let p=f;if(typeof f=="function"){let g=await f(m=>{d===a&&(r.textContent="Загружаю: "+m+" %")});if(d!==a)return;p=s=URL.createObjectURL(g)}i.src=p,i.play?.()?.catch?.(()=>{d===a&&(r.hidden=!1,r.textContent="Нажми на видео, чтобы начать")})}catch{d===a&&(r.textContent="Эдит не загрузился. Закрой экран и попробуй ещё раз")}}return i.onplaying=()=>{r.hidden=!0},i.onerror=()=>{i.getAttribute("src")&&(r.hidden=!1,r.textContent="Эдит не загрузился. Закрой экран и попробуй ещё раз")},n("filmX").onclick=l,e.onclick=u=>{u.target===e&&l()},e.addEventListener("keydown",u=>{u.key==="Escape"&&(l(),u.preventDefault()),u.stopPropagation()}),{open:c,close:l,get on(){return!e.hidden}}}async function Sp(){{let c=Vl(u=>document.getElementById(u));document.getElementById("nglBook").onclick=c.open}if(!document.documentElement.hasAttribute("data-site")||!window.Auth)return;let n=c=>document.getElementById(c),t=c=>{n("impS").textContent=c},e=n("json"),i=null;window.Site||(window.Site={toast:t}),n("imp").hidden=!1,n("impIn").onclick=()=>Auth.openLogin("login"),n("impOut").onclick=()=>Auth.logout(),n("impAdd").onclick=()=>{e.value="",e.click()};let r=()=>{let c=Auth.me,u=Auth.isAdmin;n("impIn").hidden=!!c,n("impOut").hidden=!c,n("impAdd").hidden=!u,n("impOk").hidden=!(u&&i)};await Auth.ready,Auth.onChange(c=>{i=null,r(),t(c?`Вы вошли: ${c.username}`:"")});let s=c=>typeof c=="string"&&c.length<12e5&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c),o=(c,u,f)=>Number.isFinite(c)&&c>=u&&c<=f,a=(c,u)=>typeof c=="string"?c.slice(0,u):"",l=c=>c.wall+`
`+c.title;e.onchange=async()=>{let c=e.files[0];if(c){i=null;try{let u=JSON.parse(await c.text());if(u?.format!=="hoichikov4-dom-add"||!Array.isArray(u.items)||!u.items.length||u.items.length>60)throw 0;i=u.items.map(f=>{if(!s(f.image)||!/^[a-z]+(-[nsew])?$/.test(f.wall)||!o(f.u,0,60)||!o(f.v,0,12)||!o(f.w,.4,4.6))throw 0;return{image:f.image,wall:f.wall,u:f.u,v:f.v,w:f.w,ar:["4:5","1:1","orig"].includes(f.ar)?f.ar:"4:5",frame:a(f.frame,10),title:a(f.title,60),sub:a(f.sub,80),shift:o(f.shift,0,1)?f.shift:.5,ph:0,img:!0,...o(f.fr,2,64)?{fr:f.fr|0}:{}}}),t(`В файле картин: ${i.length}. Прежние останутся на местах.`)}catch{i=null,t("Файл не подошёл. Нужен файл с новыми картинами.")}r()}},n("impOk").onclick=async()=>{let c=n("impOk"),u={p_token:Auth.token};c.disabled=!0;try{let f=await Auth.rpc("dom_get",u);if(!f||!Array.isArray(f.items))throw new Error("расстановка не прочиталась");let d=new Set(f.items.map(l)),p=i.filter(y=>!d.has(l(y)));if(!p.length){t("Эти картины уже висят."),i=null;return}let x=[...f.items],g=0;for(let{image:y,...A}of p){let v="p"+[...crypto.getRandomValues(new Uint8Array(8))].map(C=>C.toString(16).padStart(2,"0")).join("");t(`Загружаю ${++g} из ${p.length}`),await Auth.rpc("dom_image_put",{...u,p_key:v,p_data:y}),x.push({...A,k:v})}if((await Auth.rpc("dom_save",{...u,p_items:x,p_rev:f.rev})).conflict)throw new Error("расстановку только что изменили, попробуйте ещё раз");t(`Сохранено. Добавлено картин: ${p.length}, всего ${x.length}.`),i=null}catch(f){t("Не сохранилось: "+String(f.message||f).slice(0,140))}finally{c.disabled=!1,r()}}}var pv={"4:5":.8,"1:1":1},ds=[{id:"gold",name:"Золото",sw:"linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)",prof:[[0,.015],[.018,.03],[.03,.026],[.075,.07],[.095,.074],[.105,.06],[.13,.05],[.14,0]]},{id:"wood",name:"Дерево",sw:"#6b4024",prof:[[0,.02],[.012,.032],[.016,.03],[.07,.05],[.085,.04],[.09,0]]},{id:"white",name:"Белая",sw:"#fbfaf6",prof:[[0,.02],[.015,.035],[.08,.045],[.09,.035],[.092,0]]},{id:"black",name:"Чёрная",sw:"#1c1b1a",prof:[[0,.03],[.004,.04],[.032,.04],[.035,0]]},{id:"none",name:"Без рамы",sw:"transparent",prof:[[0,.035],[.001,.035],[.002,0]]}],xh=1.005,Mp=.046,wh=.05,gh=224/1024,mv=n=>{let t=(ds.find(e=>e.id===n)||ds[0]).prof;return t[t.length-1][0]};function Ep(n,t,e,i=0){i&&(e=[...e,[e[e.length-1][0],-i]]);let r=[],s=[],o=[],a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let c=0;c<4;c++){let u=a[c],f=a[(c+1)%4],d=[[0,-1],[1,0],[0,1],[-1,0]][c];for(let p=0;p+1<e.length;p++){let[x,g]=e[p],[m,y]=e[p+1],A=(S,P,gt)=>[S[0]*(n/2+P),S[1]*(t/2+P),gt],v=[A(u,m,y),A(f,m,y),A(f,x,g),A(u,x,g)],C=Math.hypot(m-x,y-g)||1,z=-(y-g)/C,E=(m-x)/C,N=[d[0]*z,d[1]*z,E],Q=c%2?t:n,nt=[[0,m*3],[Q,m*3],[Q,x*3],[0,x*3]];for(let S of[0,1,2,0,2,3])r.push(...v[S]),s.push(...N),o.push(...nt[S])}}let l=new je;return l.setAttribute("position",new be(r,3)),l.setAttribute("normal",new be(s,3)),l.setAttribute("uv",new be(o,2)),l}var oo={};function yv(n){if(oo[n])return oo[n];let t=[["#6d7f7a","#36454a"],["#94785a","#4a3a30"],["#6f7690","#343a4e"],["#8a6a66","#46302f"]][n%4],e=us(40+n),i=Qn(512,640,(r,s,o)=>{let a=r.createRadialGradient(s*.4,o*.34,30,s/2,o/2,o*.72);a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),r.fillStyle=a,r.fillRect(0,0,s,o);for(let c=0;c<260;c++){r.strokeStyle=`rgba(${e()>.5?"255,255,255":"0,0,0"},${e()*.05})`,r.lineWidth=8+e()*22;let u=e()*s,f=e()*o;r.beginPath(),r.moveTo(u,f),r.lineTo(u+(e()-.5)*130,f+(e()-.5)*130),r.stroke()}let l=(c,u,f,d)=>{let p=r.createLinearGradient(f,0,d,0);return p.addColorStop(0,c),p.addColorStop(1,u),p};r.fillStyle=l("#4f565e","#2d3238",60,450),r.beginPath(),r.moveTo(34,o),r.bezierCurveTo(44,500,110,466,196,440),r.lineTo(316,440),r.bezierCurveTo(402,466,468,500,478,o),r.fill(),r.fillStyle="#ece7dc",r.beginPath(),r.moveTo(200,436),r.lineTo(312,436),r.lineTo(256,566),r.fill(),r.fillStyle="#5d6b7c",r.beginPath(),r.moveTo(244,452),r.lineTo(268,452),r.lineTo(276,540),r.lineTo(256,566),r.lineTo(236,540),r.fill(),r.fillStyle=l("#3f464d","#262a2f",160,350);for(let c of[-1,1])r.beginPath(),r.moveTo(256+c*58,432),r.lineTo(256+c*92,470),r.lineTo(256+c*66,492),r.lineTo(256+c*2,572),r.fill();r.fillStyle=l("#c9bfae","#8f8677",206,306),r.fillRect(212,356,88,66),r.beginPath(),r.ellipse(256,420,44,26,0,0,7),r.fill(),r.fillStyle=l("#e0d7c8","#a89f90",170,345),r.beginPath(),r.moveTo(172,236),r.bezierCurveTo(170,130,342,130,340,236),r.bezierCurveTo(340,320,304,392,256,392),r.bezierCurveTo(208,392,172,320,172,236),r.fill(),r.font="600 25px system-ui, sans-serif",r.textAlign="center",r.fillStyle="rgba(255,255,255,.8)",r.fillText("место для портрета",256,610)});return oo[n]=i}var Hl=new ln(1,1),xv=new Ne(1,1,1),ea=class ea{constructor(t,e,i){this.d=t,this.M=e,this.side=i,this.g=new gn,this.src=null,this.pic=new Le(Hl,new an({toneMapped:!1})),this.shadow=new Le(Hl,e.shade),this.shadow.renderOrder=2,this.fr=new Le(new je,e.gold),this.back=new Le(Hl,e.dark),this.plate=new Le(Hl,new an({toneMapped:!1})),this.block=new Le(xv,e.gold),this.onFrame=!1,this.lift=0,this.sel=new Le(new je,new an({color:"#4c86ff",toneMapped:!1})),this.sel.visible=!1,this.g.add(this.shadow,this.back,this.pic,this.fr,this.block,this.plate,this.sel),this.crop=[0,0],this.setImage(null),this.refresh()}get grid(){let t=this.d.fr||0;return t>1?[8,Math.ceil(t/8)]:[1,1]}get ir(){return this.src?this.src.width/this.grid[0]/(this.src.height/this.grid[1]):.8}frame(t){let e=this.d.fr,i=Math.floor(t*8)%e;return i===this.fi?!1:(this.fi=i,this.cell(i),!0)}cell(t){let[e,i]=this.grid;this.pic.material.map.offset.set((t%e+this.crop[0])/e,1-((t/e|0)+1-this.crop[1])/i)}get ratio(){return this.d.ar==="orig"?Math.max(.4,Math.min(2.5,this.ir)):pv[this.d.ar]||.8}get w(){return this.d.w}get h(){return this.d.w/this.ratio}get b(){return mv(this.d.frame)}setImage(t){this.pic.material.map&&this.pic.material.map.dispose(),this.src=t;let e=this.d.img&&!t,i=()=>e?oo.wait||(oo.wait=Qn(8,10,(a,l,c)=>{a.fillStyle="#4a4640",a.fillRect(0,0,l,c)})):yv(this.d.ph||0),r=t||i(),s=Math.min(1,(this.d.fr?1280:this.side)*(this.d.w>2.4?1.25:1)/Math.max(r.width,r.height));s<1&&(r=Qn(Math.round(r.width*s),Math.round(r.height*s),(a,l,c)=>{a.imageSmoothingQuality="high",a.drawImage(t||i(),0,0,l,c)}));let o=new Xn(r);o.colorSpace=rn,o.anisotropy=4,this.pic.material.map=o,this.pic.material.needsUpdate=!0}refresh(){let{w:t,h:e,d:i,b:r}=this,s=ds.find(d=>d.id===i.frame)||ds[0],o=this.M;this.pic.scale.set(t,e,1),this.pic.position.z=s.prof[0][1]-.004,this.back.scale.set(t+r,e+r,1),this.back.position.z=.004,this.lift=i.v-e/2-r<xh?Mp:0;let a=[t,e,i.frame,this.lift].join();a!==this.key&&(this.key=a,this.fr.geometry.dispose(),this.fr.geometry=Ep(t,e,s.prof,this.lift),this.fr.material={gold:o.gold,wood:o.wood,white:o.trim,black:o.dark,none:o.paper}[s.id],this.sel.geometry.dispose(),this.sel.geometry=Ep(t+2*r+.02,e+2*r+.02,[[0,.012],[0,.05],[.022,.05],[.022,.012]])),this.shadow.scale.set((t+2*r)*1.42,(e+2*r)*1.36,1),this.shadow.position.set(0,-.07,.001-this.lift);let l=this.pic.material.map,c=this.ratio,u=this.ir,f=i.shift??.5;if(l.repeat.set(1,1),l.offset.set(0,0),u>c+.001?(l.repeat.x=c/u,l.offset.x=(1-c/u)*f):u<c-.001&&(l.repeat.y=u/c,l.offset.y=(1-u/c)*(1-f)),this.d.fr&&this.src){let[d,p]=this.grid;this.crop=[l.offset.x,l.offset.y],l.repeat.x/=d,l.repeat.y/=p,l.generateMipmaps=!1,l.minFilter=Tn,this.fi=-1,this.cell(0)}this.label(),this.place()}get cropped(){return this.src&&Math.abs(this.ir-this.ratio)>.01?this.ir>this.ratio?"x":"y":""}label(){let{title:t,sub:e}=this.d,i=(t||"")+`
`+(e||"");if(this.plate.visible=this.block.visible=!!(t||e),ea.ver++,i===this.lk)return;this.lk=i;let r=this.plate.material;if(r.map&&r.map.dispose(),!this.plate.visible)return;let s=Qn(1024,224,(a,l,c)=>{let u=a.createLinearGradient(0,0,l,c);u.addColorStop(0,"#e8cc84"),u.addColorStop(.5,"#d2ad58"),u.addColorStop(1,"#c1984a"),a.fillStyle=u,a.fillRect(0,0,l,c),a.strokeStyle="rgba(80,54,14,.55)",a.lineWidth=6,a.strokeRect(13,13,l-26,c-26),a.fillStyle="#33240c",a.textAlign="center",a.textBaseline="middle";let f=(p,x,g,m)=>{if(p){do a.font=`${m} ${g}px Georgia, 'Times New Roman', serif`,g-=2;while(a.measureText(p).width>l-90&&g>22);a.fillText(p,l/2,x,l-70)}};a.font="700 78px Georgia, 'Times New Roman', serif";let d=(t||"").split(" ");if(!e&&d.length>1&&a.measureText(t).width>l-90){let p=1,x=1e9;for(let g=1;g<d.length;g++){let m=Math.abs(d.slice(0,g).join(" ").length-d.slice(g).join(" ").length);m<x&&(x=m,p=g)}f(d.slice(0,p).join(" "),74,72,700),f(d.slice(p).join(" "),154,72,700)}else f(t,e?84:114,78,700),f(e,t?160:114,50,400)}),o=new Xn(s);o.colorSpace=rn,o.anisotropy=4,r.map=o,r.needsUpdate=!0}place(){let t=ei(this.d.wall);if(!t)return;if(this.d.v-this.h/2-this.b<xh!=!!this.lift)return this.refresh();let e=t.at(this.d.u),i=t.sag(this.w+2*this.b,this.d.u)+.004+this.lift;ea.ver++,this.g.position.set(e.x+e.nx*i,t.fy+this.d.v,e.z+e.nz*i),this.g.rotation.y=Math.atan2(e.nx,e.nz),this.setPlate()}get pw(){return this.w>2.4?Math.min(1.1,this.w*.26):Math.min(.62,Math.max(.3,this.w*.56))}setPlate(){let t=this.pw,e=t*gh,i=this.h/2+this.b,r=ds.find(l=>l.id===this.d.frame)||ds[0];this.plate.scale.set(t,e,1);let s,o,a=-.004-this.lift;this.onFrame?(s=-i+Math.max(e,this.b)/2,o=Math.max(...r.prof.map(l=>l[1]))+.012,a=0):(s=-i-wh-e/2,o=this.d.v+s-e/2<xh?Mp-this.lift+.012:.012),this.plate.position.set(0,s,o),this.block.scale.set(t,e,o-a-.001),this.block.position.set(0,s,(o+a-.001)/2)}static plates(t){for(let e of t){if(!e.plate.visible)continue;let i=ei(e.d.wall),r=e.pw/2+.01,s=e.d.v-e.h/2-e.b-wh,o=s-e.pw*gh,a=e.d.u,l=(u,f,d,p)=>a+r>u&&a-r<f&&s>d&&o<p,c=o<.22||i.block.some(u=>l(u.u0,u.u1,u.v0,u.v1))||t.some(u=>u!==e&&u.d.wall===e.d.wall&&l(u.d.u-u.w/2-u.b,u.d.u+u.w/2+u.b,u.d.v-u.h/2-u.b,u.d.v+u.h/2+u.b));c!==e.onFrame&&(e.onFrame=c,e.setPlate())}}hit(t,e){let i=new Y(0,0,1).applyAxisAngle(new Y(0,1,0),this.g.rotation.y),r=e.dot(i);if(r>-1e-5)return null;let s=this.g.position.clone().addScaledVector(i,.04),o=s.clone().sub(t).dot(i)/r;if(o<0)return null;let a=t.clone().addScaledVector(e,o).sub(s),l=a.x*i.z-a.z*i.x,c=.02;return Math.abs(l)<this.w/2+this.b+c&&Math.abs(a.y)<this.h/2+this.b+c?{t:o,x:l,y:a.y}:null}dispose(){this.pic.material.map?.dispose(),this.plate.material.map?.dispose(),this.fr.geometry.dispose(),this.sel.geometry.dispose()}};Yh(ea,"ver",0);var Ds=ea;function Wl(n,t){let e=null;for(let i of Fi)for(let r of i.hits(n,t)){let s=n.y-i.fy+t.y*r.t;r.u<0||r.u>i.L||s<0||s>i.H||e&&r.t>=e.t||i.open.some(o=>r.u>o.u0&&r.u<o.u1&&s>o.v0&&s<o.v1)||(e={wall:i,u:r.u,v:s,t:r.t,front:r.front})}return e}function ur(n,t,e,i,r){let s=n.w/2+n.b,o=n.h/2+n.b,a=o+.12,l=t.H-o-.4,c=.06;if(a>l)return null;let u=/oval$/.test(t.id),f=u?s:s+.1,d=t.L-f;if(f>d)return null;let p=(C,z,E)=>Math.max(z,Math.min(E,C));e=p(e,f,d),i=p(i,a,l);let x=[...t.block,...r.filter(C=>C!==n&&C.d.wall===t.id).map(C=>{let z=C.w/2+C.b+c,E=C.h/2+C.b+c,N=C.plate.visible&&!C.onFrame?wh+C.pw*gh:0;return{u0:C.d.u-z,u1:C.d.u+z,v0:C.d.v-E-N,v1:C.d.v+E}})],g=(C,z)=>C>=f-1e-6&&C<=d+1e-6&&z>=a-1e-6&&z<=l+1e-6&&!x.some(E=>C+s>E.u0+1e-4&&C-s<E.u1-1e-4&&z+o>E.v0+1e-4&&z-o<E.v1-1e-4);if(g(e,i))return{u:e,v:i};let m=[e,f,d],y=[i,a,l];for(let C of x)m.push(C.u0-s,C.u1+s),y.push(C.v0-o,C.v1+o);let A=null,v=1e9;for(let C of m)for(let z of y){let E=Math.hypot(C-e,(z-i)*1.3);E<v&&g(C,z)&&(v=E,A={u:C,v:z})}return A}function Tp(n,t,e,i){let r=null,s=1e9;for(let o of Fi)if(o.room===t)for(let a=.4;a<o.L;a+=.35){let l=Math.max(2,e.y-o.fy),c=ur(n,o,a,l,i);if(!c||Math.abs(c.v-l)>.7)continue;let u=o.at(c.u),f=Math.hypot(u.x-e.x,u.z-e.z);f<s-.01&&(s=f,r={wall:o.id,...c})}return r}var vh=()=>[["hall-n",2.05,2.1,1.15],["hall-n",7.45,2.1,1.15],["hall-w",6.5,2.35,.9],["hall-e",1.5,2.35,.9],["gallery-w",2.15,2.1,1.05],["gallery-w",4.6,2.1,1.25],["gallery-w",8,2.2,1.5],["gallery-w",10.6,2.1,1.05],["gallery-n",3.4,2.1,1.2],["gallery-n",6.4,2.1,1.2],["gallery-e",3.4,2.1,1.05],["gallery-e",6.8,2.1,1.05],["library-n",4.75,2.42,.95],["library-w",7.2,2.1,1.05],["library-w",11.5,2.1,1.05],["oval",7.6,2.1,1.15],["oval",-7.6,2.1,1.15],["big-n",4,2.2,1.5],["big-n",7,2.3,1.8],["big-n",10,2.2,1.5],["big-w",7,2.2,1.6],["cab-w",3.25,2.2,1.5],["dining-n",8,2.2,1.4],["dining-e",4.9,2.2,1.6]].map(([n,t,e,i],r)=>({id:"p"+r,wall:n,u:t<0?ei(n).L+t:t,v:e,w:i,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:r%4,img:!1}));var ft=n=>document.getElementById(n),Fs=(n,t,e)=>Math.max(t,Math.min(e,n)),hi=matchMedia("(pointer: coarse)").matches,fr=matchMedia("(prefers-reduced-motion: reduce)").matches,Rn=ft("view"),Zn=document.documentElement.hasAttribute("data-site"),Gi=!Zn,Mh=0,da=!1,$l=new Set,Si;try{Si=new Lo({canvas:Rn,antialias:!0,powerPreference:"high-performance"})}catch(n){throw ft("nogl").hidden=!1,Sp(),n}Si.toneMapping=Xi;Si.shadowMap.enabled=!0;Si.shadowMap.type=Ml;Si.shadowMap.autoUpdate=!1;Si.shadowMap.needsUpdate=!0;var Yl=Math.min(devicePixelRatio||1,hi?1.6:2),fi=new fl,un=new Fn(64,1,.08,420);un.rotation.order="YXZ";var Jl;{let n=Qn(16,512,(e,i,r)=>{let s=e.createLinearGradient(0,0,0,r);s.addColorStop(0,"#5f97cf"),s.addColorStop(.34,"#9cc4e6"),s.addColorStop(.5,"#e2eef4"),s.addColorStop(1,"#cfe0cf"),e.fillStyle=s,e.fillRect(0,0,i,r)}),t=new Xn(n);t.colorSpace=rn,Jl=new Le(new bn(390,24,16),new an({map:t,side:On,fog:!1,toneMapped:!1,depthWrite:!1})),Jl.renderOrder=-1,fi.add(Jl)}fi.fog=new hl("#dbe9ee",60,260);var Lh=sp();for(let n of["facade","roof","ceil","plinth"])Lh[n].shadowSide=Ln;var hr=wp(fi,Lh),Hp=new _l("#ffffff","#e9e3d8",2.1),wv={club:.75,obs:1,safe:1.5,tun:1.6,sit:1.6,gar:1.7,mhall:1.9,mmod:1.7,mroad:1.9,mtv:1.1};fi.add(Hp);var pr=new Sl("#fff7ea",1.7);pr.position.set(29,49,54);pr.castShadow=!0;pr.shadow.mapSize.set(hi?2048:3072,hi?2048:3072);Object.assign(pr.shadow.camera,{left:-68,right:68,top:46,bottom:-46,near:1,far:195});pr.shadow.bias=-6e-4;pr.shadow.normalBias=.035;fi.add(pr);var Eh=Array.from({length:5},()=>{let n=new Al("#ffe6bd",1,11,1.7);return fi.add(n),n}),Cp=-1,Wp=[],ys={x:0,z:0,lv:0};function gv(){Cp!==Ds.ver&&(Ds.plates(Ye),Cp=Ds.ver);let n=Xe(pt.x,pt.z,pt.lv),t=hh(n);if(_i>0){let r=Xe(ys.x,ys.z,ys.lv);r!==n&&(t=[...new Set([...t,...hh(r)])])}ch.map((r,s)=>[Math.hypot(r[0]-pt.x,r[1]-pt.z)+(r[3]===2&&pt.lv>=0||(r[3]||0)===pt.lv?0:60),s]).sort((r,s)=>r[0]-s[0]).slice(0,5).map(r=>r[1]).sort((r,s)=>r-s).forEach((r,s)=>{let[o,a,l,c,u]=ch[r];Eh[s].position.set(o,u||(c===2?ae+.6:c<0?Ie+2.7:c?ae+2.6:_t+2.9),a),Eh[s].intensity=l});let e=Si.shadowMap.needsUpdate,i=n==="yard";for(let r in hr)r!=="drawer"&&(hr[r].visible=e||(r==="ext"?t.some(s=>s!=="dn"):t.includes(r)));Hp.intensity=wv[n]||2.1,cp(t,n,pt.x),Wp=t;for(let r of Ye)r.g.visible=t.includes(uh(ei(r.d.wall).room))&&!(i&&Math.hypot(r.g.position.x-pt.x,r.g.position.z-pt.z)>24);for(let r of Cn.values())r.g.visible=Ov(r,t)}var oa=(()=>{let n=null,t=new Promise(i=>{if(Zn)return i(!1);try{let r=indexedDB.open("hoichikov4_dom",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv"),r.onsuccess=()=>{n=r.result,i(!0)},r.onerror=()=>i(!1),r.onblocked=()=>i(!1)}catch{i(!1)}}),e=(i,r)=>t.then(s=>s?new Promise((o,a)=>{let l=n.transaction("kv",i),c=r(l.objectStore("kv"));l.oncomplete=()=>o(c.result),l.onerror=l.onabort=()=>a(l.error)}):void 0);return{ok:t,get:i=>e("readonly",r=>r.get(i)),set:(i,r)=>e("readwrite",s=>s.put(r,i)),del:i=>e("readwrite",r=>r.delete(i))}})(),Ye=[],pa=new Map,Rp=0,zp=!0,qp=()=>Ye.map(n=>({...n.d}));function Th(){zp&&(zp=!1,en("Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».",7e3))}function Bn(){if(Zn){da=!0,ft("pubBtn").hidden=!Gi;return}clearTimeout(Rp),Rp=setTimeout(async()=>{if(!await oa.ok)return Th();try{await oa.set("layout",qp())}catch{Th()}},350)}var Xp=(n,t)=>{pa.set(n,t),Zn||oa.set("img:"+n,t).catch(Th)},nc=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("img")),i.src=n});function ma(n,t){let e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,r=Math.min(1,t/Math.max(e,i));return Qn(Math.max(1,Math.round(e*r)),Math.max(1,Math.round(i*r)),(s,o,a)=>{s.fillStyle="#fff",s.fillRect(0,0,o,a),s.imageSmoothingQuality="high",s.drawImage(n,0,0,o,a)})}async function vv(n){let t=URL.createObjectURL(n);try{let e=ma(await nc(t),1280);return{c:e,url:e.toDataURL("image/jpeg",.86)}}finally{URL.revokeObjectURL(t)}}var Yp=4.6,Jp=n=>n.w>2.4?1600:1280,_v=hi?800:1280,Kt=null,hn=!1;function Os(n){let t=new Ds(n,Lh,_v);return Ye.push(t),fi.add(t.g),t.g.traverse(e=>{e.castShadow=!1}),Re(),t}function Kl(n){Ye.splice(Ye.indexOf(n),1),fi.remove(n.g),n.dispose(),Ds.ver++,Kt===n&&Mi(null),Re()}var ao=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Pp=(n,t)=>typeof n=="string"?n.slice(0,t):"",Bs=(n,t,e,i)=>Number.isFinite(n)?Fs(n,t,e):i;function Zp(n){let t=n&&ei(n.wall);return t?{id:ao(),k:typeof n.k=="string"&&/^[a-z0-9]{6,40}$/.test(n.k)?n.k:void 0,wall:t.id,u:Bs(n.u,0,t.L,1),v:Bs(n.v,0,t.H,1.9),w:Bs(n.w,.4,Yp,1),ar:["4:5","1:1","orig"].includes(n.ar)?n.ar:"4:5",frame:ds.some(e=>e.id===n.frame)?n.frame:"gold",title:Pp(n.title,60),sub:Pp(n.sub,80),shift:Bs(n.shift,0,1,.5),ph:Bs(n.ph,0,3,0)|0,img:!!n.img,fr:Bs(n.fr,0,64,0)|0||void 0}:null}function mr(n){let t=ei(n.d.wall),e=ur(n,t,n.d.u,n.d.v,Ye);return e&&Object.assign(n.d,e),n.refresh(),!!e}async function ic(n,t,e){if(!Gi)return;if(n=[...n].filter(o=>!o.type||o.type.startsWith("image/")),!n.length)return en("Это не картинка. Подойдут JPG, PNG и WebP.");xr(!0);let i=null,r=0,s=0;for(let o of n){let a;try{a=await vv(o)}catch{r++;continue}let l=t;if(t=null,!l&&e){let c={id:ao(),wall:e.wall.id,u:e.u,v:e.v,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1};l=Os(c);let u=ur(l,e.wall,e.u,e.v,Ye);u?Object.assign(c,u):(Kl(l),l=null),e=null}if(!l){let c=Xe(pt.x,pt.z,pt.lv),u=bv(),f=Ye.filter(d=>!d.d.img).map(d=>({q:d,s:d.g.position.distanceTo(u)+(ei(d.d.wall).room===c?0:100)})).sort((d,p)=>d.s-p.s)[0];if(f&&(f.s<100||!ti[c]))l=f.q;else{l=Os({id:ao(),wall:"gallery-w",u:1,v:1.8,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1});let d=null;for(let p of[c,"gallery","hall","oval","library","ugal","uhall","big"])if(ti[p]&&(d=Tp(l,p,u,Ye)))break;if(!d){Kl(l),s++;continue}Object.assign(l.d,d)}}l.d.img=!0,l.d.fr=void 0,l.d.k=ao(),l.setImage(a.c),l.d.shift=l.ir<l.ratio?.2:.5,l.refresh(),Xp(l.d.id,a.url),i=l,Re()}Bn(),i&&(Mi(i),Av(i)||aa(i)),r?en(r===n.length?"Картинка не открылась. Попробуйте JPG или PNG.":`Не открылось файлов: ${r}. Попробуйте JPG или PNG.`):s&&en("На стенах больше нет места. Уменьшите или уберите часть портретов.")}var pt={x:0,z:30,y:0,lv:0,yaw:0,pitch:.04},Zi=new Set,ki={x:0,y:0},tn=null,ni=!0,Re=()=>{ni=!0},Ip=()=>new Y(0,0,-1).applyEuler(un.rotation);function bv(){let n=Wl(un.position,Ip());return n?un.position.clone().addScaledVector(Ip(),n.t):un.position.clone()}function Av(n){let t=n.g.position.clone().project(un);return t.z<1&&Math.abs(t.x)<.8&&t.y>-.75&&t.y<.8&&n.g.position.distanceTo(un.position)<9&&Wl(un.position,n.g.position.clone().sub(un.position).normalize())?.wall.id===n.d.wall}var Dh=(n,t)=>{let e=(t-n)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function Bh(n,t,e,i=0,r=pt.lv,s=900){fn=null;let o=r!==pt.lv||Math.hypot(n-pt.x,t-pt.z)>12||Xe(n,t,r)!==Xe(pt.x,pt.z,pt.lv)||jo(Xe(n,t,r));fr||o?(Object.assign(pt,{x:n,z:t,yaw:e,pitch:i,lv:r,y:Oi(n,t,r)}),tn=null,o&&!fr&&(Rn.classList.remove("fade"),Rn.offsetWidth,Rn.classList.add("fade"))):tn={t:0,ms:s,a:{...pt},x:n,z:t,dyaw:Dh(pt.yaw,e),pitch:i},Re()}function aa(n){let t=ei(n.d.wall).lv,e=t===2?yp(ei(n.d.wall).room,n.g.position.y,n.g.position.z):t,i=n.g.rotation.y,r=Math.tan(un.fov*Math.PI/360),s=n.h+2*n.b+.5,o=n.w+2*n.b+.3,a=nm()?.5:.66,l=Fs(Math.max(s/(2*r*a),o/(2*r*un.aspect*.8)),1.1,5.5),c={x:0,z:0};for(;;l-=.25)if(c.x=n.g.position.x+Math.sin(i)*l,c.z=n.g.position.z+Math.cos(i)*l,l<1.1||Xe(c.x,c.z,e)===ei(n.d.wall).room){let u={...c};if(cr(u,e),l<1.1||Math.hypot(u.x-c.x,u.z-c.z)<.05)break}cr(c,e),Bh(c.x,c.z,Math.atan2(c.x-n.g.position.x,c.z-n.g.position.z),Math.atan2(n.g.position.y-Oi(c.x,c.z,e)-Uh,Math.hypot(c.x-n.g.position.x,c.z-n.g.position.z)),e)}var Sv=n=>n==="yard"?ih:ti[n]||Ul[n];function sc(n){let t=Sv(n),[e,i,r]=t.at;Bh(e,i,r,ti[n]?.03:.04,t.lv||0),$i()}var Uh=1.62,sa=Uh,fn=null,Lp=null,Dp=null;function Nh(){if(hn||tn)return null;let n=Xe(pt.x,pt.z,pt.lv),t=null,e=1.5;for(let i of ro){let r=i.x-pt.x,s=i.z-pt.z,o=Math.hypot(r,s);o>=e||i.lv!==pt.lv||Xe(i.x,i.z,i.lv)!==n||kv(i)||o>.5&&(-Math.sin(pt.yaw)*r-Math.cos(pt.yaw)*s)/o<.25||(e=o,t=i)}return t}var $p=(n,t,e,i,r,s)=>{fr?(Object.assign(pt,{x:n,z:t,yaw:e,pitch:i}),tn=null):tn={t:0,ms:r,a:{...pt},x:n,z:t,dyaw:Dh(pt.yaw,e),pitch:i,...s},Re()};function Kp(n){hn||(fn=n,$i(),$p(n.x,n.z,n.yaw??pt.yaw,Math.max(-.25,Math.min(.12,pt.pitch)),650))}function ya(){if(!fn)return;let n={x:fn.out[0],z:fn.out[1]};cr(n,pt.lv),fn=null,$p(n.x,n.z,pt.yaw,pt.pitch,380,{hold:!0})}var jp=()=>{if(fn)ya();else{let n=Nh();n&&Kp(n)}},Qp=4.6,jl=9,Mv=4.2,tm=7.6,We=0,bi=0,Ql=0,la=()=>fn||tn?0:xp(pt.x,pt.z,pt.lv,We);function Ev(n,t){let e=pt.x,i=pt.z,r=Oi(e,i,pt.lv),s=!!bi||We>la()+.01;pt.x+=n,pt.z+=t,cr(pt,pt.lv,We);let o=Nl(pt.x,pt.z,pt.lv);o===1&&!so(pt.x,pt.z)&&(o=0);let a=Oi(pt.x,pt.z,o),l=r-a;if(l<-.62&&We+l<-Tv||!o&&We>3&&Bp(pt.x,pt.z)&&!Bp(e,i)){pt.x=e,pt.z=i;return}if(pt.lv=o,s||l>.3){let c=pt.y+We;We=Math.max(0,We+l),pt.y=c-We,o===0&&l>3&&cr(pt,0,We)}}var Tv=.06,Bp=(n,t)=>Math.abs(n)<5.6&&t>8.3&&t<11.1;function rc(){if(!(xs||hn)){if(fn)return ya();tn||bi||We>la()+.01||($i(),bi=oh(pt.x,pt.z,pt.lv,We)?tm:Qp,Ql=(Ql+1)%8,Ns=Math.min(Ns,Math.max(Date.now(),dm+900)),Re())}}var Cv=2.7,ia=new Di({color:"#4d86d8",transparent:!0}),ii=yh(" ",ia);ii.tag.visible=ii.g.visible=!1;fi.add(ii.g);var yr=!1,_i=0,_h=[0,0];try{yr=localStorage.getItem("hoichikov4_dom_view")==="3"}catch{}dp(()=>Re());function oc(n){yr=n,ft("cam").setAttribute("aria-pressed",n),ft("cam").lastElementChild.textContent=n?"Вид из глаз":"Вид со стороны";try{localStorage.setItem("hoichikov4_dom_view",n?"3":"1")}catch{}Re()}function Rv(n){let t=pt.x,e=pt.z,i=pt.y+sa+We,r=yr&&!hn&&!xs,s=Math.sin(pt.yaw)*Math.cos(pt.pitch),o=Math.cos(pt.yaw)*Math.cos(pt.pitch),a=-Math.sin(pt.pitch),l=0;if(r){let f=pt.lv,d=Xe(t,e,f);for(let p=.15;p<=Cv;p+=.15){let x=t+s*p,g=e+o*p;if(f=Nl(x,g,f),f===1&&!so(x,g)&&(f=0),!lh(x,i+a*p+.1*p,g,f,d))break;d=Xe(x,g,f),l=p,ys.lv=f}}_i=l<_i||fr?l:Math.min(l,_i+(l-_i)*Math.min(1,n*7)+.002),ys.x=t+s*_i,ys.z=e+o*_i,un.position.set(ys.x,i+(a+.1)*_i,ys.z),un.rotation.set(pt.pitch,pt.yaw,0),un.updateMatrixWorld(),ii.g.visible=_i>.75;{let f=Math.min(1,.35+(_i-.75)*.9),d=f<1;ia.opacity=f,ia.transparent!==d&&(ia.transparent=d,ia.needsUpdate=!0)}let c=Math.hypot(t-_h[0],e-_h[1]),u=ii.walk;return _h=[t,e],ii.walk=c>.002&&c<1?(u||0)+c*3.4:0,ii.g.visible&&(ii.g.position.set(t,pt.y+We,e),ii.g.rotation.y=pt.yaw,kl(ii,fn?fn.h:0,ii.walk,bi?Math.max(.01,We-la()):0)),l-_i>.003||ii.g.visible&&!!ii.walk}var em={x:1,y:1,flip:!1},Ai={...em};try{let n=JSON.parse(localStorage.getItem("hoichikov4_dom_look")||"null");n&&Object.assign(Ai,{x:Bs(n.x,.3,3,1),y:Bs(n.y,.3,3,1),flip:!!n.flip})}catch{}function bh(n,t,e,i){let r=Ai.flip?-1:1;pt.yaw+=n*e*Ai.x*r,pt.pitch=Fs(pt.pitch+t*i*Ai.y*r,-1.35,1.35),Re()}var ps=0,ms=0,nm=()=>Kt&&hn&&innerWidth<760?ft("panel").offsetHeight:0;function ca(){ps=innerWidth,ms=innerHeight,Si.setPixelRatio(Yl),Si.setSize(ps,ms,!1),un.aspect=ps/ms,un.fov=ps<ms?78:62;let n=nm();n?un.setViewOffset(ps,ms,0,n/2,ps,ms):un.clearViewOffset(),un.updateProjectionMatrix(),Re()}var Up=0,ql=0,Xl=0;function Ch(n){requestAnimationFrame(Ch);let t=n-Up,e=Math.min(.05,t/1e3);if(Up=n,tn){tn.t=Math.min(1,tn.t+e*1e3/tn.ms);let c=tn.t<.5?2*tn.t**2:1-(2-2*tn.t)**2/2,u=tn.a;pt.x=u.x+(tn.x-u.x)*c,pt.z=u.z+(tn.z-u.z)*c,pt.yaw=u.yaw+tn.dyaw*c,pt.pitch=u.pitch+(tn.pitch-u.pitch)*c,pt.y=Oi(pt.x,pt.z,pt.lv),tn.t>=1&&(tn=null),ni=!0}let i=ki.x,r=ki.y,s=(...c)=>c.some(u=>Zi.has(u));s("KeyW","ArrowUp")&&(r+=1),s("KeyS","ArrowDown")&&(r-=1),s("KeyD")&&(i+=1),s("KeyA")&&(i-=1),s("ArrowLeft")&&(pt.yaw+=e*1.9,ni=!0),s("ArrowRight")&&(pt.yaw-=e*1.9,ni=!0);let o=Math.hypot(i,r);if(o>.05&&fn&&ya(),o>.05&&!tn?.hold){tn=null,$i();let c=(sh(pt.x,pt.z,pt.lv)&&We<.3?2:s("ShiftLeft","ShiftRight")?7.5:Xe(pt.x,pt.z,pt.lv)==="yard"?5.4:We>0&&We>la()+.01?Mv:3.2)*e/Math.max(1,o),u=Math.sin(pt.yaw),f=Math.cos(pt.yaw),d=(i*f-r*u)*c,p=(-i*u-r*f)*c,x=Math.ceil(Math.hypot(d,p)/.12);for(let g=0;g<x;g++)Ev(d/x,p/x);ni=!0}let a=Oi(pt.x,pt.z,pt.lv);Math.abs(a-pt.y)>.002?(pt.y+=(a-pt.y)*Math.min(1,e*12),ni=!0):pt.y=a;let l=fn?fn.h+.74:Uh;if(Math.abs(l-sa)>.002&&(sa+=(l-sa)*(fr?1:Math.min(1,e*8)),ni=!0),bi||We>0){let c=la();if(bi||We>c){let u=We;We+=bi*e-jl*e*e/2,bi-=jl*e;let f=ah(Xe(pt.x,pt.z,pt.lv));We>f&&bi>0&&(We=Math.max(f,u),bi=0),ni=!0}We<=c&&bi<=0&&(We!==c&&(ni=!0),We=c,bi=0)}if(Vv(n)&&(ni=!0),Gv(e)&&(ni=!0),Wv(e)&&(ni=!0),!ni){ql=Xl=0;return}ni=Rv(e),gv(),Jl.position.copy(un.position),Si.render(fi,un),Fv(),t<200&&(ql+=t,++Xl===45&&(ql/Xl>27&&Yl>.8&&(Yl=Math.max(.8,Yl*.8),ca()),ql=Xl=0))}var Np=new Wo,Us=new Map,Jn=null,lo=null,Ji=()=>document.pointerLockElement===Rn;function dr(n,t){Np.setFromCamera(new Lt(n/ps*2-1,1-t/ms*2),un);let{origin:e,direction:i}=Np.ray,r=Wl(e,i),s=null;for(let o of Ye){let a=o.g.visible&&o.hit(e,i);a&&(!s||a.t<s.t)&&(!r||a.t<r.t+.05)&&(s={p:o,...a})}return{wall:r&&r.front?r:null,hit:s}}Rn.addEventListener("pointerdown",n=>{if(Ji()){let e=dr(ps/2,ms/2).hit;e&&e.t<9&&aa(e.p);return}if(n.button)return;si(),document.activeElement?.blur?.();try{Rn.setPointerCapture(n.pointerId)}catch{}if(Us.set(n.pointerId,{x:n.clientX,y:n.clientY}),tn=null,Us.size===2&&hn&&Kt){let[e,i]=[...Us.values()];lo={d:Math.hypot(e.x-i.x,e.y-i.y),w:Kt.d.w},Jn=null;return}if(Us.size>1)return;let t=dr(n.clientX,n.clientY).hit;Jn={x:n.clientX,y:n.clientY,move:!1,hit:t,grab:null},hn&&t&&(t.p===Kt||!hi)&&(t.p!==Kt&&Mi(t.p),Jn.grab={x:t.x,y:t.y})});Rn.addEventListener("pointermove",n=>{if(Ji()){bh(-n.movementX,-n.movementY,.0022,.0022);return}let t=Us.get(n.pointerId);if(!t){if(!hi){let r=dr(n.clientX,n.clientY).hit;Rn.style.cursor=r?hn?"grab":"pointer":""}return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,lo){let[r,s]=[...Us.values()];r&&s&&Fh(lo.w*Math.hypot(r.x-s.x,r.y-s.y)/lo.d);return}Jn&&(!Jn.move&&Math.hypot(n.clientX-Jn.x,n.clientY-Jn.y)<6||(Jn.move||(Jn.move=!0,$i()),Jn.grab?(zv(n.clientX,n.clientY),Rn.style.cursor="grabbing"):hi?bh(e,i,.0052,.0026):bh(e,i,.0036,.0036)))});function im(n){if(!Us.delete(n.pointerId))return;if(lo){Us.size<2&&(lo=null,Jn=null,Bn());return}let t=Jn;if(Jn=null,Rn.style.cursor="",!t||n.type==="pointercancel"){t?.grab&&Bn();return}if(t.move){t.grab&&Bn();return}if(hn)t.hit?(t.hit.p===Kt&&hi&&aa(Kt),Mi(t.hit.p)):Mi(null);else if(t.hit&&t.hit.t<14)aa(t.hit.p);else if(!hi&&Rn.requestPointerLock)try{Rn.requestPointerLock()?.catch?.(()=>{})}catch{}}Rn.addEventListener("pointerup",im);Rn.addEventListener("pointercancel",im);document.addEventListener("pointerlockchange",()=>{ft("cross").hidden=!Ji(),Ji()&&$i()});function zv(n,t){let e=dr(n,t).wall;if(!e||!Kt)return;let i=e.wall,r=e.u-Jn.grab.x,s=e.v-Jn.grab.y,o=Ye.filter(c=>c!==Kt&&c.d.wall===i.id).map(c=>c.d.v),a=o.find(c=>Math.abs(c-s)<.07);a!==void 0&&(s=a);let l=ur(Kt,i,r,s,Ye);l&&(Object.assign(Kt.d,{wall:i.id,...l}),Kt.place(),Re())}Rn.addEventListener("wheel",n=>{n.preventDefault(),hn&&Kt&&Fh(Kt.d.w*(n.deltaY<0?1.05:.952))},{passive:!1});function Fh(n){if(!Kt)return;let t={...Kt.d};Kt.d.w=Fs(Math.round(n*100)/100,.4,Yp),(!mr(Kt)||Math.hypot(Kt.d.u-t.u,Kt.d.v-t.v)>.8)&&(Kt.d=Object.assign(Kt.d,t),Kt.refresh()),ft("size").value=Kt.d.w,Oh(),Bn(),Re()}{let n=ft("joy"),t=ft("knob"),e=null,i=s=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(s.clientX-o.left-a)/a,c=(s.clientY-o.top-a)/a,u=Math.hypot(l,c);u>1&&(l/=u,c/=u),ki.x=Math.abs(l)<.12?0:l,ki.y=Math.abs(c)<.12?0:-c,t.style.transform=`translate(${l*a*.6}px,${c*a*.6}px)`};n.addEventListener("pointerdown",s=>{e=s.pointerId;try{n.setPointerCapture(e)}catch{}i(s),s.preventDefault()}),n.addEventListener("pointermove",s=>{s.pointerId===e&&i(s)});let r=s=>{s.pointerId===e&&(e=null,ki.x=ki.y=0,t.style.transform="")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),hi&&document.body.classList.add("touch")}addEventListener("keydown",n=>{if(!xs){if(n.target.closest?.("input,textarea,select")){n.key==="Escape"&&n.target.blur();return}if(!(n.ctrlKey||n.metaKey||n.altKey))if(/^(Key[WASD]|Arrow|Shift)/.test(n.code)){if(hn&&Kt&&n.shiftKey&&n.code.startsWith("Arrow")){Pv(n.code),n.preventDefault();return}Zi.add(n.code),n.code.startsWith("Arrow")&&n.preventDefault()}else if(n.code==="Space"){let t=n.target.closest?.("button,a,[role=button]"),e=!1;try{e=!!t?.matches(":focus-visible")}catch{}if(e||!ft("big").hidden||!ft("note").hidden||!ft("book").hidden||!ft("film").hidden)return;n.preventDefault(),t?.blur?.(),n.repeat||rc()}else n.code==="KeyF"?jp():n.code==="KeyV"&&!n.repeat?oc(!yr):n.code==="KeyG"?ft("drawer").hidden?ft("read").hidden?ft("play").hidden||ft("play").click():ft("read").click():qh():n.code==="KeyT"?Zn&&(n.preventDefault(),ua.show(!0)):n.code==="KeyM"?fo(ft("big").hidden):n.code==="KeyE"?xr(!hn):n.key==="Escape"?Kt?Mi(null):si():(n.key==="Delete"||n.key==="Backspace")&&hn&&Kt&&Vh(Kt)}});addEventListener("keyup",n=>Zi.delete(n.code));addEventListener("blur",()=>Zi.clear());function Pv(n){let e=ur(Kt,ei(Kt.d.wall),Kt.d.u+(n==="ArrowRight"?.05:n==="ArrowLeft"?-.05:0),Kt.d.v+(n==="ArrowUp"?.05:n==="ArrowDown"?-.05:0),Ye);e&&(Object.assign(Kt.d,e),Kt.place(),Bn(),Re())}addEventListener("dragover",n=>{n.preventDefault()});addEventListener("drop",n=>{if(n.preventDefault(),!n.dataTransfer.files.length)return;let t=dr(n.clientX,n.clientY);ic(n.dataTransfer.files,t.hit&&!t.hit.p.d.img?t.hit.p:null,t.wall)});addEventListener("paste",n=>{if(n.target.closest?.("input,textarea"))return;let t=[...n.clipboardData?.files||[]];t.length&&ic(t,Kt&&!Kt.d.img?Kt:null)});var Fp=0;function en(n,t=4200,e,i){let r=ft("toast");if(r.replaceChildren(n),e){let s=document.createElement("button");s.textContent=e,s.onclick=()=>{r.hidden=!0,i()},r.append(s)}r.hidden=!1,clearTimeout(Fp),Fp=setTimeout(()=>{r.hidden=!0},t)}function $i(){ft("hint").hidden=!0}function si(){ft("big").hidden=!0,ft("menu").hidden=!0,ft("look").hidden=!0,ft("setBtn").setAttribute("aria-expanded","false"),ft("fileBtn").setAttribute("aria-expanded","false")}function xr(n){n===hn||n&&!Gi||(hn=n,n&&ya(),n&&Ji()&&document.exitPointerLock(),document.body.classList.toggle("edit",n),ft("editBtn").textContent=n?"Готово":"Расставить портреты",ft("editBtn").setAttribute("aria-pressed",n),ft("addBtn").hidden=!n,n?($i(),um.includes(Xe(pt.x,pt.z,pt.lv))&&sc("hall"),Ye.length||en("Стены пустые. Нажмите «Добавить» и выберите картинки.")):Mi(null),Re())}function Oh(){Kt&&(ft("sizeOut").textContent=`${Math.round(Kt.w*100)} × ${Math.round(Kt.h*100)} см`)}function Mi(n){Kt&&(Kt.sel.visible=!1);let t=Kt;Kt=n,ft("panel").hidden=!n,document.body.classList.toggle("has-sel",!!n),n&&(n.sel.visible=!0,ft("pTitle").value=n.d.title,ft("pSub").value=n.d.sub,ft("size").value=n.d.w,Oh(),kh()),(!!t!=!!n||n)&&ca(),Re()}function kh(){let n=Kt;ft("pick").textContent=n.d.img?"Заменить картинку":"Выбрать картинку",ft("pick").classList.toggle("main",!n.d.img),ft("arRow").hidden=!n.d.img;for(let e of ft("frames").children)e.setAttribute("aria-checked",e.dataset.id===n.d.frame);for(let e of ft("ratios").children)e.setAttribute("aria-checked",e.dataset.id===n.d.ar);let t=n.cropped;ft("shiftRow").hidden=!t,ft("shiftL").textContent=t==="x"?"Кадр левее или правее":"Кадр выше или ниже",ft("shift").value=n.d.shift}for(let n of ds){let t=document.createElement("button");t.type="button",t.dataset.id=n.id,t.setAttribute("role","radio"),t.title=n.name,t.setAttribute("aria-label",n.name),t.innerHTML=`<i style="background:${n.sw}"></i>`,t.onclick=()=>{let e=Kt.d.frame;Kt.d.frame=n.id,mr(Kt)||(Kt.d.frame=e,Kt.refresh(),en("С этой рамой портрет здесь не помещается.")),kh(),Bn(),Re()},ft("frames").append(t)}for(let n of ft("ratios").children)n.onclick=()=>{let t=Kt.d.ar;Kt.d.ar=n.dataset.id,mr(Kt)||(Kt.d.ar=t,Kt.refresh(),en("Так портрет здесь не помещается. Уменьшите его.")),Oh(),kh(),Bn(),Re()};ft("pTitle").oninput=n=>{Kt.d.title=n.target.value.slice(0,60),Kt.refresh(),Bn(),Re()};ft("pSub").oninput=n=>{Kt.d.sub=n.target.value.slice(0,80),Kt.refresh(),Bn(),Re()};ft("size").oninput=n=>Fh(+n.target.value);ft("shift").oninput=n=>{Kt.d.shift=+n.target.value,Kt.refresh(),Bn(),Re()};var sm=null,Gh=n=>{sm=n,ft("file").value="",ft("file").multiple=!n,ft("file").click()};ft("pick").onclick=()=>Gh(Kt);ft("addBtn").onclick=()=>Gh(null);ft("file").onchange=n=>ic(n.target.files,sm);ft("done").onclick=()=>Mi(null);function Vh(n){let t={...n.d},e=n.src;Kl(n),Bn(),en("Портрет убран.",6e3,"Вернуть",()=>{let i=Os(t);e&&i.setImage(e),mr(i),xr(!0),Mi(i),Bn()})}ft("del").onclick=()=>Vh(Kt);ft("editBtn").onclick=()=>xr(!hn);ft("sit").onclick=jp;ft("cam").onclick=()=>{$i(),oc(!yr)};oc(yr);ft("jump").onpointerdown=n=>{n.preventDefault(),rc()};ft("jump").onclick=n=>{n.detail||rc()};function rm(){ft("lx").value=Ai.x,ft("ly").value=Ai.y,ft("lf").checked=Ai.flip,ft("lxo").textContent=Math.round(Ai.x*100)+"%",ft("lyo").textContent=Math.round(Ai.y*100)+"%"}function ac(n){Object.assign(Ai,n),rm();try{localStorage.setItem("hoichikov4_dom_look",JSON.stringify(Ai))}catch{}}ft("lx").oninput=n=>ac({x:+n.target.value});ft("ly").oninput=n=>ac({y:+n.target.value});ft("lf").onchange=n=>ac({flip:n.target.checked});ft("lr").onclick=()=>ac(em);rm();ft("setBtn").onclick=()=>{let n=!ft("look").hidden;si(),ft("look").hidden=n,ft("setBtn").setAttribute("aria-expanded",!n)};ft("fileBtn").onclick=()=>{let n=ft("menu"),t=n.hidden;si(),n.hidden=!t,ft("fileBtn").setAttribute("aria-expanded",!n.hidden)};ft("mSave").onclick=()=>{si();let n={format:"hoichikov4-dom",version:1,items:Ye.map(i=>({...i.d,image:i.d.img?pa.get(i.d.id):void 0}))},t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));t.href=e,t.download="dom-portrety.json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e4)};ft("mOpen").onclick=()=>{si(),ft("json").value="",ft("json").click()};ft("json").onchange=async n=>{let t=n.target.files[0];if(t)try{let e=JSON.parse(await t.text());if(!/^hoichikov4-dom(-add)?$/.test(e?.format)||!Array.isArray(e.items))throw 0;e.add=e.format.endsWith("-add");let i=Hh();if(e.add){let r=await ec(e.items.slice(0,120),s=>s.image,!0);return en(r?`Добавлено картин: ${r}. Прежние на своих местах.`+(Zn?" Нажмите «Сохранить на сайте».":""):"Эти картины уже висят.",9e3,r?"Убрать новые":"",()=>tc(i))}await ec(e.items.slice(0,120),r=>r.image),en("Расстановка открыта.",7e3,"Вернуть прежнюю",()=>tc(i))}catch{en("Файл не подошёл. Нужен файл, который сохранила эта страница.")}};ft("mReset").onclick=async()=>{if(Zn)return si(),lc();si();let n=Hh();om(),en("Развеска как в начале.",7e3,"Вернуть портреты",()=>tc(n))};ft("mClear").onclick=()=>{si();let n=Hh();ho(),Bn(),en("Стены пустые.",7e3,"Вернуть портреты",()=>tc(n))};var om=()=>{let n=ft("preset"),t=n?JSON.parse(n.textContent):vh();if(n)return ec(t,e=>e.image);ho(),t.forEach(e=>Os({...e,id:ao()})),Bn()},Hh=()=>Ye.map(n=>({d:{...n.d},src:n.src}));function ho(){for(Mi(null);Ye.length;)Kl(Ye[0])}function tc(n){ho();for(let{d:t,src:e}of n){let i=Os(t);e&&(i.setImage(e),i.refresh())}Bn()}async function ec(n,t,e=!1){let i=[];for(let s of n){let o=Zp(s);if(!o||e&&Ye.some(c=>c.d.wall===o.wall&&c.d.title===o.title&&c.d.img))continue;let a=null,l=o.img&&await t(s);if(typeof l=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(l))try{a=ma(await nc(l),Jp(o))}catch{}o.img=!!a,o.k=a?ao():void 0,i.push({d:o,c:a,s:l})}let r=[];e||ho();for(let{d:s,c:o,s:a}of i){let l=Os(s);r.push(l),o&&(l.setImage(o),Xp(s.id,a.length<16e5?a:o.toDataURL("image/jpeg",.9))),l.refresh()}for(let s of e?r:Ye)mr(s);return(r.length||!e)&&Bn(),r.length}async function lc(){let n=null;try{n=await Auth.rpc("dom_get",{p_token:Auth.token})}catch{return en("Портреты не загрузились. Проверьте интернет и обновите страницу.",8e3),!1}ho(),Mh=n?.rev||0,$l.clear();let t=n?n.items:Gi?vh():[];for(let e of t){let i=Zp(e);if(!i||!Gi&&!i.img)continue;let r=Os(i);i.img&&($l.add(i.k),Auth.rpc("dom_image",{p_token:Auth.token,p_key:i.k}).then(async s=>{if(!/^data:image\/(jpeg|png|webp);base64,/.test(s||""))return;let o=ma(await nc(s),Jp(i));pa.set(i.id,s),r.d.k===i.k&&Ye.includes(r)&&(r.setImage(o),r.refresh(),Re())}).catch(()=>{}))}for(let e of Ye)mr(e);return da=!1,ft("pubBtn").hidden=!0,Re(),!0}async function am(){let n=ft("pubBtn");n.disabled=!0,n.textContent="Сохраняю…";try{for(let i of Ye)if(i.d.img&&!$l.has(i.d.k)){let r=pa.get(i.d.id);for(let s=1280;r&&r.length>11e5&&s>500;s-=200)r=ma(i.src,s).toDataURL("image/jpeg",.84);await Auth.rpc("dom_image_put",{p_token:Auth.token,p_key:i.d.k,p_data:r}),$l.add(i.d.k)}let t=Ye.map(({d:i})=>({wall:i.wall,u:i.u,v:i.v,w:i.w,ar:i.ar,frame:i.frame,title:i.title,sub:i.sub,shift:i.shift,ph:i.ph,img:i.img,k:i.img?i.k:void 0,fr:i.img?i.fr:void 0})),e=await Auth.rpc("dom_save",{p_token:Auth.token,p_items:t,p_rev:Mh});e.conflict?en("На сайте уже новая расстановка с другого устройства.",12e3,"Загрузить её",lc):(Mh=e.rev,da=!1,n.hidden=!0,en("Сохранено. Теперь это видят все, кто заходит в дом."))}catch(t){en("Не сохранилось: "+String(t.message||t).slice(0,120),8e3)}n.disabled=!1,n.textContent="Сохранить на сайте"}ft("pubBtn").onclick=am;function Op(){Gi=!!(window.Auth&&Auth.isAdmin),ft("editBtn").hidden=ft("fileBtn").hidden=!Gi,Gi||(xr(!1),si())}Zn&&(ft("home").hidden=ft("home2").hidden=ft("talkBtn").hidden=!1,ft("editBtn").hidden=ft("fileBtn").hidden=!0,ft("mReset").textContent="Вернуть как на сайте",addEventListener("beforeunload",n=>{da&&Gi&&n.preventDefault()}));var Iv="http://www.w3.org/2000/svg",cn=(n,t,e,i)=>{let r=document.createElementNS(Iv,n);for(let s in t)r.setAttribute(s,t[s]);return i&&(r.textContent=i),e?.append(r),r},Lv="-58 -19.8 116 35.6",Dv="-58 -32.500 116 35.6",Ah=64,Bv="-75 -75 150 152",Uv={stairs:"Лестница",cab:"Зал заседаний",oval:"Овальный кабинет",mhall:"Музей Автора",mtv:"Мистер Т",uoval:"Жёлтая гостиная",hall:"Парадный холл"};function lm(n,t){let e=(c,u,f)=>{c.dataset.room=u,c.setAttribute("tabindex",0),c.setAttribute("role","button"),c.setAttribute("aria-label",f);let d=()=>{fo(!1),sc(u)};c.onclick=p=>{p.stopPropagation(),d()},c.onkeydown=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),d())}},i=(c,u,f,d,p)=>{let x=f.split(" "),g=cn("text",{x:c,y:u-(x.length-1)*d*.55,"font-size":d},p);x.forEach((m,y)=>cn("tspan",{x:c,dy:y?d*1.1:0},g,m))};e(cn("rect",{x:-75,y:-75,width:150,height:152,class:"land"},n),"yard","Двор");let r=cn("g",{class:"deco"},n);for(let[c,u,f,d]of[[-2.8,15,5.6,59],[-62.5,15.6,125,3.4],[-62.5,-26,3,42],[59.5,-26,3,42],[-62.5,-28,125,3],[-1.5,-45,3,17],[-41.5,-33,3,5],[-26,37,52,2],[25,31,14,14],[-38.5,31.5,13,13]])cn("rect",{x:c,y:u,width:f,height:d},r);cn("circle",{cx:0,cy:50,r:9.5},r),cn("rect",{x:-72,y:-72,width:144,height:146,class:"fence"},r);let s=cn("g",{class:"wet"},n);cn("ellipse",{cx:34,cy:-47,rx:13,ry:8.5},s);for(let[c,u,f]of[[0,50,4.6],[-11.5,26,2.7],[11.5,26,2.7]])cn("circle",{cx:c,cy:u,r:f},s);if(cn("rect",{x:-51.9,y:-55.8,width:23.8,height:23.8,class:"maze"},n),cn("circle",{cx:0,cy:-48,r:4.3,class:"maze"},n),t){for(let[c,u,f]of[["gate",0,70],["maze",-40,-44],["pond",34,-47],["rotunda",0,-56]]){let d=cn("g",{class:"spot"},n);e(d,c,Ul[c].name),cn("rect",{x:u-13,y:f-5,width:26,height:10,class:"hit"},d),i(u,f+1,Ul[c].name,6,d)}cn("g",{class:"only-land"},n)}let o=[0,1,-1].map(c=>{let u=cn("g",{},n);cn("path",{d:c<0?"M-40-18.5H-34V-31.500H25V-18.5H40V-15H30.5V-2.5H-30.5V-15H-40z":"M-56.5-18.500H-30.5V-8.5H-15.5V-17.5H-6.1V-8.5H6.1V-17.5H15.5V-8.5H30.5V-18.500H56.5V8.5H-56.5z",class:"body"},u);for(let f in ti){let d=ti[f];if(d.both?c<0&&f==="stairs":(d.lv||0)!==c)continue;let[p,x]=c<0&&d.both?[-18,-8.6]:[d.z0,d.z1],g=d.a?cn("ellipse",{cx:d.cx,cy:d.cz,rx:d.a,ry:d.b},u):f==="balcony"?cn("rect",{x:-5.4,y:8.6,width:10.8,height:2.3},u):cn("rect",{x:d.x0,y:p,width:d.x1-d.x0,height:x-p},u);e(g,f,d.name),t&&f!=="balcony"?i(d.a?d.cx:(d.x0+d.x1)/2,(d.a?d.cz:(p+x)/2)+.6,Uv[f]||d.name,1.75,u):t&&i(0,10.3,"Балкон",1.6,u)}return u}),a=cn("g",{class:"ppl"},n),l=cn("path",{d:"M0-3L2.1 2.1L0 1L-2.1 2.1z",class:"dot"},n);return{svg:n,fl:o,ppl:a,dot:l,view(c){this.v=c,n.setAttribute("viewBox",c==="land"?Bv:t?c<0?Dv:Lv:`${Fs(pt.x-Ah/2,-58,58-Ah).toFixed(1)} ${c<0?-32.5:-19.8} ${Ah} 35.6`),[0,1,-1].forEach((u,f)=>{o[f].style.display=u===(c==="land"?0:c)?"":"none"}),n.classList.toggle("island",c==="land")}}}var Zl=lm(ft("plan"),!1),ra=lm(ft("bigPlan"),!0),Nv=0;function cm(n){Nv=n,ra.view(n);for(let t of ft("tabs").children)t.setAttribute("aria-pressed",t.dataset.v===String(n));Re()}for(let n of ft("tabs").children)n.onclick=()=>cm(n.dataset.v==="land"?"land":+n.dataset.v);function fo(n){if(n&&(ft("big").hidden=!1,si(),Ji()&&document.exitPointerLock(),cm(Xe(pt.x,pt.z,pt.lv)==="yard"?"land":pt.lv)),ft("big").hidden=!n,n){let t=ft("bigBox");t.scrollLeft=(pt.x+58)/116*t.scrollWidth-t.clientWidth/2}}ft("mapBtn").onclick=()=>fo(!0);ft("bigX").onclick=()=>fo(!1);ft("big").onclick=n=>{n.target===ft("big")&&fo(!1)};ft("enter").onclick=()=>sc("hall");var kp="",Rh=null;function Fv(){let n=Xe(pt.x,pt.z,pt.lv);if(n!==kp){kp=n,ft("where").textContent=n==="yard"?ih.name:ti[n].name;for(let o of document.querySelectorAll("#plan [data-room], #bigPlan [data-room]"))o.classList.toggle("on",o.dataset.room===n);n!=="yard"&&$i()}Zl.view(n==="yard"&&Math.max(Math.abs(pt.x)/58,pt.z/15,-pt.z/19)>1?"land":pt.lv);for(let o of ft("big").hidden?[Zl]:[Zl,ra]){let a=o.v==="land"?2.3:1;o.dot.setAttribute("transform",`translate(${Fs(pt.x,-73,73)} ${Fs(pt.z,-73,75)}) scale(${o===ra?a*.6:a}) rotate(${-pt.yaw*180/Math.PI})`),o.dot.style.display=o===ra&&o.v!=="land"&&(o.v!==pt.lv||n==="yard")?"none":"";let l=o.ppl;for(;l.childNodes.length>Cn.size;)l.lastChild.remove();for(;l.childNodes.length<Cn.size;)cn("circle",{},l);let c=0;for(let u of Cn.values()){let f=l.childNodes[c++];f.setAttribute("cx",u.x.toFixed(1)),f.setAttribute("cy",u.z.toFixed(1)),f.setAttribute("r",a*.9),f.style.display=o.v==="land"||u.lv===o.v?"":"none"}}let t=!hn&&dr(ps/2,ms/2).hit,e=t&&t.t<5.5&&(t.p.d.title||t.p.d.sub||!t.p.d.img)?t.p:null;e!==Rh&&(Rh=e,ft("cap").hidden=!e,e&&(ft("capT").textContent=e.d.title||(e.d.img?"":"Пустая рама"),ft("capS").textContent=e.d.sub,ft("hang").hidden=e.d.img||!Gi));let i=fn?null:Nh();if(i!==Lp||Dp!==fn){Lp=i,Dp=fn;let o=ft("sit");o.hidden=!(i||fn),o.textContent=fn?"Встать":"Сесть"}ft("read").hidden=hn||n!=="book"||Math.hypot(pt.x-$o.x,pt.z-$o.z-.4)>2.1||!ft("book").hidden;let r=hn?null:fh.find(o=>o.room===n&&Math.hypot(pt.x-o.x,pt.z-o.z)<1.5);ft("lift").hidden=!r,r&&(ft("lift").textContent=r.text);let s=hn?null:dh.find(o=>o.room===n&&(!o.film||Zn)&&Math.hypot(pt.x-o.x,pt.z-o.z)<o.r);ft("watch").hidden=!s?.url,ft("play").hidden=!s?.film||fm.on,s?.url&&(ft("watch").textContent=s.text,ft("watch").href=s.url),s?.film&&(ft("play").textContent=s.text),ft("drawer").hidden=!Zn||hn||n!=="oval"||Math.hypot(pt.x-ph.x,pt.z-ph.z)>1.35}ft("hang").onclick=()=>{let n=Rh;n&&(xr(!0),Mi(n),Gh(n))};var xs=!1;Zn&&(window.Site||(window.Site={toast:n=>en(n)}));function zh(n){n!==xs&&(xs=n,ft("gate").hidden=!n,document.body.classList.toggle("gated",n),n?(Zi.clear(),ki.x=ki.y=0,ft("note").hidden=ft("book").hidden=!0,cc()):(Ns=0,Re()))}ft("gIn").onclick=()=>window.Auth?Auth.openLogin("login"):location.reload();ft("gNew").onclick=()=>window.Auth?Auth.openLogin("register"):location.reload();var um=["yard","balcony","terw","tere"],Cn=new Map,Ov=(n,t)=>{let e=Xe(n.x,n.z,n.lv);return um.includes(e)?t.includes("front")||t.includes("rear"):t.includes(uh(e))},kv=n=>{for(let t of Cn.values())if(t.p===1&&t.lv===n.lv&&Math.hypot(t.tx-n.x,t.tz-n.z)<.3)return!0;return!1},Sh=!0,Wh=!1,ua=bp(ft,{touch:hi,near:()=>Cn.size,unlock:()=>{Zi.clear(),Ji()&&document.exitPointerLock(),si(),$i()},bubble:(n,t)=>{let e=Cn.get(n);e&&gp(e,t,Re)}});ft("lift").onclick=()=>{let n=Xe(pt.x,pt.z,pt.lv),t=fh.find(e=>e.room===n);t&&Bh(t.to[0],t.to[1],t.to[2],0,t.to[3])};var hm=Vl(ft),fm=Ap(ft,()=>{Zi.clear(),ki.x=ki.y=0,Ji()&&document.exitPointerLock(),si()});ft("play").onclick=()=>{let n=dh.find(t=>t.film&&t.room===Xe(pt.x,pt.z,pt.lv));n&&fm.open(n.title,n.film)};ft("read").onclick=()=>{Zi.clear(),Ji()&&document.exitPointerLock(),si(),hm.open(),Re()};var Ns=0,dm=0,na=!1,pm=Date.now(),co="",Gp=0;for(let n of["pointerdown","keydown","pointermove"])addEventListener(n,()=>{pm=Date.now()},{passive:!0});function Ph(n){let t=Cn.get(n);t&&(fi.remove(t.g),t.dispose(),Cn.delete(n),Re())}function cc(){Wh=!1;for(let n of[...Cn.keys()])Ph(n);if(mm(),!!co){co="";try{fetch(Auth.SUPABASE_URL+"/rest/v1/rpc/dom_leave",{method:"POST",keepalive:!0,headers:{apikey:Auth.SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_token:Auth.token})}).catch(()=>{})}catch{}}}function mm(){let n=Cn.size;ft("who").hidden=!n,ft("who").textContent="Рядом: "+n}async function ym(){if(na||!Zn||xs||!window.Auth?.me||document.hidden)return;na=!0,dm=Date.now();let n=(fn?1:0)+(Sh?2*Ql:0),t=[pt.x.toFixed(1),pt.z.toFixed(1),pt.yaw.toFixed(1),pt.lv,n].join(),e=t!==co;co=t;let i=Date.now();try{let r=await Auth.rpc("dom_tick",{p_token:Auth.token,p_x:+pt.x.toFixed(2),p_z:+pt.z.toFixed(2),p_yaw:+(pt.yaw%(2*Math.PI)).toFixed(2),p_lv:pt.lv,p_pose:n});if(Gp=0,Wh=!0,xs||document.hidden){na=!1;return}let s=new Set,o=e;for(let a of Array.isArray(r)?r.slice(0,24):[]){if(typeof a.n!="string"||![a.x,a.z,a.r].every(Number.isFinite))continue;let l=a.n.slice(0,24),c=a.l===1||a.l===-1?a.l:0;s.add(l);let u=Cn.get(l);u||(u=yh(l),Object.assign(u,{x:a.x,z:a.z,yaw:a.r,tx:a.x,tz:a.z,tr:a.r,lv:c,k:1,walk:0}),Cn.set(l,u),fi.add(u.g),u.dt=1);let f=Math.hypot(a.x-u.x,a.z-u.z);Math.hypot(a.x-u.tx,a.z-u.tz)>.15&&(o=!0),(f>14||u.lv!==c&&(f>7||u.lv+c<0&&!jo(Xe(a.x,a.z,c))))&&(u.x=a.x,u.z=a.z,u.lv=c,u.gy=void 0),Object.assign(u,{fx:u.x,fz:u.z,fr:u.yaw,tx:a.x,tz:a.z,tr:a.r,p:a.p&1,lt:c,k:0});let d=a.p>>1&7;u.j!==void 0&&d!==u.j&&(u.left=Math.min(3,(d-u.j+8)%8),u.done=!1),u.j=d,u.dt=Fs((i-(u.at||i-1e3))/1e3,.6,3)*1.1,u.at=i}for(let a of[...Cn.keys()])s.has(a)||Ph(a);mm(),Re(),Ns=Date.now()+(Cn.size?o?1e3:2500:e?4e3:6e3)}catch(r){if(Sh&&/Неверное место/.test(r.message||"")){Sh=!1,Ns=0,na=!1;return}if(/Войдите/.test(r.message||"")){for(let s of[...Cn.keys()])Ph(s);co="",zh(!0)}Ns=Date.now()+Math.min(6e4,5e3*2**Gp++)}na=!1}setInterval(()=>{if(Date.now()-pm>6e5){co&&cc();return}Date.now()>=Ns&&ym(),Wh&&!xs&&!document.hidden&&ua.due&&ua.poll()},250);addEventListener("pagehide",()=>{Zn&&cc()});document.addEventListener("visibilitychange",()=>{Zn&&(document.hidden?cc():Ns=0)});function Gv(n){let t=!1;for(let e of Cn.values()){if(e.k>=1&&e.done&&!e.left&&!e.v&&!e.move)continue;e.h??(e.h=0),e.v??(e.v=0),e.k=Math.min(1,e.k+n/e.dt);let i=e.x,r=e.z;e.x=e.fx+(e.tx-e.fx)*e.k,e.z=e.fz+(e.tz-e.fz)*e.k,e.yaw=e.fr+Dh(e.fr,e.tr)*Math.min(1,e.k*2),e.lt!==void 0&&e.lt!==e.lv&&!(e.lv===1&&e.lt===0&&e.k<1&&so(e.x,e.z)&&!so(e.tx,e.tz))&&(e.lv>e.lt&&so(e.tx,e.tz)&&!jo(Xe(e.tx,e.tz,e.lt))&&(e.gy=void 0),e.lv=e.lt);let s=Oi(e.x,e.z,e.lv);e.gy-s>.3&&(e.h+=e.gy-s,e.v||(e.v=-.001)),e.gy=s;let o=e.p?0:rh(e.x,e.z,e.lv,.1);if(e.left&&!e.v&&(e.v=oh(e.x,e.z,e.lv,e.h)?tm:Qp,e.left--),e.v||e.h>o){e.h+=e.v*n-jl*n*n/2,e.v=e.v-jl*n||-.001;let f=ah(Xe(e.x,e.z,e.lv));e.h>f&&e.v>0&&(e.v=-.001)}e.v<=0&&e.h<=o&&(e.v=0,e.h=o-e.h>.002?e.h+(o-e.h)*Math.min(1,n*10):o),e.move=e.h!==o;let a=e.v?Math.max(.01,e.h-o):0,l=Math.hypot(e.x-i,e.z-r),c=e.p&&e.k>=1,u=c&&ro.find(f=>f.lv===e.lv&&Math.hypot(f.x-e.x,f.z-e.z)<.3);e.walk=l>.002?e.walk+l*3.4:0,e.done=e.k>=1,e.g.position.set(e.x,s+e.h,e.z),e.g.rotation.y=e.yaw,kl(e,c?u?u.h:.5:0,e.walk,a),t=!0}return t}var Vp=0;function Vv(n){if(fr||n-Vp<48||document.hidden)return!1;Vp=n;let t=!1;for(let e of Ll)Wp.includes(e.zone)&&(e.tick(n/1e3),t=!0);for(let e of Ye)e.d.fr&&e.src&&e.g.visible&&e.frame(n/1e3)&&(t=!0);return t}var uo=0,Ih=0,ha="",fa=null,Hv=hr.drawer.position.z;function Wv(n){let t=hr.drawer,e=Hv-uo*.3,i=e-t.position.z;return Math.abs(i)<.001?!1:(t.position.z+=fr?i:i*Math.min(1,n*7),uo===.08&&Math.abs(i)<.006&&(uo=0),!0)}async function qh(){if(!window.Auth?.isAdmin)return uo=.08,Re(),en("Ящик заперт. Ключ есть только у администраторов сайта.");Ji()&&document.exitPointerLock();let n;try{n=await Auth.rpc("dom_note_get",{p_token:Auth.token})}catch(t){return en(String(t.message||t).slice(0,120))}uo=1,Re(),Ih=n.rev||0,ha=n.body||"",ft("noteT").value=fa??ha,ft("noteBy").textContent=n.by?`Последним писал ${n.by}, ${new Date(n.at).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}`:"Записка пустая",xm(),ft("note").hidden=!1,Zi.clear(),hi||ft("noteT").focus()}var xm=()=>{ft("noteN").textContent=ft("noteT").value.length+" из 4000",ft("noteOk").disabled=ft("noteT").value===ha};function Xh(){let n=ft("noteT").value;fa=n!==ha?n:null,ft("note").hidden=!0,uo=0,Re(),fa!==null&&en("Записка не сохранена. Текст останется в ящике, пока открыта страница.")}ft("noteT").oninput=xm;ft("noteX").onclick=Xh;ft("drawer").onclick=qh;ft("note").addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Xh())});ft("noteOk").onclick=async()=>{let n=ft("noteOk"),t=ft("noteT").value;n.disabled=!0;try{let e=await Auth.rpc("dom_note_save",{p_token:Auth.token,p_body:t,p_rev:Ih});if(e.conflict){en("Записку уже переписал другой администратор. Скопируйте свой текст, закройте ящик и откройте его снова.",9e3),fa=null,n.disabled=!1;return}Ih=e.rev,ha=t,fa=null,Xh(),en("Записка лежит в ящике.")}catch(e){en("Не сохранилось: "+String(e.message||e).slice(0,120),7e3),n.disabled=!1}};addEventListener("resize",ca);Rn.addEventListener("webglcontextlost",n=>n.preventDefault());Rn.addEventListener("webglcontextrestored",()=>{Si.shadowMap.needsUpdate=!0,Re()});ft("hint").querySelector("p").textContent=hi?"Джойстик слева: идти. Палец по экрану: смотреть. Кнопка справа: прыжок, человечек слева: вид со стороны. На стулья можно сесть.":"W A S D: идти. Мышь: смотреть. Пробел: прыжок. F: сесть или встать. V: вид со стороны. M: карта. T: чат. Нажмите на портрет, чтобы подойти.";(async()=>{if(Zn){if(ca(),requestAnimationFrame(Ch),!window.Auth)return zh(!0);await Auth.ready,Op();let t=null;Auth.onChange(e=>{Op();let i=e?e.username+e.role:"";zh(!e),t!==i&&(t=i,ua.reset(),e?lc():(ho(),da=!1,ft("pubBtn").hidden=!0))});return}let n=null;try{n=await oa.get("layout")}catch{}if(Array.isArray(n))for(let t of n){if(!ei(t.wall))continue;let e=Os(t);mr(e),t.img&&oa.get("img:"+t.id).then(async i=>{if(!i)throw 0;pa.set(t.id,i),e.setImage(ma(await nc(i),1280)),e.refresh(),Re()}).catch(()=>{t.img=!1,Re()})}else await om();ca(),requestAnimationFrame(Ch)})();location.hash==="#test"&&(window.DOM3D={Ray:Wo,drop:Vh,me:pt,list:Ye,scene:fi,cam:un,renderer:Si,teleport:sc,setEdit:xr,select:Mi,focus:aa,useFiles:ic,pick:dr,fit:ur,walls:Fi,dirty:Re,get sel(){return Kt},load:ec,layout:qp,keys:Zi,joy:ki,seats:ro,near:Nh,sit:Kp,stand:ya,look:Ai,zones:hr,lamps:Eh,get seat(){return fn},get eye(){return sa},siteLoad:lc,publish:am,get canEdit(){return Gi},collide:cr,others:Cn,net:ym,openDrawer:qh,bigMap:fo,mini:Zl,bigP:ra,groundAt:Oi,roomAt:Xe,get gated(){return xs},jump:rc,topAt:rh,chat:ua,book:hm,roomsOf:ti,levelAt:Nl,get hop(){return We},get back(){return _i},get third(){return yr},setThird:oc,self:ii,camAt:ys,clear:lh,zoneVis:()=>Object.keys(hr).filter(n=>hr[n].visible),get jumps(){return Ql},get noteText(){return ft("noteT").value}});})();
