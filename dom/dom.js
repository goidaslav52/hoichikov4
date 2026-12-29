/* Собрано из dom/src. three.js: MIT, threejs.org */
(()=>{var dd=0,ph=1,pd=2;var ya=1,md=2,ci=3,Pi=0,ln=1,on=2,Ri=0,Hs=1,mh=2,gh=3,_h=4,gd=5,qi=100,_d=101,xd=102,xh=103,yh=104,yd=200,vd=201,bd=202,Md=203,Dl=204,Nl=205,Sd=206,wd=207,Td=208,Ed=209,Ad=210,Rd=211,Cd=212,Pd=213,Id=214,Ld=0,Ud=1,Dd=2,zo=3,Nd=4,Od=5,Fd=6,zd=7,Cc=0,Bd=1,kd=2,Qn=0,Gd=1,Vd=2,Hd=3,Wd=4,Xd=5,qd=6,Yd=7;var Ju=300,qs=301,Ys=302,Ol=303,Fl=304,va=306,Ar=1e3,gn=1001,zl=1002,$e=1003,vh=1004;var fr=1005;var vn=1006,$a=1007;var Zi=1008;var Ci=1009,Zd=1010,$d=1011,Pc=1012,Ku=1013,Ai=1014,Kn=1015,Rr=1016,ju=1017,Qu=1018,Ji=1020,Jd=1021,Wn=1023,Kd=1024,jd=1025,Ki=1026,Zs=1027,tf=1028,ef=1029,Qd=1030,nf=1031,sf=1033,Ja=33776,Ka=33777,ja=33778,Qa=33779,bh=35840,Mh=35841,Sh=35842,wh=35843,rf=36196,Th=37492,Eh=37496,Ah=37808,Rh=37809,Ch=37810,Ph=37811,Ih=37812,Lh=37813,Uh=37814,Dh=37815,Nh=37816,Oh=37817,Fh=37818,zh=37819,Bh=37820,kh=37821,tl=36492,Gh=36494,Vh=36495,tp=36283,Hh=36284,Wh=36285,Xh=36286;var Bo=2300,ko=2301,el=2302,qh=2400,Yh=2401,Zh=2402;var ep=3200,np=3201,Ic=0,ip=1,Ei="",Ge="srgb",Ui="srgb-linear",Lc="display-p3",ba="display-p3-linear",Go="linear",Se="srgb",Vo="rec709",Ho="p3";var ys=7680;var $h=519,sp=512,rp=513,op=514,of=515,ap=516,lp=517,cp=518,hp=519,Bl=35044;var Jh="300 es",kl=1035,ui=2e3,Wo=2001,Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,Gl=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function up(n,t){return(n%t+t)%t}function il(n,t,e){return(1-e)*n+e*t}function Kh(n){return(n&n-1)===0&&n!==0}function Vl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],x=i[8],v=s[0],g=s[3],m=s[6],E=s[1],y=s[4],T=s[7],D=s[2],I=s[5],L=s[8];return r[0]=o*v+a*E+l*D,r[3]=o*g+a*y+l*I,r[6]=o*m+a*T+l*L,r[1]=c*v+h*E+u*D,r[4]=c*g+h*y+u*I,r[7]=c*m+h*T+u*L,r[2]=f*v+p*E+x*D,r[5]=f*g+p*y+x*I,r[8]=f*m+p*T+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,x=e*u+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new ce;function af(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fp(){let n=Xo("canvas");return n.style.display="block",n}var jh={};function lf(n){n in jh||(jh[n]=!0,console.warn(n))}var Qh=new ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tu=new ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),lo={[Ui]:{transfer:Go,primaries:Vo,toReference:n=>n,fromReference:n=>n},[Ge]:{transfer:Se,primaries:Vo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ba]:{transfer:Go,primaries:Ho,toReference:n=>n.applyMatrix3(tu),fromReference:n=>n.applyMatrix3(Qh)},[Lc]:{transfer:Se,primaries:Ho,toReference:n=>n.convertSRGBToLinear().applyMatrix3(tu),fromReference:n=>n.applyMatrix3(Qh).convertLinearToSRGB()}},dp=new Set([Ui,ba]),ye={enabled:!0,_workingColorSpace:Ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!dp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=lo[t].toReference,s=lo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return lo[n].primaries},getTransfer:function(n){return n===Ei?Go:lo[n].transfer}};function Ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vs,qo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=Xo("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ws(e[i]/255)*255):e[i]=Ws(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,Yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ol(s[o].image)):r.push(ol(s[o]))}else r=ol(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ol(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mp=0,bn=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gn,s=gn,r=vn,o=Zi,a=Wn,l=Ci,c=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=fi(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Ju;bn.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,T=(p+1)/2,D=(m+1)/2,I=(h+f)/4,L=(u+v)/4,G=(x+g)/4;return y>T&&y>D?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=I/i,r=L/i):T>D?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=I/s,r=G/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=L/r,s=G/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(u-v)/E,this.z=(f-h)/E,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Ii{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Hl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zo=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wl=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==x){let g=1-a,m=l*f+c*p+h*x+u*v,E=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let D=Math.sqrt(y),I=Math.atan2(D,m*E);g=Math.sin(g*I)/D,a=Math.sin(a*I)/D}let T=a*E;if(l=l*g+f*T,c=c*g+p*T,h=h*g+x*T,u=u*g+v*T,g===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*p-c*f,t[e+1]=l*x+h*f+c*u-a*p,t[e+2]=c*x+h*p+a*f-l*u,t[e+3]=h*x-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new O,eu=new Cn,pi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),ho.subVectors(this.max,dr),bs.subVectors(t.a,dr),Ms.subVectors(t.b,dr),Ss.subVectors(t.c,dr),vi.subVectors(Ms,bs),bi.subVectors(Ss,Ms),Bi.subVectors(bs,Ss);let e=[0,-vi.z,vi.y,0,-bi.z,bi.y,0,-Bi.z,Bi.y,vi.z,0,-vi.x,bi.z,0,-bi.x,Bi.z,0,-Bi.x,-vi.y,vi.x,0,-bi.y,bi.x,0,-Bi.y,Bi.x,0];return!ll(e,bs,Ms,Ss,ho)||(e=[1,0,0,0,1,0,0,0,1],!ll(e,bs,Ms,Ss,ho))?!1:(uo.crossVectors(vi,bi),e=[uo.x,uo.y,uo.z],ll(e,bs,Ms,Ss,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new O,new O,new O,new O,new O,new O,new O,new O],Gn=new O,co=new pi,bs=new O,Ms=new O,Ss=new O,vi=new O,bi=new O,Bi=new O,dr=new O,ho=new O,uo=new O,ki=new O;function ll(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ki.fromArray(n,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gp=new pi,pr=new O,cl=new O,ji=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(cl)),this.expandByPoint(pr.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new O,hl=new O,fo=new O,Mi=new O,ul=new O,po=new O,fl=new O,$o=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hl.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(hl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=Mi.dot(this.direction),l=-Mi.dot(fo),c=Mi.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hl).addScaledVector(fo,f),p}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,s,r){ul.subVectors(e,t),po.subVectors(i,t),fl.crossVectors(ul,po);let o=this.direction.dot(fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let l=a*this.direction.dot(po.crossVectors(Mi,po));if(l<0)return null;let c=a*this.direction.dot(ul.cross(Mi));if(c<0||l+c>o)return null;let h=-a*Mi.dot(fl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,x,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,x,v,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,x,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,x=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,x=c*h,v=c*u;e[0]=f+v*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,x=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,x=a*h,v=a*u;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,x=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=x*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+x,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,p=o*c,x=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,xp)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Si.crossVectors(i,Tn),Si.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Si.crossVectors(i,Tn)),Si.normalize(),mo.crossVectors(Tn,Si),s[0]=Si.x,s[4]=mo.x,s[8]=Tn.x,s[1]=Si.y,s[5]=mo.y,s[9]=Tn.y,s[2]=Si.z,s[6]=mo.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],x=i[2],v=i[6],g=i[10],m=i[14],E=i[3],y=i[7],T=i[11],D=i[15],I=s[0],L=s[4],G=s[8],Y=s[12],M=s[1],P=s[5],lt=s[9],ht=s[13],z=s[2],rt=s[6],K=s[10],ct=s[14],at=s[3],ot=s[7],Mt=s[11],xt=s[15];return r[0]=o*I+a*M+l*z+c*at,r[4]=o*L+a*P+l*rt+c*ot,r[8]=o*G+a*lt+l*K+c*Mt,r[12]=o*Y+a*ht+l*ct+c*xt,r[1]=h*I+u*M+f*z+p*at,r[5]=h*L+u*P+f*rt+p*ot,r[9]=h*G+u*lt+f*K+p*Mt,r[13]=h*Y+u*ht+f*ct+p*xt,r[2]=x*I+v*M+g*z+m*at,r[6]=x*L+v*P+g*rt+m*ot,r[10]=x*G+v*lt+g*K+m*Mt,r[14]=x*Y+v*ht+g*ct+m*xt,r[3]=E*I+y*M+T*z+D*at,r[7]=E*L+y*P+T*rt+D*ot,r[11]=E*G+y*lt+T*K+D*Mt,r[15]=E*Y+y*ht+T*ct+D*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],v=t[7],g=t[11],m=t[15];return x*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+v*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+g*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],v=t[13],g=t[14],m=t[15],E=u*g*c-v*f*c+v*l*p-a*g*p-u*l*m+a*f*m,y=x*f*c-h*g*c-x*l*p+o*g*p+h*l*m-o*f*m,T=h*v*c-x*u*c+x*a*p-o*v*p-h*a*m+o*u*m,D=x*u*l-h*v*l-x*a*f+o*v*f+h*a*g-o*u*g,I=e*E+i*y+s*T+r*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return t[0]=E*L,t[1]=(v*f*r-u*g*r-v*s*p+i*g*p+u*s*m-i*f*m)*L,t[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*m+i*l*m)*L,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*L,t[4]=y*L,t[5]=(h*g*r-x*f*r+x*s*p-e*g*p-h*s*m+e*f*m)*L,t[6]=(x*l*r-o*g*r-x*s*c+e*g*c+o*s*m-e*l*m)*L,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*L,t[8]=T*L,t[9]=(x*u*r-h*v*r-x*i*p+e*v*p+h*i*m-e*u*m)*L,t[10]=(o*v*r-x*a*r+x*i*c-e*v*c-o*i*m+e*a*m)*L,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*L,t[12]=D*L,t[13]=(h*v*s-x*u*s+x*i*f-e*v*f-h*i*g+e*u*g)*L,t[14]=(x*a*s-o*v*s-x*i*l+e*v*l+o*i*g-e*a*g)*L,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,x=r*u,v=o*h,g=o*u,m=a*u,E=l*c,y=l*h,T=l*u,D=i.x,I=i.y,L=i.z;return s[0]=(1-(v+m))*D,s[1]=(p+T)*D,s[2]=(x-y)*D,s[3]=0,s[4]=(p-T)*I,s[5]=(1-(f+m))*I,s[6]=(g+E)*I,s[7]=0,s[8]=(x+y)*L,s[9]=(g-E)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let c=1/r,h=1/o,u=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ui){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(a===ui)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ui){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,p=(i+s)*h,x,v;if(a===ui)x=(o+r)*u,v=-2*u;else if(a===Wo)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ws=new O,Vn=new pe,_p=new O(0,0,0),xp=new O(1,1,1),Si=new O,mo=new O,Tn=new O,nu=new pe,iu=new Cn,Mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yp=0,su=new O,Ts=new Cn,oi=new pe,go=new O,mr=new O,vp=new O,bp=new Cn,ru=new O(1,0,0),ou=new O(0,1,0),au=new O(0,0,1),Mp={type:"added"},Sp={type:"removed"},dl={type:"childadded",child:null},pl={type:"childremoved",child:null},hn=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Mn,i=new Cn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ce}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(mr,go,this.up):oi.lookAt(go,mr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(oi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Mp),dl.child=t,this.dispatchEvent(dl),dl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new O(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new O,ai=new O,ml=new O,li=new O,Es=new O,As=new O,lu=new O,gl=new O,_l=new O,xl=new O,$i=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hn.subVectors(s,e),ai.subVectors(i,e),ml.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(ai),l=Hn.dot(ml),c=ai.dot(ai),h=ai.dot(ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),ai.subVectors(t,e),Hn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Hn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,i),As.subVectors(r,i),gl.subVectors(t,i);let l=Es.dot(gl),c=As.dot(gl);if(l<=0&&c<=0)return e.copy(i);_l.subVectors(t,s);let h=Es.dot(_l),u=As.dot(_l);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Es,o);xl.subVectors(t,r);let p=Es.dot(xl),x=As.dot(xl);if(x>=0&&p<=x)return e.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(As,a);let g=h*x-p*u;if(g<=0&&u-h>=0&&p-x>=0)return lu.subVectors(r,s),a=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(lu,a);let m=1/(g+v+f);return o=v*m,a=f*m,e.copy(i).addScaledVector(Es,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function yl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=up(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=yl(o,r,t+1/3),this.g=yl(o,r,t),this.b=yl(o,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=rl(t.r),this.g=rl(t.g),this.b=rl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ye.fromWorkingColorSpace(sn.copy(this),t),Math.round(Je(sn.r*255,0,255))*65536+Math.round(Je(sn.g*255,0,255))*256+Math.round(Je(sn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ge){ye.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(_o);let i=il(wi.h,_o.h,e),s=il(wi.s,_o.s,e),r=il(wi.l,_o.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new he;he.NAMES=cf;var wp=0,mi=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Hs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Nl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dl&&(i.blendSrc=this.blendSrc),this.blendDst!==Nl&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ye=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new O,xo=new _t,cn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return lf("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}};var Jo=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ko=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tp=0,Rn=new pe,vl=new hn,Rs=new O,En=new pi,gr=new pi,qe=new O,Pe=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?Ko:Jo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(En.min,gr.min),En.expandByPoint(qe),qe.addVectors(En.max,gr.max),En.expandByPoint(qe)):(En.expandByPoint(gr.min),En.expandByPoint(gr.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),qe.add(Rs)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let G=0;G<i.count;G++)a[G]=new O,l[G]=new O;let c=new O,h=new O,u=new O,f=new _t,p=new _t,x=new _t,v=new O,g=new O;function m(G,Y,M){c.fromBufferAttribute(i,G),h.fromBufferAttribute(i,Y),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,G),p.fromBufferAttribute(r,Y),x.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),x.sub(f);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),a[G].add(v),a[Y].add(v),a[M].add(v),l[G].add(g),l[Y].add(g),l[M].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let G=0,Y=E.length;G<Y;++G){let M=E[G],P=M.start,lt=M.count;for(let ht=P,z=P+lt;ht<z;ht+=3)m(t.getX(ht+0),t.getX(ht+1),t.getX(ht+2))}let y=new O,T=new O,D=new O,I=new O;function L(G){D.fromBufferAttribute(s,G),I.copy(D);let Y=a[G];y.copy(Y),y.sub(D.multiplyScalar(D.dot(Y))).normalize(),T.crossVectors(I,Y);let P=T.dot(l[G])<0?-1:1;o.setXYZW(G,y.x,y.y,y.z,P)}for(let G=0,Y=E.length;G<Y;++G){let M=E[G],P=M.start,lt=M.count;for(let ht=P,z=P+lt;ht<z;ht+=3)L(t.getX(ht+0)),L(t.getX(ht+1)),L(t.getX(ht+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let m=0;m<h;m++)f[x++]=c[p++]}return new cn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new pe,Gi=new $o,yo=new ji,hu=new O,Cs=new O,Ps=new O,Is=new O,bl=new O,vo=new O,bo=new _t,Mo=new _t,So=new _t,uu=new O,fu=new O,du=new O,wo=new O,To=new O,be=class extends hn{constructor(t=new Pe,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bl.fromBufferAttribute(u,t),o?vo.addScaledVector(bl,h):vo.addScaledVector(bl.sub(e),h))}e.add(vo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(yo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(yo,hu)===null||Gi.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],m=o[g.materialIndex],E=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let T=E,D=y;T<D;T+=3){let I=a.getX(T),L=a.getX(T+1),G=a.getX(T+2);s=Eo(this,m,t,i,c,h,u,I,L,G),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let E=a.getX(g),y=a.getX(g+1),T=a.getX(g+2);s=Eo(this,o,t,i,c,h,u,E,y,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],m=o[g.materialIndex],E=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=E,D=y;T<D;T+=3){let I=T,L=T+1,G=T+2;s=Eo(this,m,t,i,c,h,u,I,L,G),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let E=g,y=g+1,T=g+2;s=Eo(this,o,t,i,c,h,u,E,y,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ep(n,t,e,i,s,r,o,a){let l;if(t.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Pi,a),l===null)return null;To.copy(a),To.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(To);return c<e.near||c>e.far?null:{distance:c,point:To.clone(),object:n}}function Eo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Cs),n.getVertexPosition(l,Ps),n.getVertexPosition(c,Is);let h=Ep(n,t,e,i,Cs,Ps,Is,wo);if(h){s&&(bo.fromBufferAttribute(s,a),Mo.fromBufferAttribute(s,l),So.fromBufferAttribute(s,c),h.uv=$i.getInterpolation(wo,Cs,Ps,Is,bo,Mo,So,new _t)),r&&(bo.fromBufferAttribute(r,a),Mo.fromBufferAttribute(r,l),So.fromBufferAttribute(r,c),h.uv1=$i.getInterpolation(wo,Cs,Ps,Is,bo,Mo,So,new _t)),o&&(uu.fromBufferAttribute(o,a),fu.fromBufferAttribute(o,l),du.fromBufferAttribute(o,c),h.normal=$i.getInterpolation(wo,Cs,Ps,Is,uu,fu,du,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};$i.getNormal(Cs,Ps,Is,u.normal),h.face=u}return h}var Sn=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function x(v,g,m,E,y,T,D,I,L,G,Y){let M=T/L,P=D/G,lt=T/2,ht=D/2,z=I/2,rt=L+1,K=G+1,ct=0,at=0,ot=new O;for(let Mt=0;Mt<K;Mt++){let xt=Mt*P-ht;for(let zt=0;zt<rt;zt++){let ie=zt*M-lt;ot[v]=ie*E,ot[g]=xt*y,ot[m]=z,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[g]=0,ot[m]=I>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(zt/L),u.push(1-Mt/G),ct+=1}}for(let Mt=0;Mt<G;Mt++)for(let xt=0;xt<L;xt++){let zt=f+xt+rt*Mt,ie=f+xt+rt*(Mt+1),j=f+(xt+1)+rt*(Mt+1),mt=f+(xt+1)+rt*Mt;l.push(zt,ie,mt),l.push(ie,j,mt),at+=6}a.addGroup(p,at,Y),p+=at,f+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function Ap(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hf(n){return n.getRenderTarget()===null?n.outputColorSpace:ye.workingColorSpace}var Rp={clone:$s,merge:mn},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},jo=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new O,pu=new _t,mu=new _t,rn=class extends jo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,pu,mu),e.subVectors(mu,pu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Us=1,Xl=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Ls,Us,t,e);s.layers=this.layers,this.add(s);let r=new rn(Ls,Us,t,e);r.layers=this.layers,this.add(r);let o=new rn(Ls,Us,t,e);o.layers=this.layers,this.add(o);let a=new rn(Ls,Us,t,e);a.layers=this.layers,this.add(a);let l=new rn(Ls,Us,t,e);l.layers=this.layers,this.add(l);let c=new rn(Ls,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Qo=class extends bn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ql=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ri});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=vn),new Xl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ml=new O,Ip=new O,Lp=new ce,hi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ml.subVectors(i,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ml),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(Ml).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new ji,Ao=new O,Pr=class{constructor(t=new hi,e=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],x=s[9],v=s[10],g=s[11],m=s[12],E=s[13],y=s[14],T=s[15];if(i[0].setComponents(l-r,f-c,g-p,T-m).normalize(),i[1].setComponents(l+r,f+c,g+p,T+m).normalize(),i[2].setComponents(l+o,f+h,g+x,T+E).normalize(),i[3].setComponents(l-o,f-h,g-x,T-E).normalize(),i[4].setComponents(l-a,f-u,g-v,T-y).normalize(),e===ui)i[5].setComponents(l+a,f+u,g+v,T+y).normalize();else if(e===Wo)i[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Up(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,f=c.usage,p=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let f=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&x.length===0&&n.bufferSubData(u,0,f),x.length!==0){for(let v=0,g=x.length;v<g;v++){let m=x[v];e?n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var wn=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],x=[],v=[],g=[];for(let m=0;m<h;m++){let E=m*f-o;for(let y=0;y<c;y++){let T=y*u-r;x.push(T,-E,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let y=E+c*m,T=E+c*(m+1),D=E+1+c*(m+1),I=E+1+c*m;p.push(y,T,I),p.push(T,D,I)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`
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
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Um=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Dp,alphahash_pars_fragment:Np,alphamap_fragment:Op,alphamap_pars_fragment:Fp,alphatest_fragment:zp,alphatest_pars_fragment:Bp,aomap_fragment:kp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:om,displacementmap_vertex:am,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:dm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Am,envmap_vertex:gm,fog_vertex:_m,fog_pars_vertex:xm,fog_fragment:ym,fog_pars_fragment:vm,gradientmap_pars_fragment:bm,lightmap_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Im,lights_physical_fragment:Lm,lights_physical_pars_fragment:Um,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Om,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:km,map_fragment:Gm,map_pars_fragment:Vm,map_particle_fragment:Hm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:Zm,morphnormal_vertex:$m,morphtarget_pars_vertex:Jm,morphtarget_vertex:Km,normal_fragment_begin:jm,normal_fragment_maps:Qm,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:f0,dithering_pars_fragment:d0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:y0,skinbase_vertex:v0,skinning_pars_vertex:b0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:w0,specularmap_pars_fragment:T0,tonemapping_fragment:E0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:I0,uv_vertex:L0,worldpos_vertex:U0,background_vert:D0,background_frag:N0,backgroundCube_vert:O0,backgroundCube_frag:F0,cube_vert:z0,cube_frag:B0,depth_vert:k0,depth_frag:G0,distanceRGBA_vert:V0,distanceRGBA_frag:H0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:$0,meshlambert_vert:J0,meshlambert_frag:K0,meshmatcap_vert:j0,meshmatcap_frag:Q0,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:fg,sprite_frag:dg},Rt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Jn={basic:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:mn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:mn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new he(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:mn([Rt.points,Rt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:mn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:mn([Rt.common,Rt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:mn([Rt.sprite,Rt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:mn([Rt.common,Rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:mn([Rt.lights,Rt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Jn.physical={uniforms:mn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ro={r:0,b:0,g:0},Hi=new Mn,pg=new pe;function mg(n,t,e,i,s,r,o){let a=new he(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(g,m){let E=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?e:t).get(y)),y===null?v(a,l):y&&y.isColor&&(v(y,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===va)?(h===void 0&&(h=new be(new Sn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:$s(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hi.copy(m.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Hi)),h.material.toneMapped=ye.getTransfer(y.colorSpace)!==Se,(u!==y||f!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new be(new wn(2,2),new ti({name:"BackgroundMaterial",uniforms:$s(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ye.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,m){g.getRGB(Ro,hf(n)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(a,l)},render:x}}function gg(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),c=l,h=!1;function u(z,rt,K,ct,at){let ot=!1;if(o){let Mt=v(ct,K,rt);c!==Mt&&(c=Mt,p(c.object)),ot=m(z,ct,K,at),ot&&E(z,ct,K,at)}else{let Mt=rt.wireframe===!0;(c.geometry!==ct.id||c.program!==K.id||c.wireframe!==Mt)&&(c.geometry=ct.id,c.program=K.id,c.wireframe=Mt,ot=!0)}at!==null&&e.update(at,n.ELEMENT_ARRAY_BUFFER),(ot||h)&&(h=!1,G(z,rt,K,ct),at!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(at).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(z){return i.isWebGL2?n.bindVertexArray(z):r.bindVertexArrayOES(z)}function x(z){return i.isWebGL2?n.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function v(z,rt,K){let ct=K.wireframe===!0,at=a[z.id];at===void 0&&(at={},a[z.id]=at);let ot=at[rt.id];ot===void 0&&(ot={},at[rt.id]=ot);let Mt=ot[ct];return Mt===void 0&&(Mt=g(f()),ot[ct]=Mt),Mt}function g(z){let rt=[],K=[],ct=[];for(let at=0;at<s;at++)rt[at]=0,K[at]=0,ct[at]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:rt,enabledAttributes:K,attributeDivisors:ct,object:z,attributes:{},index:null}}function m(z,rt,K,ct){let at=c.attributes,ot=rt.attributes,Mt=0,xt=K.getAttributes();for(let zt in xt)if(xt[zt].location>=0){let j=at[zt],mt=ot[zt];if(mt===void 0&&(zt==="instanceMatrix"&&z.instanceMatrix&&(mt=z.instanceMatrix),zt==="instanceColor"&&z.instanceColor&&(mt=z.instanceColor)),j===void 0||j.attribute!==mt||mt&&j.data!==mt.data)return!0;Mt++}return c.attributesNum!==Mt||c.index!==ct}function E(z,rt,K,ct){let at={},ot=rt.attributes,Mt=0,xt=K.getAttributes();for(let zt in xt)if(xt[zt].location>=0){let j=ot[zt];j===void 0&&(zt==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),zt==="instanceColor"&&z.instanceColor&&(j=z.instanceColor));let mt={};mt.attribute=j,j&&j.data&&(mt.data=j.data),at[zt]=mt,Mt++}c.attributes=at,c.attributesNum=Mt,c.index=ct}function y(){let z=c.newAttributes;for(let rt=0,K=z.length;rt<K;rt++)z[rt]=0}function T(z){D(z,0)}function D(z,rt){let K=c.newAttributes,ct=c.enabledAttributes,at=c.attributeDivisors;K[z]=1,ct[z]===0&&(n.enableVertexAttribArray(z),ct[z]=1),at[z]!==rt&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,rt),at[z]=rt)}function I(){let z=c.newAttributes,rt=c.enabledAttributes;for(let K=0,ct=rt.length;K<ct;K++)rt[K]!==z[K]&&(n.disableVertexAttribArray(K),rt[K]=0)}function L(z,rt,K,ct,at,ot,Mt){Mt===!0?n.vertexAttribIPointer(z,rt,K,at,ot):n.vertexAttribPointer(z,rt,K,ct,at,ot)}function G(z,rt,K,ct){if(i.isWebGL2===!1&&(z.isInstancedMesh||ct.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let at=ct.attributes,ot=K.getAttributes(),Mt=rt.defaultAttributeValues;for(let xt in ot){let zt=ot[xt];if(zt.location>=0){let ie=at[xt];if(ie===void 0&&(xt==="instanceMatrix"&&z.instanceMatrix&&(ie=z.instanceMatrix),xt==="instanceColor"&&z.instanceColor&&(ie=z.instanceColor)),ie!==void 0){let j=ie.normalized,mt=ie.itemSize,yt=e.get(ie);if(yt===void 0)continue;let Xt=yt.buffer,Ot=yt.type,Et=yt.bytesPerElement,Ht=i.isWebGL2===!0&&(Ot===n.INT||Ot===n.UNSIGNED_INT||ie.gpuType===Ku);if(ie.isInterleavedBufferAttribute){let Lt=ie.data,U=Lt.stride,pt=ie.offset;if(Lt.isInstancedInterleavedBuffer){for(let it=0;it<zt.locationSize;it++)D(zt.location+it,Lt.meshPerAttribute);z.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let it=0;it<zt.locationSize;it++)T(zt.location+it);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let it=0;it<zt.locationSize;it++)L(zt.location+it,mt/zt.locationSize,Ot,j,U*Et,(pt+mt/zt.locationSize*it)*Et,Ht)}else{if(ie.isInstancedBufferAttribute){for(let Lt=0;Lt<zt.locationSize;Lt++)D(zt.location+Lt,ie.meshPerAttribute);z.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Lt=0;Lt<zt.locationSize;Lt++)T(zt.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Lt=0;Lt<zt.locationSize;Lt++)L(zt.location+Lt,mt/zt.locationSize,Ot,j,mt*Et,mt/zt.locationSize*Lt*Et,Ht)}}else if(Mt!==void 0){let j=Mt[xt];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(zt.location,j);break;case 3:n.vertexAttrib3fv(zt.location,j);break;case 4:n.vertexAttrib4fv(zt.location,j);break;default:n.vertexAttrib1fv(zt.location,j)}}}}I()}function Y(){lt();for(let z in a){let rt=a[z];for(let K in rt){let ct=rt[K];for(let at in ct)x(ct[at].object),delete ct[at];delete rt[K]}delete a[z]}}function M(z){if(a[z.id]===void 0)return;let rt=a[z.id];for(let K in rt){let ct=rt[K];for(let at in ct)x(ct[at].object),delete ct[at];delete rt[K]}delete a[z.id]}function P(z){for(let rt in a){let K=a[rt];if(K[z.id]===void 0)continue;let ct=K[z.id];for(let at in ct)x(ct[at].object),delete ct[at];delete K[z.id]}}function lt(){ht(),h=!0,c!==l&&(c=l,p(c.object))}function ht(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:lt,resetDefaultState:ht,dispose:Y,releaseStatesOfGeometry:M,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:T,disableUnusedAttributes:I}}function _g(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<f;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function xg(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,T=o||t.has("OES_texture_float"),D=y&&T,I=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:y,floatFragmentTextures:T,floatVertexTextures:D,maxSamples:I}}function yg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new hi,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let E=r?0:i,y=E*4,T=m.clippingState||null;l.value=T,T=h(x,f,y,p);for(let D=0;D!==y;++D)T[D]=e[D];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=p+v*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,T=p;y!==v;++y,T+=4)o.copy(u[y]).applyMatrix4(E,a),o.normal.toArray(g,T),g[T+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function vg(n){let t=new WeakMap;function e(o,a){return a===Ol?o.mapping=qs:a===Fl&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===Fl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ql(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ta=class extends jo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ks=4,gu=[.125,.215,.35,.446,.526,.582],Yi=20,Sl=new ta,_u=new he,wl=null,Tl=0,El=0,Xi=(1+Math.sqrt(5))/2,Ds=1/Xi,xu=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,Xi,Ds),new O(0,Xi,-Ds),new O(Ds,0,Xi),new O(-Ds,0,Xi),new O(Xi,Ds,0),new O(-Xi,Ds,0)],ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,Tl,El),t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Rr,format:Wn,colorSpace:Ui,depthBuffer:!1},s=yu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bg(r)),this._blurMaterial=Mg(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Sl)}_sceneToCubeUV(t,e,i,s){let a=new rn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(_u),h.toneMapping=Qn,h.autoClear=!1;let p=new Ye({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new be(new Sn,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(_u),v=!0);for(let m=0;m<6;m++){let E=m%3;E===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):E===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Co(s,E*y,m>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Co(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Sl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=xu[(s-1)%xu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),v=r/x,g=isFinite(r)?1+Math.floor(h*v):Yi;g>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);let m=[],E=0;for(let L=0;L<Yi;++L){let G=L/v,Y=Math.exp(-G*G/2);m.push(Y),L===0?E+=Y:L<g&&(E+=2*Y)}for(let L=0;L<m.length;L++)m[L]=m[L]/E;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-i;let T=this._sizeLods[s],D=3*T*(s>y-ks?s-y+ks:0),I=4*(this._cubeSize-T);Co(e,D,I,3*T,2*T),l.setRenderTarget(e),l.render(u,Sl)}};function bg(n){let t=[],e=[],i=[],s=n,r=n-ks+1+gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ks?l=gu[o-n+ks-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,g=2,m=1,E=new Float32Array(v*x*p),y=new Float32Array(g*x*p),T=new Float32Array(m*x*p);for(let I=0;I<p;I++){let L=I%3*2/3-1,G=I>2?0:-1,Y=[L,G,0,L+2/3,G,0,L+2/3,G+1,0,L,G,0,L+2/3,G+1,0,L,G+1,0];E.set(Y,v*x*I),y.set(f,g*x*I);let M=[I,I,I,I,I,I];T.set(M,m*x*I)}let D=new Pe;D.setAttribute("position",new cn(E,v)),D.setAttribute("uv",new cn(y,g)),D.setAttribute("faceIndex",new cn(T,m)),t.push(D),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yu(n,t,e){let i=new di(n,t,e);return i.texture.mapping=va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mg(n,t,e){let i=new Float32Array(Yi),s=new O(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function vu(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function bu(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function Sg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ol||l===Fl,h=l===qs||l===Ys;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new ea(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ea(n));let f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function wg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tg(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let v=f.morphAttributes[x];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)t.update(f[x],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let v=p[x];for(let g=0,m=v.length;g<m;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let y=0,T=E.length;y<T;y+=3){let D=E[y+0],I=E[y+1],L=E[y+2];f.push(D,I,I,L,L,D)}}else if(x!==void 0){let E=x.array;v=x.version;for(let y=0,T=E.length/3-1;y<T;y+=3){let D=y+0,I=y+1,L=y+2;f.push(D,I,I,L,L,D)}}else return;let g=new(af(f)?Ko:Jo)(f,1);g.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Eg(n,t,e,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,x){n.drawElements(r,x,a,p*l),e.update(x,r,1)}function u(p,x,v){if(v===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,x,a,p*l,v),e.update(x,r,v)}function f(p,x,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<v;m++)this.render(p[m]/l,x[m]);else{g.multiDrawElementsWEBGL(r,x,0,a,p,0,v);let m=0;for(let E=0;E<v;E++)m+=x[E];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Ag(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Rg(n,t){return n[0]-t[0]}function Cg(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Pg(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ee,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,v=r.get(h);if(v===void 0||v.count!==x){let lt=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",lt)};v!==void 0&&v.texture.dispose();let g=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],D=h.morphAttributes.color||[],I=0;g===!0&&(I=1),m===!0&&(I=2),E===!0&&(I=3);let L=h.attributes.position.count*I,G=1;L>t.maxTextureSize&&(G=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let Y=new Float32Array(L*G*4*x),M=new Zo(Y,L,G,x);M.type=Kn,M.needsUpdate=!0;let P=I*4;for(let ht=0;ht<x;ht++){let z=y[ht],rt=T[ht],K=D[ht],ct=L*G*4*ht;for(let at=0;at<z.count;at++){let ot=at*P;g===!0&&(o.fromBufferAttribute(z,at),Y[ct+ot+0]=o.x,Y[ct+ot+1]=o.y,Y[ct+ot+2]=o.z,Y[ct+ot+3]=0),m===!0&&(o.fromBufferAttribute(rt,at),Y[ct+ot+4]=o.x,Y[ct+ot+5]=o.y,Y[ct+ot+6]=o.z,Y[ct+ot+7]=0),E===!0&&(o.fromBufferAttribute(K,at),Y[ct+ot+8]=o.x,Y[ct+ot+9]=o.y,Y[ct+ot+10]=o.z,Y[ct+ot+11]=K.itemSize===4?o.w:1)}}v={count:x,texture:M,size:new _t(L,G)},r.set(h,v),h.addEventListener("dispose",lt)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let g=0;for(let E=0;E<f.length;E++)g+=f[E];let m=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",f)}u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let p=f===void 0?0:f.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let y=0;y<p;y++)x[y]=[y,0];i[h.id]=x}for(let y=0;y<p;y++){let T=x[y];T[0]=y,T[1]=f[y]}x.sort(Cg);for(let y=0;y<8;y++)y<p&&x[y][1]?(a[y][0]=x[y][0],a[y][1]=x[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Rg);let v=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let T=a[y],D=T[0],I=T[1];D!==Number.MAX_SAFE_INTEGER&&I?(v&&h.getAttribute("morphTarget"+y)!==v[D]&&h.setAttribute("morphTarget"+y,v[D]),g&&h.getAttribute("morphNormal"+y)!==g[D]&&h.setAttribute("morphNormal"+y,g[D]),s[y]=I,m+=I):(v&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),g&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let E=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",E),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Ig(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var na=class extends bn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ki,h!==Ki&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ki&&(i=Ai),i===void 0&&h===Zs&&(i=Ji),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ff=new bn,df=new na(1,1);df.compareFunction=of;var pf=new Zo,mf=new Wl,gf=new Qo,Mu=[],Su=[],wu=new Float32Array(16),Tu=new Float32Array(9),Eu=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ma(n,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Lg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Eu.set(i),n.uniformMatrix2fv(this.addr,!1,Eu),He(e,i)}}function Fg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Tu.set(i),n.uniformMatrix3fv(this.addr,!1,Tu),He(e,i)}}function zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;wu.set(i),n.uniformMatrix4fv(this.addr,!1,wu),He(e,i)}}function Bg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Hg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?df:ff;e.setTexture2D(t||r,s)}function Zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mf,s)}function $g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gf,s)}function Jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pf,s)}function Kg(n){switch(n){case 5126:return Lg;case 35664:return Ug;case 35665:return Dg;case 35666:return Ng;case 35674:return Og;case 35675:return Fg;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}function jg(n,t){n.uniform1fv(this.addr,t)}function Qg(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function t_(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function e_(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function n_(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function i_(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function s_(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function r_(n,t){n.uniform1iv(this.addr,t)}function o_(n,t){n.uniform2iv(this.addr,t)}function a_(n,t){n.uniform3iv(this.addr,t)}function l_(n,t){n.uniform4iv(this.addr,t)}function c_(n,t){n.uniform1uiv(this.addr,t)}function h_(n,t){n.uniform2uiv(this.addr,t)}function u_(n,t){n.uniform3uiv(this.addr,t)}function f_(n,t){n.uniform4uiv(this.addr,t)}function d_(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ff,r[o])}function p_(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mf,r[o])}function m_(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gf,r[o])}function g_(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pf,r[o])}function __(n){switch(n){case 5126:return jg;case 35664:return Qg;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var Yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},Zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Al=/(\w+)(\])?(\[|\.)?/g;function Au(n,t){n.seq.push(t),n.map[t.id]=t}function x_(n,t,e){let i=n.name,s=i.length;for(Al.lastIndex=0;;){let r=Al.exec(i),o=Al.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Au(e,c===void 0?new Yl(a,n,t):new Zl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new $l(a),Au(e,u)),e=u}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);x_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ru(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var y_=37297,v_=0;function b_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function M_(n){let t=ye.getPrimaries(ye.workingColorSpace),e=ye.getPrimaries(n),i;switch(t===e?i="":t===Ho&&e===Vo?i="LinearDisplayP3ToLinearSRGB":t===Vo&&e===Ho&&(i="LinearSRGBToLinearDisplayP3"),n){case Ui:case ba:return[i,"LinearTransferOETF"];case Ge:case Lc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Cu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b_(n.getShaderSource(t),o)}else return s}function S_(n,t){let e=M_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function w_(n,t){let e;switch(t){case Gd:e="Linear";break;case Vd:e="Reinhard";break;case Hd:e="OptimizedCineon";break;case Wd:e="ACESFilmic";break;case qd:e="AgX";break;case Yd:e="Neutral";break;case Xd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function T_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Gs).join(`
`)}function E_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function A_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function R_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gs(n){return n!==""}function Pu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(n){return n.replace(C_,I_)}var P_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function I_(n,t){let e=le[t];if(e===void 0){let i=P_.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(n){return n.replace(L_,U_)}function U_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function D_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ya?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===md?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function N_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function F_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case kd:t="ENVMAP_BLENDING_ADD";break}return t}function z_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function B_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D_(e),c=N_(e),h=O_(e),u=F_(e),f=z_(e),p=e.isWebGL2?"":T_(e),x=E_(e),v=A_(r),g=s.createProgram(),m,E,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),m.length>0&&(m+=`
`),E=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),E.length>0&&(E+=`
`)):(m=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),E=[p,Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?le.tonemapping_pars_fragment:"",e.toneMapping!==Qn?w_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),o=Jl(o),o=Pu(o,e),o=Iu(o,e),a=Jl(a),a=Pu(a,e),a=Iu(a,e),o=Lu(o),a=Lu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let T=y+m+o,D=y+E+a,I=Ru(s,s.VERTEX_SHADER,T),L=Ru(s,s.FRAGMENT_SHADER,D);s.attachShader(g,I),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function G(lt){if(n.debug.checkShaderErrors){let ht=s.getProgramInfoLog(g).trim(),z=s.getShaderInfoLog(I).trim(),rt=s.getShaderInfoLog(L).trim(),K=!0,ct=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,I,L);else{let at=Cu(s,I,"vertex"),ot=Cu(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+lt.name+`
Material Type: `+lt.type+`

Program Info Log: `+ht+`
`+at+`
`+ot)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(z===""||rt==="")&&(ct=!1);ct&&(lt.diagnostics={runnable:K,programLog:ht,vertexShader:{log:z,prefix:m},fragmentShader:{log:rt,prefix:E}})}s.deleteShader(I),s.deleteShader(L),Y=new Xs(s,g),M=R_(s,g)}let Y;this.getUniforms=function(){return Y===void 0&&G(this),Y};let M;this.getAttributes=function(){return M===void 0&&G(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,y_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=L,this}var k_=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jl(t),e.set(t,i)),i}},jl=class{constructor(t){this.id=k_++,this.code=t,this.usedTimes=0}};function G_(n,t,e,i,s,r,o){let a=new Cr,l=new Kl,c=new Set,h=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,P,lt,ht,z){let rt=ht.fog,K=z.geometry,ct=M.isMeshStandardMaterial?ht.environment:null,at=(M.isMeshStandardMaterial?e:t).get(M.envMap||ct),ot=at&&at.mapping===va?at.image.height:null,Mt=v[M.type];M.precision!==null&&(x=s.getMaxPrecision(M.precision),x!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",x,"instead."));let xt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,zt=xt!==void 0?xt.length:0,ie=0;K.morphAttributes.position!==void 0&&(ie=1),K.morphAttributes.normal!==void 0&&(ie=2),K.morphAttributes.color!==void 0&&(ie=3);let j,mt,yt,Xt;if(Mt){let me=Jn[Mt];j=me.vertexShader,mt=me.fragmentShader}else j=M.vertexShader,mt=M.fragmentShader,l.update(M),yt=l.getVertexShaderID(M),Xt=l.getFragmentShaderID(M);let Ot=n.getRenderTarget(),Et=z.isInstancedMesh===!0,Ht=z.isBatchedMesh===!0,Lt=!!M.map,U=!!M.matcap,pt=!!at,it=!!M.aoMap,St=!!M.lightMap,ft=!!M.bumpMap,Bt=!!M.normalMap,Dt=!!M.displacementMap,Wt=!!M.emissiveMap,oe=!!M.metalnessMap,C=!!M.roughnessMap,w=M.anisotropy>0,Q=M.clearcoat>0,st=M.iridescence>0,J=M.sheen>0,nt=M.transmission>0,wt=w&&!!M.anisotropyMap,Zt=Q&&!!M.clearcoatMap,gt=Q&&!!M.clearcoatNormalMap,Pt=Q&&!!M.clearcoatRoughnessMap,Kt=st&&!!M.iridescenceMap,bt=st&&!!M.iridescenceThicknessMap,_e=J&&!!M.sheenColorMap,kt=J&&!!M.sheenRoughnessMap,Jt=!!M.specularMap,qt=!!M.specularColorMap,Ft=!!M.specularIntensityMap,ee=nt&&!!M.transmissionMap,se=nt&&!!M.thicknessMap,ve=!!M.gradientMap,k=!!M.alphaMap,It=M.alphaTest>0,$=!!M.alphaHash,Tt=!!M.extensions,Nt=Qn;M.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let ue={isWebGL2:u,shaderID:Mt,shaderType:M.type,shaderName:M.name,vertexShader:j,fragmentShader:mt,defines:M.defines,customVertexShaderID:yt,customFragmentShaderID:Xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:x,batching:Ht,instancing:Et,instancingColor:Et&&z.instanceColor!==null,instancingMorph:Et&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Ui,alphaToCoverage:!!M.alphaToCoverage,map:Lt,matcap:U,envMap:pt,envMapMode:pt&&at.mapping,envMapCubeUVHeight:ot,aoMap:it,lightMap:St,bumpMap:ft,normalMap:Bt,displacementMap:p&&Dt,emissiveMap:Wt,normalMapObjectSpace:Bt&&M.normalMapType===ip,normalMapTangentSpace:Bt&&M.normalMapType===Ic,metalnessMap:oe,roughnessMap:C,anisotropy:w,anisotropyMap:wt,clearcoat:Q,clearcoatMap:Zt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Pt,iridescence:st,iridescenceMap:Kt,iridescenceThicknessMap:bt,sheen:J,sheenColorMap:_e,sheenRoughnessMap:kt,specularMap:Jt,specularColorMap:qt,specularIntensityMap:Ft,transmission:nt,transmissionMap:ee,thicknessMap:se,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Hs&&M.alphaToCoverage===!1,alphaMap:k,alphaTest:It,alphaHash:$,combine:M.combine,mapUv:Lt&&g(M.map.channel),aoMapUv:it&&g(M.aoMap.channel),lightMapUv:St&&g(M.lightMap.channel),bumpMapUv:ft&&g(M.bumpMap.channel),normalMapUv:Bt&&g(M.normalMap.channel),displacementMapUv:Dt&&g(M.displacementMap.channel),emissiveMapUv:Wt&&g(M.emissiveMap.channel),metalnessMapUv:oe&&g(M.metalnessMap.channel),roughnessMapUv:C&&g(M.roughnessMap.channel),anisotropyMapUv:wt&&g(M.anisotropyMap.channel),clearcoatMapUv:Zt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:kt&&g(M.sheenRoughnessMap.channel),specularMapUv:Jt&&g(M.specularMap.channel),specularColorMapUv:qt&&g(M.specularColorMap.channel),specularIntensityMapUv:Ft&&g(M.specularIntensityMap.channel),transmissionMapUv:ee&&g(M.transmissionMap.channel),thicknessMapUv:se&&g(M.thicknessMap.channel),alphaMapUv:k&&g(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Bt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(Lt||k),fog:!!rt,useFog:M.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:ie,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&lt.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Lt&&M.map.isVideoTexture===!0&&ye.getTransfer(M.map.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Tt&&M.extensions.derivatives===!0,extensionFragDepth:Tt&&M.extensions.fragDepth===!0,extensionDrawBuffers:Tt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Tt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Tt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Tt&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function E(M){let P=[];if(M.shaderID?P.push(M.shaderID):(P.push(M.customVertexShaderID),P.push(M.customFragmentShaderID)),M.defines!==void 0)for(let lt in M.defines)P.push(lt),P.push(M.defines[lt]);return M.isRawShaderMaterial===!1&&(y(P,M),T(P,M),P.push(n.outputColorSpace)),P.push(M.customProgramCacheKey),P.join()}function y(M,P){M.push(P.precision),M.push(P.outputColorSpace),M.push(P.envMapMode),M.push(P.envMapCubeUVHeight),M.push(P.mapUv),M.push(P.alphaMapUv),M.push(P.lightMapUv),M.push(P.aoMapUv),M.push(P.bumpMapUv),M.push(P.normalMapUv),M.push(P.displacementMapUv),M.push(P.emissiveMapUv),M.push(P.metalnessMapUv),M.push(P.roughnessMapUv),M.push(P.anisotropyMapUv),M.push(P.clearcoatMapUv),M.push(P.clearcoatNormalMapUv),M.push(P.clearcoatRoughnessMapUv),M.push(P.iridescenceMapUv),M.push(P.iridescenceThicknessMapUv),M.push(P.sheenColorMapUv),M.push(P.sheenRoughnessMapUv),M.push(P.specularMapUv),M.push(P.specularColorMapUv),M.push(P.specularIntensityMapUv),M.push(P.transmissionMapUv),M.push(P.thicknessMapUv),M.push(P.combine),M.push(P.fogExp2),M.push(P.sizeAttenuation),M.push(P.morphTargetsCount),M.push(P.morphAttributeCount),M.push(P.numDirLights),M.push(P.numPointLights),M.push(P.numSpotLights),M.push(P.numSpotLightMaps),M.push(P.numHemiLights),M.push(P.numRectAreaLights),M.push(P.numDirLightShadows),M.push(P.numPointLightShadows),M.push(P.numSpotLightShadows),M.push(P.numSpotLightShadowsWithMaps),M.push(P.numLightProbes),M.push(P.shadowMapType),M.push(P.toneMapping),M.push(P.numClippingPlanes),M.push(P.numClipIntersection),M.push(P.depthPacking)}function T(M,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.instancingMorph&&a.enable(4),P.matcap&&a.enable(5),P.envMap&&a.enable(6),P.normalMapObjectSpace&&a.enable(7),P.normalMapTangentSpace&&a.enable(8),P.clearcoat&&a.enable(9),P.iridescence&&a.enable(10),P.alphaTest&&a.enable(11),P.vertexColors&&a.enable(12),P.vertexAlphas&&a.enable(13),P.vertexUv1s&&a.enable(14),P.vertexUv2s&&a.enable(15),P.vertexUv3s&&a.enable(16),P.vertexTangents&&a.enable(17),P.anisotropy&&a.enable(18),P.alphaHash&&a.enable(19),P.batching&&a.enable(20),M.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.alphaToCoverage&&a.enable(20),M.push(a.mask)}function D(M){let P=v[M.type],lt;if(P){let ht=Jn[P];lt=Rp.clone(ht.uniforms)}else lt=M.uniforms;return lt}function I(M,P){let lt;for(let ht=0,z=h.length;ht<z;ht++){let rt=h[ht];if(rt.cacheKey===P){lt=rt,++lt.usedTimes;break}}return lt===void 0&&(lt=new B_(n,P,M,r),h.push(lt)),lt}function L(M){if(--M.usedTimes===0){let P=h.indexOf(M);h[P]=h[h.length-1],h.pop(),M.destroy()}}function G(M){l.remove(M)}function Y(){l.dispose()}return{getParameters:m,getProgramCacheKey:E,getUniforms:D,acquireProgram:I,releaseProgram:L,releaseShaderCache:G,programs:h,dispose:Y}}function V_(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function H_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Du(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,x,v,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,p,x,v,g){let m=o(u,f,p,x,v,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,f,p,x,v,g){let m=o(u,f,p,x,v,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||H_),i.length>1&&i.sort(f||Du),s.length>1&&s.sort(f||Du)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function W_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Nu,n.set(i,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function X_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new he};break;case"SpotLight":e={position:new O,direction:new O,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function q_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Y_=0;function Z_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $_(n,t){let e=new X_,i=q_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new O);let r=new O,o=new pe,a=new pe;function l(h,u){let f=0,p=0,x=0;for(let lt=0;lt<9;lt++)s.probe[lt].set(0,0,0);let v=0,g=0,m=0,E=0,y=0,T=0,D=0,I=0,L=0,G=0,Y=0;h.sort(Z_);let M=u===!0?Math.PI:1;for(let lt=0,ht=h.length;lt<ht;lt++){let z=h[lt],rt=z.color,K=z.intensity,ct=z.distance,at=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)f+=rt.r*K*M,p+=rt.g*K*M,x+=rt.b*K*M;else if(z.isLightProbe){for(let ot=0;ot<9;ot++)s.probe[ot].addScaledVector(z.sh.coefficients[ot],K);Y++}else if(z.isDirectionalLight){let ot=e.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity*M),z.castShadow){let Mt=z.shadow,xt=i.get(z);xt.shadowBias=Mt.bias,xt.shadowNormalBias=Mt.normalBias,xt.shadowRadius=Mt.radius,xt.shadowMapSize=Mt.mapSize,s.directionalShadow[v]=xt,s.directionalShadowMap[v]=at,s.directionalShadowMatrix[v]=z.shadow.matrix,T++}s.directional[v]=ot,v++}else if(z.isSpotLight){let ot=e.get(z);ot.position.setFromMatrixPosition(z.matrixWorld),ot.color.copy(rt).multiplyScalar(K*M),ot.distance=ct,ot.coneCos=Math.cos(z.angle),ot.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ot.decay=z.decay,s.spot[m]=ot;let Mt=z.shadow;if(z.map&&(s.spotLightMap[L]=z.map,L++,Mt.updateMatrices(z),z.castShadow&&G++),s.spotLightMatrix[m]=Mt.matrix,z.castShadow){let xt=i.get(z);xt.shadowBias=Mt.bias,xt.shadowNormalBias=Mt.normalBias,xt.shadowRadius=Mt.radius,xt.shadowMapSize=Mt.mapSize,s.spotShadow[m]=xt,s.spotShadowMap[m]=at,I++}m++}else if(z.isRectAreaLight){let ot=e.get(z);ot.color.copy(rt).multiplyScalar(K),ot.halfWidth.set(z.width*.5,0,0),ot.halfHeight.set(0,z.height*.5,0),s.rectArea[E]=ot,E++}else if(z.isPointLight){let ot=e.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity*M),ot.distance=z.distance,ot.decay=z.decay,z.castShadow){let Mt=z.shadow,xt=i.get(z);xt.shadowBias=Mt.bias,xt.shadowNormalBias=Mt.normalBias,xt.shadowRadius=Mt.radius,xt.shadowMapSize=Mt.mapSize,xt.shadowCameraNear=Mt.camera.near,xt.shadowCameraFar=Mt.camera.far,s.pointShadow[g]=xt,s.pointShadowMap[g]=at,s.pointShadowMatrix[g]=z.shadow.matrix,D++}s.point[g]=ot,g++}else if(z.isHemisphereLight){let ot=e.get(z);ot.skyColor.copy(z.color).multiplyScalar(K*M),ot.groundColor.copy(z.groundColor).multiplyScalar(K*M),s.hemi[y]=ot,y++}}E>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=x;let P=s.hash;(P.directionalLength!==v||P.pointLength!==g||P.spotLength!==m||P.rectAreaLength!==E||P.hemiLength!==y||P.numDirectionalShadows!==T||P.numPointShadows!==D||P.numSpotShadows!==I||P.numSpotMaps!==L||P.numLightProbes!==Y)&&(s.directional.length=v,s.spot.length=m,s.rectArea.length=E,s.point.length=g,s.hemi.length=y,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=I,s.spotShadowMap.length=I,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=I+L-G,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=Y,P.directionalLength=v,P.pointLength=g,P.spotLength=m,P.rectAreaLength=E,P.hemiLength=y,P.numDirectionalShadows=T,P.numPointShadows=D,P.numSpotShadows=I,P.numSpotMaps=L,P.numLightProbes=Y,s.version=Y_++)}function c(h,u){let f=0,p=0,x=0,v=0,g=0,m=u.matrixWorldInverse;for(let E=0,y=h.length;E<y;E++){let T=h[E];if(T.isDirectionalLight){let D=s.directional[f];D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(m),f++}else if(T.isSpotLight){let D=s.spot[x];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let D=s.rectArea[v];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(m),a.identity(),o.copy(T.matrixWorld),o.premultiply(m),a.extractRotation(o),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let D=s.point[p];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let D=s.hemi[g];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function Ou(n,t){let e=new $_(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function J_(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Ou(n,t),e.set(r,[l])):o>=a.length?(l=new Ou(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ql=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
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
}`;function Q_(n,t,e){let i=new Pr,s=new _t,r=new _t,o=new Ee,a=new Ql({depthPacking:np}),l=new tc,c={},h=e.maxTextureSize,u={[Pi]:ln,[ln]:Pi,[on]:on},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:K_,fragmentShader:j_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Pe;x.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new be(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let m=this.type;this.render=function(I,L,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let Y=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),lt=n.state;lt.setBlending(Ri),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);let ht=m!==ci&&this.type===ci,z=m===ci&&this.type!==ci;for(let rt=0,K=I.length;rt<K;rt++){let ct=I[rt],at=ct.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let ot=at.getFrameExtents();if(s.multiply(ot),r.copy(at.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,at.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,at.mapSize.y=r.y)),at.map===null||ht===!0||z===!0){let xt=this.type!==ci?{minFilter:$e,magFilter:$e}:{};at.map!==null&&at.map.dispose(),at.map=new di(s.x,s.y,xt),at.map.texture.name=ct.name+".shadowMap",at.camera.updateProjectionMatrix()}n.setRenderTarget(at.map),n.clear();let Mt=at.getViewportCount();for(let xt=0;xt<Mt;xt++){let zt=at.getViewport(xt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),lt.viewport(o),at.updateMatrices(ct,xt),i=at.getFrustum(),T(L,G,at.camera,ct,this.type)}at.isPointLightShadow!==!0&&this.type===ci&&E(at,G),at.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(Y,M,P)};function E(I,L){let G=t.update(v);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,G,f,v,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,G,p,v,null)}function y(I,L,G,Y){let M=null,P=G.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)M=P;else if(M=G.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let lt=M.uuid,ht=L.uuid,z=c[lt];z===void 0&&(z={},c[lt]=z);let rt=z[ht];rt===void 0&&(rt=M.clone(),z[ht]=rt,L.addEventListener("dispose",D)),M=rt}if(M.visible=L.visible,M.wireframe=L.wireframe,Y===ci?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:u[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,G.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let lt=n.properties.get(M);lt.light=G}return M}function T(I,L,G,Y,M){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===ci)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,I.matrixWorld);let ht=t.update(I),z=I.material;if(Array.isArray(z)){let rt=ht.groups;for(let K=0,ct=rt.length;K<ct;K++){let at=rt[K],ot=z[at.materialIndex];if(ot&&ot.visible){let Mt=y(I,ot,Y,M);I.onBeforeShadow(n,I,L,G,ht,Mt,at),n.renderBufferDirect(G,null,ht,Mt,I,at),I.onAfterShadow(n,I,L,G,ht,Mt,at)}}}else if(z.visible){let rt=y(I,z,Y,M);I.onBeforeShadow(n,I,L,G,ht,rt,null),n.renderBufferDirect(G,null,ht,rt,I,null),I.onAfterShadow(n,I,L,G,ht,rt,null)}}let lt=I.children;for(let ht=0,z=lt.length;ht<z;ht++)T(lt[ht],L,G,Y,M)}function D(I){I.target.removeEventListener("dispose",D);for(let G in c){let Y=c[G],M=I.target.uuid;M in Y&&(Y[M].dispose(),delete Y[M])}}}function tx(n,t,e){let i=e.isWebGL2;function s(){let k=!1,It=new Ee,$=null,Tt=new Ee(0,0,0,0);return{setMask:function(Nt){$!==Nt&&!k&&(n.colorMask(Nt,Nt,Nt,Nt),$=Nt)},setLocked:function(Nt){k=Nt},setClear:function(Nt,ue,me,Me,d){d===!0&&(Nt*=Me,ue*=Me,me*=Me),It.set(Nt,ue,me,Me),Tt.equals(It)===!1&&(n.clearColor(Nt,ue,me,Me),Tt.copy(It))},reset:function(){k=!1,$=null,Tt.set(-1,0,0,0)}}}function r(){let k=!1,It=null,$=null,Tt=null;return{setTest:function(Nt){Nt?Et(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(Nt){It!==Nt&&!k&&(n.depthMask(Nt),It=Nt)},setFunc:function(Nt){if($!==Nt){switch(Nt){case Ld:n.depthFunc(n.NEVER);break;case Ud:n.depthFunc(n.ALWAYS);break;case Dd:n.depthFunc(n.LESS);break;case zo:n.depthFunc(n.LEQUAL);break;case Nd:n.depthFunc(n.EQUAL);break;case Od:n.depthFunc(n.GEQUAL);break;case Fd:n.depthFunc(n.GREATER);break;case zd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=Nt}},setLocked:function(Nt){k=Nt},setClear:function(Nt){Tt!==Nt&&(n.clearDepth(Nt),Tt=Nt)},reset:function(){k=!1,It=null,$=null,Tt=null}}}function o(){let k=!1,It=null,$=null,Tt=null,Nt=null,ue=null,me=null,Me=null,d=null;return{setTest:function(_){k||(_?Et(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(_){It!==_&&!k&&(n.stencilMask(_),It=_)},setFunc:function(_,S,A){($!==_||Tt!==S||Nt!==A)&&(n.stencilFunc(_,S,A),$=_,Tt=S,Nt=A)},setOp:function(_,S,A){(ue!==_||me!==S||Me!==A)&&(n.stencilOp(_,S,A),ue=_,me=S,Me=A)},setLocked:function(_){k=_},setClear:function(_){d!==_&&(n.clearStencil(_),d=_)},reset:function(){k=!1,It=null,$=null,Tt=null,Nt=null,ue=null,me=null,Me=null,d=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},p={},x=new WeakMap,v=[],g=null,m=!1,E=null,y=null,T=null,D=null,I=null,L=null,G=null,Y=new he(0,0,0),M=0,P=!1,lt=null,ht=null,z=null,rt=null,K=null,ct=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),at=!1,ot=0,Mt=n.getParameter(n.VERSION);Mt.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Mt)[1]),at=ot>=1):Mt.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Mt)[1]),at=ot>=2);let xt=null,zt={},ie=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),mt=new Ee().fromArray(ie),yt=new Ee().fromArray(j);function Xt(k,It,$,Tt){let Nt=new Uint8Array(4),ue=n.createTexture();n.bindTexture(k,ue),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<$;me++)i&&(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)?n.texImage3D(It,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(It+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return ue}let Ot={};Ot[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ot[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Et(n.DEPTH_TEST),l.setFunc(zo),Dt(!1),Wt(ph),Et(n.CULL_FACE),ft(Ri);function Et(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function Ht(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function Lt(k,It){return p[k]!==It?(n.bindFramebuffer(k,It),p[k]=It,i&&(k===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=It),k===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=It)),!0):!1}function U(k,It){let $=v,Tt=!1;if(k){$=x.get(It),$===void 0&&($=[],x.set(It,$));let Nt=k.textures;if($.length!==Nt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,me=Nt.length;ue<me;ue++)$[ue]=n.COLOR_ATTACHMENT0+ue;$.length=Nt.length,Tt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,Tt=!0);if(Tt)if(e.isWebGL2)n.drawBuffers($);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL($);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function pt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let it={[qi]:n.FUNC_ADD,[_d]:n.FUNC_SUBTRACT,[xd]:n.FUNC_REVERSE_SUBTRACT};if(i)it[xh]=n.MIN,it[yh]=n.MAX;else{let k=t.get("EXT_blend_minmax");k!==null&&(it[xh]=k.MIN_EXT,it[yh]=k.MAX_EXT)}let St={[yd]:n.ZERO,[vd]:n.ONE,[bd]:n.SRC_COLOR,[Dl]:n.SRC_ALPHA,[Ad]:n.SRC_ALPHA_SATURATE,[Td]:n.DST_COLOR,[Sd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[Ed]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Rd]:n.CONSTANT_COLOR,[Cd]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(k,It,$,Tt,Nt,ue,me,Me,d,_){if(k===Ri){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(Et(n.BLEND),m=!0),k!==gd){if(k!==E||_!==P){if((y!==qi||I!==qi)&&(n.blendEquation(n.FUNC_ADD),y=qi,I=qi),_)switch(k){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mh:n.blendFunc(n.ONE,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,D=null,L=null,G=null,Y.set(0,0,0),M=0,E=k,P=_}return}Nt=Nt||It,ue=ue||$,me=me||Tt,(It!==y||Nt!==I)&&(n.blendEquationSeparate(it[It],it[Nt]),y=It,I=Nt),($!==T||Tt!==D||ue!==L||me!==G)&&(n.blendFuncSeparate(St[$],St[Tt],St[ue],St[me]),T=$,D=Tt,L=ue,G=me),(Me.equals(Y)===!1||d!==M)&&(n.blendColor(Me.r,Me.g,Me.b,d),Y.copy(Me),M=d),E=k,P=!1}function Bt(k,It){k.side===on?Ht(n.CULL_FACE):Et(n.CULL_FACE);let $=k.side===ln;It&&($=!$),Dt($),k.blending===Hs&&k.transparent===!1?ft(Ri):ft(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);let Tt=k.stencilWrite;c.setTest(Tt),Tt&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),C(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(k){lt!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),lt=k)}function Wt(k){k!==dd?(Et(n.CULL_FACE),k!==ht&&(k===ph?n.cullFace(n.BACK):k===pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),ht=k}function oe(k){k!==z&&(at&&n.lineWidth(k),z=k)}function C(k,It,$){k?(Et(n.POLYGON_OFFSET_FILL),(rt!==It||K!==$)&&(n.polygonOffset(It,$),rt=It,K=$)):Ht(n.POLYGON_OFFSET_FILL)}function w(k){k?Et(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function Q(k){k===void 0&&(k=n.TEXTURE0+ct-1),xt!==k&&(n.activeTexture(k),xt=k)}function st(k,It,$){$===void 0&&(xt===null?$=n.TEXTURE0+ct-1:$=xt);let Tt=zt[$];Tt===void 0&&(Tt={type:void 0,texture:void 0},zt[$]=Tt),(Tt.type!==k||Tt.texture!==It)&&(xt!==$&&(n.activeTexture($),xt=$),n.bindTexture(k,It||Ot[k]),Tt.type=k,Tt.texture=It)}function J(){let k=zt[xt];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Zt(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(k){mt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),mt.copy(k))}function Ft(k){yt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),yt.copy(k))}function ee(k,It){let $=u.get(It);$===void 0&&($=new WeakMap,u.set(It,$));let Tt=$.get(k);Tt===void 0&&(Tt=n.getUniformBlockIndex(It,k.name),$.set(k,Tt))}function se(k,It){let Tt=u.get(It).get(k);h.get(It)!==Tt&&(n.uniformBlockBinding(It,Tt,k.__bindingPointIndex),h.set(It,Tt))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},xt=null,zt={},p={},x=new WeakMap,v=[],g=null,m=!1,E=null,y=null,T=null,D=null,I=null,L=null,G=null,Y=new he(0,0,0),M=0,P=!1,lt=null,ht=null,z=null,rt=null,K=null,mt.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Et,disable:Ht,bindFramebuffer:Lt,drawBuffers:U,useProgram:pt,setBlending:ft,setMaterial:Bt,setFlipSided:Dt,setCullFace:Wt,setLineWidth:oe,setPolygonOffset:C,setScissorTest:w,activeTexture:Q,bindTexture:st,unbindTexture:J,compressedTexImage2D:nt,compressedTexImage3D:wt,texImage2D:kt,texImage3D:Jt,updateUBOMapping:ee,uniformBlockBinding:se,texStorage2D:bt,texStorage3D:_e,texSubImage2D:Zt,texSubImage3D:gt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Kt,scissor:qt,viewport:Ft,reset:ve}}function ex(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _t,u=new WeakMap,f,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,w){return x?new OffscreenCanvas(C,w):Xo("canvas")}function g(C,w,Q,st){let J=1,nt=oe(C);if((nt.width>st||nt.height>st)&&(J=st/Math.max(nt.width,nt.height)),J<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let wt=w?Vl:Math.floor,Zt=wt(J*nt.width),gt=wt(J*nt.height);f===void 0&&(f=v(Zt,gt));let Pt=Q?v(Zt,gt):f;return Pt.width=Zt,Pt.height=gt,Pt.getContext("2d").drawImage(C,0,0,Zt,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Zt+"x"+gt+")."),Pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){let w=oe(C);return Kh(w.width)&&Kh(w.height)}function E(C){return a?!1:C.wrapS!==gn||C.wrapT!==gn||C.minFilter!==$e&&C.minFilter!==vn}function y(C,w){return C.generateMipmaps&&w&&C.minFilter!==$e&&C.minFilter!==vn}function T(C){n.generateMipmap(C)}function D(C,w,Q,st,J=!1){if(a===!1)return w;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let nt=w;if(w===n.RED&&(Q===n.FLOAT&&(nt=n.R32F),Q===n.HALF_FLOAT&&(nt=n.R16F),Q===n.UNSIGNED_BYTE&&(nt=n.R8)),w===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(nt=n.R8UI),Q===n.UNSIGNED_SHORT&&(nt=n.R16UI),Q===n.UNSIGNED_INT&&(nt=n.R32UI),Q===n.BYTE&&(nt=n.R8I),Q===n.SHORT&&(nt=n.R16I),Q===n.INT&&(nt=n.R32I)),w===n.RG&&(Q===n.FLOAT&&(nt=n.RG32F),Q===n.HALF_FLOAT&&(nt=n.RG16F),Q===n.UNSIGNED_BYTE&&(nt=n.RG8)),w===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Q===n.UNSIGNED_INT&&(nt=n.RG32UI),Q===n.BYTE&&(nt=n.RG8I),Q===n.SHORT&&(nt=n.RG16I),Q===n.INT&&(nt=n.RG32I)),w===n.RGBA){let wt=J?Go:ye.getTransfer(st);Q===n.FLOAT&&(nt=n.RGBA32F),Q===n.HALF_FLOAT&&(nt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(nt=wt===Se?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function I(C,w,Q){return y(C,Q)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==vn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){return C===$e||C===vh||C===fr?n.NEAREST:n.LINEAR}function G(C){let w=C.target;w.removeEventListener("dispose",G),M(w),w.isVideoTexture&&u.delete(w)}function Y(C){let w=C.target;w.removeEventListener("dispose",Y),lt(w)}function M(C){let w=i.get(C);if(w.__webglInit===void 0)return;let Q=C.source,st=p.get(Q);if(st){let J=st[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&P(C),Object.keys(st).length===0&&p.delete(Q)}i.remove(C)}function P(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let Q=C.source,st=p.get(Q);delete st[w.__cacheKey],o.memory.textures--}function lt(C){let w=i.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let J=0;J<w.__webglFramebuffer[st].length;J++)n.deleteFramebuffer(w.__webglFramebuffer[st][J]);else n.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)n.deleteFramebuffer(w.__webglFramebuffer[st]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=C.textures;for(let st=0,J=Q.length;st<J;st++){let nt=i.get(Q[st]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(Q[st])}i.remove(C)}let ht=0;function z(){ht=0}function rt(){let C=ht;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),ht+=1,C}function K(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ct(C,w){let Q=i.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){let st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(Q,C,w);return}}e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+w)}function at(C,w){let Q=i.get(C);if(C.version>0&&Q.__version!==C.version){yt(Q,C,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+w)}function ot(C,w){let Q=i.get(C);if(C.version>0&&Q.__version!==C.version){yt(Q,C,w);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+w)}function Mt(C,w){let Q=i.get(C);if(C.version>0&&Q.__version!==C.version){Xt(Q,C,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+w)}let xt={[Ar]:n.REPEAT,[gn]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},zt={[$e]:n.NEAREST,[vh]:n.NEAREST_MIPMAP_NEAREST,[fr]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[$a]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},ie={[sp]:n.NEVER,[hp]:n.ALWAYS,[rp]:n.LESS,[of]:n.LEQUAL,[op]:n.EQUAL,[cp]:n.GEQUAL,[ap]:n.GREATER,[lp]:n.NOTEQUAL};function j(C,w,Q){if(w.type===Kn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===vn||w.magFilter===$a||w.magFilter===fr||w.magFilter===Zi||w.minFilter===vn||w.minFilter===$a||w.minFilter===fr||w.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(n.texParameteri(C,n.TEXTURE_WRAP_S,xt[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,xt[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,xt[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,zt[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,zt[w.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==gn||w.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,L(w.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,L(w.minFilter)),w.minFilter!==$e&&w.minFilter!==vn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ie[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==fr&&w.minFilter!==Zi||w.type===Kn&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===Rr&&t.has("OES_texture_half_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function mt(C,w){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",G));let st=w.source,J=p.get(st);J===void 0&&(J={},p.set(st,J));let nt=K(w);if(nt!==C.__cacheKey){J[nt]===void 0&&(J[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),J[nt].usedTimes++;let wt=J[C.__cacheKey];wt!==void 0&&(J[C.__cacheKey].usedTimes--,wt.usedTimes===0&&P(w)),C.__cacheKey=nt,C.__webglTexture=J[nt].texture}return Q}function yt(C,w,Q){let st=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=n.TEXTURE_3D);let J=mt(C,w),nt=w.source;e.bindTexture(st,C.__webglTexture,n.TEXTURE0+Q);let wt=i.get(nt);if(nt.version!==wt.__version||J===!0){e.activeTexture(n.TEXTURE0+Q);let Zt=ye.getPrimaries(ye.workingColorSpace),gt=w.colorSpace===Ei?null:ye.getPrimaries(w.colorSpace),Pt=w.colorSpace===Ei||Zt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Kt=E(w)&&m(w.image)===!1,bt=g(w.image,Kt,!1,s.maxTextureSize);bt=Wt(w,bt);let _e=m(bt)||a,kt=r.convert(w.format,w.colorSpace),Jt=r.convert(w.type),qt=D(w.internalFormat,kt,Jt,w.colorSpace,w.isVideoTexture);j(st,w,_e);let Ft,ee=w.mipmaps,se=a&&w.isVideoTexture!==!0&&qt!==rf,ve=wt.__version===void 0||J===!0,k=nt.dataReady,It=I(w,bt,_e);if(w.isDepthTexture)qt=n.DEPTH_COMPONENT,a?w.type===Kn?qt=n.DEPTH_COMPONENT32F:w.type===Ai?qt=n.DEPTH_COMPONENT24:w.type===Ji?qt=n.DEPTH24_STENCIL8:qt=n.DEPTH_COMPONENT16:w.type===Kn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Ki&&qt===n.DEPTH_COMPONENT&&w.type!==Pc&&w.type!==Ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ai,Jt=r.convert(w.type)),w.format===Zs&&qt===n.DEPTH_COMPONENT&&(qt=n.DEPTH_STENCIL,w.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Ji,Jt=r.convert(w.type))),ve&&(se?e.texStorage2D(n.TEXTURE_2D,1,qt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,qt,bt.width,bt.height,0,kt,Jt,null));else if(w.isDataTexture)if(ee.length>0&&_e){se&&ve&&e.texStorage2D(n.TEXTURE_2D,It,qt,ee[0].width,ee[0].height);for(let $=0,Tt=ee.length;$<Tt;$++)Ft=ee[$],se?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Ft.width,Ft.height,kt,Jt,Ft.data):e.texImage2D(n.TEXTURE_2D,$,qt,Ft.width,Ft.height,0,kt,Jt,Ft.data);w.generateMipmaps=!1}else se?(ve&&e.texStorage2D(n.TEXTURE_2D,It,qt,bt.width,bt.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt.width,bt.height,kt,Jt,bt.data)):e.texImage2D(n.TEXTURE_2D,0,qt,bt.width,bt.height,0,kt,Jt,bt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,qt,ee[0].width,ee[0].height,bt.depth);for(let $=0,Tt=ee.length;$<Tt;$++)Ft=ee[$],w.format!==Wn?kt!==null?se?k&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ft.width,Ft.height,bt.depth,kt,Ft.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,qt,Ft.width,Ft.height,bt.depth,0,Ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ft.width,Ft.height,bt.depth,kt,Jt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,qt,Ft.width,Ft.height,bt.depth,0,kt,Jt,Ft.data)}else{se&&ve&&e.texStorage2D(n.TEXTURE_2D,It,qt,ee[0].width,ee[0].height);for(let $=0,Tt=ee.length;$<Tt;$++)Ft=ee[$],w.format!==Wn?kt!==null?se?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Ft.width,Ft.height,kt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,$,qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Ft.width,Ft.height,kt,Jt,Ft.data):e.texImage2D(n.TEXTURE_2D,$,qt,Ft.width,Ft.height,0,kt,Jt,Ft.data)}else if(w.isDataArrayTexture)se?(ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,qt,bt.width,bt.height,bt.depth),k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,kt,Jt,bt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,qt,bt.width,bt.height,bt.depth,0,kt,Jt,bt.data);else if(w.isData3DTexture)se?(ve&&e.texStorage3D(n.TEXTURE_3D,It,qt,bt.width,bt.height,bt.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,kt,Jt,bt.data)):e.texImage3D(n.TEXTURE_3D,0,qt,bt.width,bt.height,bt.depth,0,kt,Jt,bt.data);else if(w.isFramebufferTexture){if(ve)if(se)e.texStorage2D(n.TEXTURE_2D,It,qt,bt.width,bt.height);else{let $=bt.width,Tt=bt.height;for(let Nt=0;Nt<It;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,qt,$,Tt,0,kt,Jt,null),$>>=1,Tt>>=1}}else if(ee.length>0&&_e){if(se&&ve){let $=oe(ee[0]);e.texStorage2D(n.TEXTURE_2D,It,qt,$.width,$.height)}for(let $=0,Tt=ee.length;$<Tt;$++)Ft=ee[$],se?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,kt,Jt,Ft):e.texImage2D(n.TEXTURE_2D,$,qt,kt,Jt,Ft);w.generateMipmaps=!1}else if(se){if(ve){let $=oe(bt);e.texStorage2D(n.TEXTURE_2D,It,qt,$.width,$.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt,Jt,bt)}else e.texImage2D(n.TEXTURE_2D,0,qt,kt,Jt,bt);y(w,_e)&&T(st),wt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Xt(C,w,Q){if(w.image.length!==6)return;let st=mt(C,w),J=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Q);let nt=i.get(J);if(J.version!==nt.__version||st===!0){e.activeTexture(n.TEXTURE0+Q);let wt=ye.getPrimaries(ye.workingColorSpace),Zt=w.colorSpace===Ei?null:ye.getPrimaries(w.colorSpace),gt=w.colorSpace===Ei||wt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,Kt=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let $=0;$<6;$++)!Pt&&!Kt?bt[$]=g(w.image[$],!1,!0,s.maxCubemapSize):bt[$]=Kt?w.image[$].image:w.image[$],bt[$]=Wt(w,bt[$]);let _e=bt[0],kt=m(_e)||a,Jt=r.convert(w.format,w.colorSpace),qt=r.convert(w.type),Ft=D(w.internalFormat,Jt,qt,w.colorSpace),ee=a&&w.isVideoTexture!==!0,se=nt.__version===void 0||st===!0,ve=J.dataReady,k=I(w,_e,kt);j(n.TEXTURE_CUBE_MAP,w,kt);let It;if(Pt){ee&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,k,Ft,_e.width,_e.height);for(let $=0;$<6;$++){It=bt[$].mipmaps;for(let Tt=0;Tt<It.length;Tt++){let Nt=It[Tt];w.format!==Wn?Jt!==null?ee?ve&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,0,0,Nt.width,Nt.height,Jt,Nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,Ft,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,0,0,Nt.width,Nt.height,Jt,qt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,Ft,Nt.width,Nt.height,0,Jt,qt,Nt.data)}}}else{if(It=w.mipmaps,ee&&se){It.length>0&&k++;let $=oe(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,k,Ft,$.width,$.height)}for(let $=0;$<6;$++)if(Kt){ee?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,bt[$].width,bt[$].height,Jt,qt,bt[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ft,bt[$].width,bt[$].height,0,Jt,qt,bt[$].data);for(let Tt=0;Tt<It.length;Tt++){let ue=It[Tt].image[$].image;ee?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,0,0,ue.width,ue.height,Jt,qt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,Ft,ue.width,ue.height,0,Jt,qt,ue.data)}}else{ee?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Jt,qt,bt[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ft,Jt,qt,bt[$]);for(let Tt=0;Tt<It.length;Tt++){let Nt=It[Tt];ee?ve&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,0,0,Jt,qt,Nt.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,Ft,Jt,qt,Nt.image[$])}}}y(w,kt)&&T(n.TEXTURE_CUBE_MAP),nt.__version=J.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ot(C,w,Q,st,J,nt){let wt=r.convert(Q.format,Q.colorSpace),Zt=r.convert(Q.type),gt=D(Q.internalFormat,wt,Zt,Q.colorSpace);if(!i.get(w).__hasExternalTextures){let Kt=Math.max(1,w.width>>nt),bt=Math.max(1,w.height>>nt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,nt,gt,Kt,bt,w.depth,0,wt,Zt,null):e.texImage2D(J,nt,gt,Kt,bt,0,wt,Zt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Bt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,J,i.get(Q).__webglTexture,0,ft(w)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,J,i.get(Q).__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(C,w,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let st=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Q||Bt(w)){let J=w.depthTexture;J&&J.isDepthTexture&&(J.type===Kn?st=n.DEPTH_COMPONENT32F:J.type===Ai&&(st=n.DEPTH_COMPONENT24));let nt=ft(w);Bt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,st,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,st,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,st,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let st=ft(w);Q&&Bt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,n.DEPTH24_STENCIL8,w.width,w.height):Bt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let st=w.textures;for(let J=0;J<st.length;J++){let nt=st[J],wt=r.convert(nt.format,nt.colorSpace),Zt=r.convert(nt.type),gt=D(nt.internalFormat,wt,Zt,nt.colorSpace),Pt=ft(w);Q&&Bt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,gt,w.width,w.height):Bt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,gt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,gt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ct(w.depthTexture,0);let st=i.get(w.depthTexture).__webglTexture,J=ft(w);if(w.depthTexture.format===Ki)Bt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(w.depthTexture.format===Zs)Bt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Lt(C){let w=i.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Ht(w.__webglFramebuffer,C)}else if(Q){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]=n.createRenderbuffer(),Et(w.__webglDepthbuffer[st],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),Et(w.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function U(C,w,Q){let st=i.get(C);w!==void 0&&Ot(st.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Lt(C)}function pt(C){let w=C.texture,Q=i.get(C),st=i.get(w);C.addEventListener("dispose",Y);let J=C.textures,nt=C.isWebGLCubeRenderTarget===!0,wt=J.length>1,Zt=m(C)||a;if(wt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=w.version,o.memory.textures++),nt){Q.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(a&&w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[gt]=[];for(let Pt=0;Pt<w.mipmaps.length;Pt++)Q.__webglFramebuffer[gt][Pt]=n.createFramebuffer()}else Q.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let gt=0;gt<w.mipmaps.length;gt++)Q.__webglFramebuffer[gt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(wt)if(s.drawBuffers)for(let gt=0,Pt=J.length;gt<Pt;gt++){let Kt=i.get(J[gt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Bt(C)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let gt=0;gt<J.length;gt++){let Pt=J[gt];Q.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[gt]);let Kt=r.convert(Pt.format,Pt.colorSpace),bt=r.convert(Pt.type),_e=D(Pt.internalFormat,Kt,bt,Pt.colorSpace,C.isXRRenderTarget===!0),kt=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,_e,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),j(n.TEXTURE_CUBE_MAP,w,Zt);for(let gt=0;gt<6;gt++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)Ot(Q.__webglFramebuffer[gt][Pt],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt);else Ot(Q.__webglFramebuffer[gt],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);y(w,Zt)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let gt=0,Pt=J.length;gt<Pt;gt++){let Kt=J[gt],bt=i.get(Kt);e.bindTexture(n.TEXTURE_2D,bt.__webglTexture),j(n.TEXTURE_2D,Kt,Zt),Ot(Q.__webglFramebuffer,C,Kt,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),y(Kt,Zt)&&T(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?gt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,st.__webglTexture),j(gt,w,Zt),a&&w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)Ot(Q.__webglFramebuffer[Pt],C,w,n.COLOR_ATTACHMENT0,gt,Pt);else Ot(Q.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,gt,0);y(w,Zt)&&T(gt),e.unbindTexture()}C.depthBuffer&&Lt(C)}function it(C){let w=m(C)||a,Q=C.textures;for(let st=0,J=Q.length;st<J;st++){let nt=Q[st];if(y(nt,w)){let wt=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Zt=i.get(nt).__webglTexture;e.bindTexture(wt,Zt),T(wt),e.unbindTexture()}}}function St(C){if(a&&C.samples>0&&Bt(C)===!1){let w=C.textures,Q=C.width,st=C.height,J=n.COLOR_BUFFER_BIT,nt=[],wt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Zt=i.get(C),gt=w.length>1;if(gt)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){nt.push(n.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&nt.push(wt);let Kt=Zt.__ignoreDepthValues!==void 0?Zt.__ignoreDepthValues:!1;if(Kt===!1&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),gt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Pt]),Kt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[wt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[wt])),gt){let bt=i.get(w[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,Q,st,0,0,Q,st,J,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Pt]);let Kt=i.get(w[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}}function ft(C){return Math.min(s.maxSamples,C.samples)}function Bt(C){let w=i.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Dt(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Wt(C,w){let Q=C.colorSpace,st=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===kl||Q!==Ui&&Q!==Ei&&(ye.getTransfer(Q)===Se?a===!1?t.has("EXT_sRGB")===!0&&st===Wn?(C.format=kl,C.minFilter=vn,C.generateMipmaps=!1):w=qo.sRGBToLinear(w):(st!==Wn||J!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=rt,this.resetTextureUnits=z,this.setTexture2D=ct,this.setTexture2DArray=at,this.setTexture3D=ot,this.setTextureCube=Mt,this.rebindTextures=U,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Bt}function nx(n,t,e){let i=e.isWebGL2;function s(r,o=Ei){let a,l=ye.getTransfer(o);if(r===Ci)return n.UNSIGNED_BYTE;if(r===ju)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Qu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Zd)return n.BYTE;if(r===$d)return n.SHORT;if(r===Pc)return n.UNSIGNED_SHORT;if(r===Ku)return n.INT;if(r===Ai)return n.UNSIGNED_INT;if(r===Kn)return n.FLOAT;if(r===Rr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Jd)return n.ALPHA;if(r===Wn)return n.RGBA;if(r===Kd)return n.LUMINANCE;if(r===jd)return n.LUMINANCE_ALPHA;if(r===Ki)return n.DEPTH_COMPONENT;if(r===Zs)return n.DEPTH_STENCIL;if(r===kl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===tf)return n.RED;if(r===ef)return n.RED_INTEGER;if(r===Qd)return n.RG;if(r===nf)return n.RG_INTEGER;if(r===sf)return n.RGBA_INTEGER;if(r===Ja||r===Ka||r===ja||r===Qa)if(l===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ja)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ja)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ja)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bh||r===Mh||r===Sh||r===wh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===bh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Th||r===Eh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Th)return l===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Eh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ah||r===Rh||r===Ch||r===Ph||r===Ih||r===Lh||r===Uh||r===Dh||r===Nh||r===Oh||r===Fh||r===zh||r===Bh||r===kh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ah)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ch)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ph)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ih)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Uh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Dh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Oh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kh)return l===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===tl||r===Gh||r===Vh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===tl)return l===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tp||r===Hh||r===Wh||r===Xh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===tl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Hh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ji?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ec=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},an=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`,nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new ti({extensions:{fragDepth:!0},vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new be(new wn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},ic=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,v=new nc,g=e.getContextAttributes(),m=null,E=null,y=[],T=[],D=new _t,I=null,L=new rn;L.layers.enable(1),L.viewport=new Ee;let G=new rn;G.layers.enable(2),G.viewport=new Ee;let Y=[L,G],M=new ec;M.layers.enable(1),M.layers.enable(2);let P=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=y[j];return mt===void 0&&(mt=new Sr,y[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=y[j];return mt===void 0&&(mt=new Sr,y[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=y[j];return mt===void 0&&(mt=new Sr,y[j]=mt),mt.getHandSpace()};function ht(j){let mt=T.indexOf(j.inputSource);if(mt===-1)return;let yt=y[mt];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",rt);for(let j=0;j<y.length;j++){let mt=T[j];mt!==null&&(T[j]=null,y[j].disconnect(mt))}P=null,lt=null,v.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,E=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",z),s.addEventListener("inputsourceschange",rt),g.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let mt={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new di(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let mt=null,yt=null,Xt=null;g.depth&&(Xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?Zs:Ki,yt=g.stencil?Ji:Ai);let Ot={colorFormat:e.RGBA8,depthFormat:Xt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new di(f.textureWidth,f.textureHeight,{format:Wn,type:Ci,depthTexture:new na(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Et=t.properties.get(E);Et.__ignoreDepthValues=f.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function rt(j){for(let mt=0;mt<j.removed.length;mt++){let yt=j.removed[mt],Xt=T.indexOf(yt);Xt>=0&&(T[Xt]=null,y[Xt].disconnect(yt))}for(let mt=0;mt<j.added.length;mt++){let yt=j.added[mt],Xt=T.indexOf(yt);if(Xt===-1){for(let Et=0;Et<y.length;Et++)if(Et>=T.length){T.push(yt),Xt=Et;break}else if(T[Et]===null){T[Et]=yt,Xt=Et;break}if(Xt===-1)break}let Ot=y[Xt];Ot&&Ot.connect(yt)}}let K=new O,ct=new O;function at(j,mt,yt){K.setFromMatrixPosition(mt.matrixWorld),ct.setFromMatrixPosition(yt.matrixWorld);let Xt=K.distanceTo(ct),Ot=mt.projectionMatrix.elements,Et=yt.projectionMatrix.elements,Ht=Ot[14]/(Ot[10]-1),Lt=Ot[14]/(Ot[10]+1),U=(Ot[9]+1)/Ot[5],pt=(Ot[9]-1)/Ot[5],it=(Ot[8]-1)/Ot[0],St=(Et[8]+1)/Et[0],ft=Ht*it,Bt=Ht*St,Dt=Xt/(-it+St),Wt=Dt*-it;mt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(Dt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let oe=Ht+Dt,C=Lt+Dt,w=ft-Wt,Q=Bt+(Xt-Wt),st=U*Lt/C*oe,J=pt*Lt/C*oe;j.projectionMatrix.makePerspective(w,Q,st,J,oe,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function ot(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;v.texture!==null&&(j.near=v.depthNear,j.far=v.depthFar),M.near=G.near=L.near=j.near,M.far=G.far=L.far=j.far,(P!==M.near||lt!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,lt=M.far,L.near=P,L.far=lt,G.near=P,G.far=lt,L.updateProjectionMatrix(),G.updateProjectionMatrix(),j.updateProjectionMatrix());let mt=j.parent,yt=M.cameras;ot(M,mt);for(let Xt=0;Xt<yt.length;Xt++)ot(yt[Xt],mt);yt.length===2?at(M,L,G):M.projectionMatrix.copy(L.projectionMatrix),Mt(j,M,mt)};function Mt(j,mt,yt){yt===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Gl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null};let xt=null;function zt(j,mt){if(h=mt.getViewerPose(c||o),x=mt,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Xt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,Xt=!0);for(let Et=0;Et<yt.length;Et++){let Ht=yt[Et],Lt=null;if(p!==null)Lt=p.getViewport(Ht);else{let pt=u.getViewSubImage(f,Ht);Lt=pt.viewport,Et===0&&(t.setRenderTargetTextures(E,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(E))}let U=Y[Et];U===void 0&&(U=new rn,U.layers.enable(Et),U.viewport=new Ee,Y[Et]=U),U.matrix.fromArray(Ht.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Ht.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Et===0&&(M.matrix.copy(U.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Xt===!0&&M.cameras.push(U)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Et=u.getDepthInformation(yt[0]);Et&&Et.isValid&&Et.texture&&v.init(t,Et,s.renderState)}}for(let yt=0;yt<y.length;yt++){let Xt=T[yt],Ot=y[yt];Xt!==null&&Ot!==void 0&&Ot.update(Xt,mt,c||o)}v.render(t,M),xt&&xt(j,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),x=null}let ie=new uf;ie.setAnimationLoop(zt),this.setAnimationLoop=function(j){xt=j},this.dispose=function(){}}},Wi=new Mn,ox=new pe;function ax(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,hf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,y,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,E,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m),y=E.envMap,T=E.envMapRotation;if(y&&(g.envMap.value=y,Wi.copy(T),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(Wi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let D=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*D,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lx(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,y){let T=y.program;i.uniformBlockBinding(E,T)}function c(E,y){let T=s[E.id];T===void 0&&(x(E),T=h(E),s[E.id]=T,E.addEventListener("dispose",g));let D=y.program;i.updateUBOMapping(E,D);let I=t.render.frame;r[E.id]!==I&&(f(E),r[E.id]=I)}function h(E){let y=u();E.__bindingPointIndex=y;let T=n.createBuffer(),D=E.__size,I=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,D,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,T),T}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let y=s[E.id],T=E.uniforms,D=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let I=0,L=T.length;I<L;I++){let G=Array.isArray(T[I])?T[I]:[T[I]];for(let Y=0,M=G.length;Y<M;Y++){let P=G[Y];if(p(P,I,Y,D)===!0){let lt=P.__offset,ht=Array.isArray(P.value)?P.value:[P.value],z=0;for(let rt=0;rt<ht.length;rt++){let K=ht[rt],ct=v(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,lt+z,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,z),z+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,lt,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,y,T,D){let I=E.value,L=y+"_"+T;if(D[L]===void 0)return typeof I=="number"||typeof I=="boolean"?D[L]=I:D[L]=I.clone(),!0;{let G=D[L];if(typeof I=="number"||typeof I=="boolean"){if(G!==I)return D[L]=I,!0}else if(G.equals(I)===!1)return G.copy(I),!0}return!1}function x(E){let y=E.uniforms,T=0,D=16;for(let L=0,G=y.length;L<G;L++){let Y=Array.isArray(y[L])?y[L]:[y[L]];for(let M=0,P=Y.length;M<P;M++){let lt=Y[M],ht=Array.isArray(lt.value)?lt.value:[lt.value];for(let z=0,rt=ht.length;z<rt;z++){let K=ht[z],ct=v(K),at=T%D;at!==0&&D-at<ct.boundary&&(T+=D-at),lt.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=T,T+=ct.storage}}}let I=T%D;return I>0&&(T+=D-I),E.__size=T,E.__cache={},this}function v(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function g(E){let y=E.target;y.removeEventListener("dispose",g);let T=o.indexOf(y.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ir=class{constructor(t={}){let{canvas:e=fp(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),x=new Int32Array(4),v=null,g=null,m=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this._useLegacyLights=!1,this.toneMapping=Qn,this.toneMappingExposure=1;let y=this,T=!1,D=0,I=0,L=null,G=-1,Y=null,M=new Ee,P=new Ee,lt=null,ht=new he(0),z=0,rt=e.width,K=e.height,ct=1,at=null,ot=null,Mt=new Ee(0,0,rt,K),xt=new Ee(0,0,rt,K),zt=!1,ie=new Pr,j=!1,mt=!1,yt=null,Xt=new pe,Ot=new _t,Et=new O,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Lt(){return L===null?ct:1}let U=i;function pt(b,N){for(let H=0;H<b.length;H++){let X=b[H],q=e.getContext(X,N);if(q!==null)return q}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",It,!1),U===null){let N=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&N.shift(),U=pt(N,b),U===null)throw pt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let it,St,ft,Bt,Dt,Wt,oe,C,w,Q,st,J,nt,wt,Zt,gt,Pt,Kt,bt,_e,kt,Jt,qt,Ft;function ee(){it=new wg(U),St=new xg(U,it,t),it.init(St),Jt=new nx(U,it,St),ft=new tx(U,it,St),Bt=new Ag(U),Dt=new V_,Wt=new ex(U,it,ft,Dt,St,Jt,Bt),oe=new vg(y),C=new Sg(y),w=new Up(U,St),qt=new gg(U,it,w,St),Q=new Tg(U,w,Bt,qt),st=new Ig(U,Q,w,Bt),bt=new Pg(U,St,Wt),gt=new yg(Dt),J=new G_(y,oe,C,it,St,qt,gt),nt=new ax(y,Dt),wt=new W_,Zt=new J_(it,St),Kt=new mg(y,oe,C,ft,st,f,l),Pt=new Q_(y,st,St),Ft=new lx(U,Bt,St,ft),_e=new _g(U,it,Bt,St),kt=new Eg(U,it,Bt,St),Bt.programs=J.programs,y.capabilities=St,y.extensions=it,y.properties=Dt,y.renderLists=wt,y.shadowMap=Pt,y.state=ft,y.info=Bt}ee();let se=new ic(y,U);this.xr=se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=it.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=it.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(b){b!==void 0&&(ct=b,this.setSize(rt,K,!1))},this.getSize=function(b){return b.set(rt,K)},this.setSize=function(b,N,H=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}rt=b,K=N,e.width=Math.floor(b*ct),e.height=Math.floor(N*ct),H===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(rt*ct,K*ct).floor()},this.setDrawingBufferSize=function(b,N,H){rt=b,K=N,ct=H,e.width=Math.floor(b*H),e.height=Math.floor(N*H),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(M)},this.getViewport=function(b){return b.copy(Mt)},this.setViewport=function(b,N,H,X){b.isVector4?Mt.set(b.x,b.y,b.z,b.w):Mt.set(b,N,H,X),ft.viewport(M.copy(Mt).multiplyScalar(ct).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,N,H,X){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,N,H,X),ft.scissor(P.copy(xt).multiplyScalar(ct).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(b){ft.setScissorTest(zt=b)},this.setOpaqueSort=function(b){at=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(b=!0,N=!0,H=!0){let X=0;if(b){let q=!1;if(L!==null){let At=L.texture.format;q=At===sf||At===nf||At===ef}if(q){let At=L.texture.type,Gt=At===Ci||At===Ai||At===Pc||At===Ji||At===ju||At===Qu,Yt=Kt.getClearColor(),jt=Kt.getClearAlpha(),ne=Yt.r,Qt=Yt.g,te=Yt.b;Gt?(p[0]=ne,p[1]=Qt,p[2]=te,p[3]=jt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=ne,x[1]=Qt,x[2]=te,x[3]=jt,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}N&&(X|=U.DEPTH_BUFFER_BIT),H&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",It,!1),wt.dispose(),Zt.dispose(),Dt.dispose(),oe.dispose(),C.dispose(),st.dispose(),qt.dispose(),Ft.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",d),se.removeEventListener("sessionend",_),yt&&(yt.dispose(),yt=null),S.stop()};function ve(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=Bt.autoReset,N=Pt.enabled,H=Pt.autoUpdate,X=Pt.needsUpdate,q=Pt.type;ee(),Bt.autoReset=b,Pt.enabled=N,Pt.autoUpdate=H,Pt.needsUpdate=X,Pt.type=q}function It(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){let N=b.target;N.removeEventListener("dispose",$),Tt(N)}function Tt(b){Nt(b),Dt.remove(b)}function Nt(b){let N=Dt.get(b).programs;N!==void 0&&(N.forEach(function(H){J.releaseProgram(H)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,H,X,q,At){N===null&&(N=Ht);let Gt=q.isMesh&&q.matrixWorld.determinant()<0,Yt=tt(b,N,H,X,q);ft.setMaterial(X,Gt);let jt=H.index,ne=1;if(X.wireframe===!0){if(jt=Q.getWireframeAttribute(H),jt===void 0)return;ne=2}let Qt=H.drawRange,te=H.attributes.position,de=Qt.start*ne,dn=(Qt.start+Qt.count)*ne;At!==null&&(de=Math.max(de,At.start*ne),dn=Math.min(dn,(At.start+At.count)*ne)),jt!==null?(de=Math.max(de,0),dn=Math.min(dn,jt.count)):te!=null&&(de=Math.max(de,0),dn=Math.min(dn,te.count));let Xe=dn-de;if(Xe<0||Xe===1/0)return;qt.setup(q,X,Yt,H,jt);let ii,Re=_e;if(jt!==null&&(ii=w.get(jt),Re=kt,Re.setIndex(ii)),q.isMesh)X.wireframe===!0?(ft.setLineWidth(X.wireframeLinewidth*Lt()),Re.setMode(U.LINES)):Re.setMode(U.TRIANGLES);else if(q.isLine){let ae=X.linewidth;ae===void 0&&(ae=1),ft.setLineWidth(ae*Lt()),q.isLineSegments?Re.setMode(U.LINES):q.isLineLoop?Re.setMode(U.LINE_LOOP):Re.setMode(U.LINE_STRIP)}else q.isPoints?Re.setMode(U.POINTS):q.isSprite&&Re.setMode(U.TRIANGLES);if(q.isBatchedMesh)Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Re.renderInstances(de,Xe,q.count);else if(H.isInstancedBufferGeometry){let ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xa=Math.min(H.instanceCount,ae);Re.renderInstances(de,Xe,Xa)}else Re.render(de,Xe)};function ue(b,N,H){b.transparent===!0&&b.side===on&&b.forceSinglePass===!1?(b.side=ln,b.needsUpdate=!0,W(b,N,H),b.side=Pi,b.needsUpdate=!0,W(b,N,H),b.side=on):W(b,N,H)}this.compile=function(b,N,H=null){H===null&&(H=b),g=Zt.get(H),g.init(),E.push(g),H.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),b!==H&&b.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights(y._useLegacyLights);let X=new Set;return b.traverse(function(q){let At=q.material;if(At)if(Array.isArray(At))for(let Gt=0;Gt<At.length;Gt++){let Yt=At[Gt];ue(Yt,H,q),X.add(Yt)}else ue(At,H,q),X.add(At)}),E.pop(),g=null,X},this.compileAsync=function(b,N,H=null){let X=this.compile(b,N,H);return new Promise(q=>{function At(){if(X.forEach(function(Gt){Dt.get(Gt).currentProgram.isReady()&&X.delete(Gt)}),X.size===0){q(b);return}setTimeout(At,10)}it.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let me=null;function Me(b){me&&me(b)}function d(){S.stop()}function _(){S.start()}let S=new uf;S.setAnimationLoop(Me),typeof self<"u"&&S.setContext(self),this.setAnimationLoop=function(b){me=b,se.setAnimationLoop(b),b===null?S.stop():S.start()},se.addEventListener("sessionstart",d),se.addEventListener("sessionend",_),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,N,L),g=Zt.get(b,E.length),g.init(),E.push(g),Xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ie.setFromProjectionMatrix(Xt),mt=this.localClippingEnabled,j=gt.init(this.clippingPlanes,mt),v=wt.get(b,m.length),v.init(),m.push(v),A(b,N,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(at,ot),this.info.render.frame++,j===!0&&gt.beginShadows();let H=g.state.shadowsArray;if(Pt.render(H,b,N),j===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1)&&Kt.render(v,b),g.setupLights(y._useLegacyLights),N.isArrayCamera){let X=N.cameras;for(let q=0,At=X.length;q<At;q++){let Gt=X[q];R(v,b,Gt,Gt.viewport)}}else R(v,b,N);L!==null&&(Wt.updateMultisampleRenderTarget(L),Wt.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(y,b,N),qt.resetDefaultState(),G=-1,Y=null,E.pop(),E.length>0?g=E[E.length-1]:g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function A(b,N,H,X){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ie.intersectsSprite(b)){X&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Xt);let Gt=st.update(b),Yt=b.material;Yt.visible&&v.push(b,Gt,Yt,H,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ie.intersectsObject(b))){let Gt=st.update(b),Yt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Et.copy(Gt.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4(Xt)),Array.isArray(Yt)){let jt=Gt.groups;for(let ne=0,Qt=jt.length;ne<Qt;ne++){let te=jt[ne],de=Yt[te.materialIndex];de&&de.visible&&v.push(b,Gt,de,H,Et.z,te)}}else Yt.visible&&v.push(b,Gt,Yt,H,Et.z,null)}}let At=b.children;for(let Gt=0,Yt=At.length;Gt<Yt;Gt++)A(At[Gt],N,H,X)}function R(b,N,H,X){let q=b.opaque,At=b.transmissive,Gt=b.transparent;g.setupLightsView(H),j===!0&&gt.setGlobalState(y.clippingPlanes,H),At.length>0&&F(q,At,N,H),X&&ft.viewport(M.copy(X)),q.length>0&&B(q,N,H),At.length>0&&B(At,N,H),Gt.length>0&&B(Gt,N,H),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function F(b,N,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let At=St.isWebGL2;yt===null&&(yt=new di(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")?Rr:Ci,minFilter:Zi,samples:At?4:0})),y.getDrawingBufferSize(Ot),At?yt.setSize(Ot.x,Ot.y):yt.setSize(Vl(Ot.x),Vl(Ot.y));let Gt=y.getRenderTarget();y.setRenderTarget(yt),y.getClearColor(ht),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear();let Yt=y.toneMapping;y.toneMapping=Qn,B(b,H,X),Wt.updateMultisampleRenderTarget(yt),Wt.updateRenderTargetMipmap(yt);let jt=!1;for(let ne=0,Qt=N.length;ne<Qt;ne++){let te=N[ne],de=te.object,dn=te.geometry,Xe=te.material,ii=te.group;if(Xe.side===on&&de.layers.test(X.layers)){let Re=Xe.side;Xe.side=ln,Xe.needsUpdate=!0,V(de,H,X,dn,Xe,ii),Xe.side=Re,Xe.needsUpdate=!0,jt=!0}}jt===!0&&(Wt.updateMultisampleRenderTarget(yt),Wt.updateRenderTargetMipmap(yt)),y.setRenderTarget(Gt),y.setClearColor(ht,z),y.toneMapping=Yt}function B(b,N,H){let X=N.isScene===!0?N.overrideMaterial:null;for(let q=0,At=b.length;q<At;q++){let Gt=b[q],Yt=Gt.object,jt=Gt.geometry,ne=X===null?Gt.material:X,Qt=Gt.group;Yt.layers.test(H.layers)&&V(Yt,N,H,jt,ne,Qt)}}function V(b,N,H,X,q,At){b.onBeforeRender(y,N,H,X,q,At),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(y,N,H,X,b,At),q.transparent===!0&&q.side===on&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,y.renderBufferDirect(H,N,X,q,b,At),q.side=Pi,q.needsUpdate=!0,y.renderBufferDirect(H,N,X,q,b,At),q.side=on):y.renderBufferDirect(H,N,X,q,b,At),b.onAfterRender(y,N,H,X,q,At)}function W(b,N,H){N.isScene!==!0&&(N=Ht);let X=Dt.get(b),q=g.state.lights,At=g.state.shadowsArray,Gt=q.state.version,Yt=J.getParameters(b,q.state,At,N,H),jt=J.getProgramCacheKey(Yt),ne=X.programs;X.environment=b.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(b.isMeshStandardMaterial?C:oe).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,ne===void 0&&(b.addEventListener("dispose",$),ne=new Map,X.programs=ne);let Qt=ne.get(jt);if(Qt!==void 0){if(X.currentProgram===Qt&&X.lightsStateVersion===Gt)return ut(b,Yt),Qt}else Yt.uniforms=J.getUniforms(b),b.onBuild(H,Yt,y),b.onBeforeCompile(Yt,y),Qt=J.acquireProgram(Yt,jt),ne.set(jt,Qt),X.uniforms=Yt.uniforms;let te=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(te.clippingPlanes=gt.uniform),ut(b,Yt),X.needsLights=Ut(b),X.lightsStateVersion=Gt,X.needsLights&&(te.ambientLightColor.value=q.state.ambient,te.lightProbe.value=q.state.probe,te.directionalLights.value=q.state.directional,te.directionalLightShadows.value=q.state.directionalShadow,te.spotLights.value=q.state.spot,te.spotLightShadows.value=q.state.spotShadow,te.rectAreaLights.value=q.state.rectArea,te.ltc_1.value=q.state.rectAreaLTC1,te.ltc_2.value=q.state.rectAreaLTC2,te.pointLights.value=q.state.point,te.pointLightShadows.value=q.state.pointShadow,te.hemisphereLights.value=q.state.hemi,te.directionalShadowMap.value=q.state.directionalShadowMap,te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,te.spotShadowMap.value=q.state.spotShadowMap,te.spotLightMatrix.value=q.state.spotLightMatrix,te.spotLightMap.value=q.state.spotLightMap,te.pointShadowMap.value=q.state.pointShadowMap,te.pointShadowMatrix.value=q.state.pointShadowMatrix),X.currentProgram=Qt,X.uniformsList=null,Qt}function Z(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Xs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function ut(b,N){let H=Dt.get(b);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function tt(b,N,H,X,q){N.isScene!==!0&&(N=Ht),Wt.resetTextureUnits();let At=N.fog,Gt=X.isMeshStandardMaterial?N.environment:null,Yt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ui,jt=(X.isMeshStandardMaterial?C:oe).get(X.envMap||Gt),ne=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Qt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),te=!!H.morphAttributes.position,de=!!H.morphAttributes.normal,dn=!!H.morphAttributes.color,Xe=Qn;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Xe=y.toneMapping);let ii=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Re=ii!==void 0?ii.length:0,ae=Dt.get(X),Xa=g.state.lights;if(j===!0&&(mt===!0||b!==Y)){let An=b===Y&&X.id===G;gt.setState(X,b,An)}let we=!1;X.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Xa.state.version||ae.outputColorSpace!==Yt||q.isBatchedMesh&&ae.batching===!1||!q.isBatchedMesh&&ae.batching===!0||q.isInstancedMesh&&ae.instancing===!1||!q.isInstancedMesh&&ae.instancing===!0||q.isSkinnedMesh&&ae.skinning===!1||!q.isSkinnedMesh&&ae.skinning===!0||q.isInstancedMesh&&ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ae.instancingMorph===!1&&q.morphTexture!==null||ae.envMap!==jt||X.fog===!0&&ae.fog!==At||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==gt.numPlanes||ae.numIntersection!==gt.numIntersection)||ae.vertexAlphas!==ne||ae.vertexTangents!==Qt||ae.morphTargets!==te||ae.morphNormals!==de||ae.morphColors!==dn||ae.toneMapping!==Xe||St.isWebGL2===!0&&ae.morphTargetsCount!==Re)&&(we=!0):(we=!0,ae.__version=X.version);let Fi=ae.currentProgram;we===!0&&(Fi=W(X,N,q));let fh=!1,ur=!1,qa=!1,en=Fi.getUniforms(),zi=ae.uniforms;if(ft.useProgram(Fi.program)&&(fh=!0,ur=!0,qa=!0),X.id!==G&&(G=X.id,ur=!0),fh||Y!==b){en.setValue(U,"projectionMatrix",b.projectionMatrix),en.setValue(U,"viewMatrix",b.matrixWorldInverse);let An=en.map.cameraPosition;An!==void 0&&An.setValue(U,Et.setFromMatrixPosition(b.matrixWorld)),St.logarithmicDepthBuffer&&en.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&en.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),Y!==b&&(Y=b,ur=!0,qa=!0)}if(q.isSkinnedMesh){en.setOptional(U,q,"bindMatrix"),en.setOptional(U,q,"bindMatrixInverse");let An=q.skeleton;An&&(St.floatVertexTextures?(An.boneTexture===null&&An.computeBoneTexture(),en.setValue(U,"boneTexture",An.boneTexture,Wt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(en.setOptional(U,q,"batchingTexture"),en.setValue(U,"batchingTexture",q._matricesTexture,Wt));let Ya=H.morphAttributes;if((Ya.position!==void 0||Ya.normal!==void 0||Ya.color!==void 0&&St.isWebGL2===!0)&&bt.update(q,H,Fi),(ur||ae.receiveShadow!==q.receiveShadow)&&(ae.receiveShadow=q.receiveShadow,en.setValue(U,"receiveShadow",q.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(zi.envMap.value=jt,zi.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),ur&&(en.setValue(U,"toneMappingExposure",y.toneMappingExposure),ae.needsLights&&vt(zi,qa),At&&X.fog===!0&&nt.refreshFogUniforms(zi,At),nt.refreshMaterialUniforms(zi,X,ct,K,yt),Xs.upload(U,Z(ae),zi,Wt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xs.upload(U,Z(ae),zi,Wt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&en.setValue(U,"center",q.center),en.setValue(U,"modelViewMatrix",q.modelViewMatrix),en.setValue(U,"normalMatrix",q.normalMatrix),en.setValue(U,"modelMatrix",q.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let An=X.uniformsGroups;for(let Za=0,fd=An.length;Za<fd;Za++)if(St.isWebGL2){let dh=An[Za];Ft.update(dh,Fi),Ft.bind(dh,Fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fi}function vt(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ut(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,N,H){Dt.get(b.texture).__webglTexture=N,Dt.get(b.depthTexture).__webglTexture=H;let X=Dt.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=H===void 0,X.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let H=Dt.get(b);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,H=0){L=b,D=N,I=H;let X=!0,q=null,At=!1,Gt=!1;if(b){let jt=Dt.get(b);jt.__useDefaultFramebuffer!==void 0?(ft.bindFramebuffer(U.FRAMEBUFFER,null),X=!1):jt.__webglFramebuffer===void 0?Wt.setupRenderTarget(b):jt.__hasExternalTextures&&Wt.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);let ne=b.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Gt=!0);let Qt=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Qt[N])?q=Qt[N][H]:q=Qt[N],At=!0):St.isWebGL2&&b.samples>0&&Wt.useMultisampledRTT(b)===!1?q=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Qt)?q=Qt[H]:q=Qt,M.copy(b.viewport),P.copy(b.scissor),lt=b.scissorTest}else M.copy(Mt).multiplyScalar(ct).floor(),P.copy(xt).multiplyScalar(ct).floor(),lt=zt;if(ft.bindFramebuffer(U.FRAMEBUFFER,q)&&St.drawBuffers&&X&&ft.drawBuffers(b,q),ft.viewport(M),ft.scissor(P),ft.setScissorTest(lt),At){let jt=Dt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,jt.__webglTexture,H)}else if(Gt){let jt=Dt.get(b.texture),ne=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,H||0,ne)}G=-1},this.readRenderTargetPixels=function(b,N,H,X,q,At,Gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Gt!==void 0&&(Yt=Yt[Gt]),Yt){ft.bindFramebuffer(U.FRAMEBUFFER,Yt);try{let jt=b.texture,ne=jt.format,Qt=jt.type;if(ne!==Wn&&Jt.convert(ne)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let te=Qt===Rr&&(it.has("EXT_color_buffer_half_float")||St.isWebGL2&&it.has("EXT_color_buffer_float"));if(Qt!==Ci&&Jt.convert(Qt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Qt===Kn&&(St.isWebGL2||it.has("OES_texture_float")||it.has("WEBGL_color_buffer_float")))&&!te){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-X&&H>=0&&H<=b.height-q&&U.readPixels(N,H,X,q,Jt.convert(ne),Jt.convert(Qt),At)}finally{let jt=L!==null?Dt.get(L).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,jt)}}},this.copyFramebufferToTexture=function(b,N,H=0){let X=Math.pow(2,-H),q=Math.floor(N.image.width*X),At=Math.floor(N.image.height*X);Wt.setTexture2D(N,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,b.x,b.y,q,At),ft.unbindTexture()},this.copyTextureToTexture=function(b,N,H,X=0){let q=N.image.width,At=N.image.height,Gt=Jt.convert(H.format),Yt=Jt.convert(H.type);Wt.setTexture2D(H,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment),N.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,X,b.x,b.y,q,At,Gt,Yt,N.image.data):N.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,X,b.x,b.y,N.mipmaps[0].width,N.mipmaps[0].height,Gt,N.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,X,b.x,b.y,Gt,Yt,N.image),X===0&&H.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(b,N,H,X,q=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let At=Math.round(b.max.x-b.min.x),Gt=Math.round(b.max.y-b.min.y),Yt=b.max.z-b.min.z+1,jt=Jt.convert(X.format),ne=Jt.convert(X.type),Qt;if(X.isData3DTexture)Wt.setTexture3D(X,0),Qt=U.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)Wt.setTexture2DArray(X,0),Qt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let te=U.getParameter(U.UNPACK_ROW_LENGTH),de=U.getParameter(U.UNPACK_IMAGE_HEIGHT),dn=U.getParameter(U.UNPACK_SKIP_PIXELS),Xe=U.getParameter(U.UNPACK_SKIP_ROWS),ii=U.getParameter(U.UNPACK_SKIP_IMAGES),Re=H.isCompressedTexture?H.mipmaps[q]:H.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,b.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,b.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,b.min.z),H.isDataTexture||H.isData3DTexture?U.texSubImage3D(Qt,q,N.x,N.y,N.z,At,Gt,Yt,jt,ne,Re.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Qt,q,N.x,N.y,N.z,At,Gt,Yt,jt,Re.data):U.texSubImage3D(Qt,q,N.x,N.y,N.z,At,Gt,Yt,jt,ne,Re),U.pixelStorei(U.UNPACK_ROW_LENGTH,te),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ii),q===0&&X.generateMipmaps&&U.generateMipmap(Qt),ft.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?Wt.setTextureCube(b,0):b.isData3DTexture?Wt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Wt.setTexture2DArray(b,0):Wt.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){D=0,I=0,L=null,ft.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Lc?"display-p3":"srgb",e.unpackColorSpace=ye.workingColorSpace===ba?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},sc=class extends Ir{};sc.prototype.isWebGL1Renderer=!0;var ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sa=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return lf("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new O,Lr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ur=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,_r=new O,Os=new O,Fs=new O,zs=new _t,xr=new _t,_f=new pe,Po=new O,yr=new O,Io=new O,Fu=new _t,Rl=new _t,zu=new _t,oa=class extends hn{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ra(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Lr(i,3,0,!1)),Ns.setAttribute("uv",new Lr(i,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),_f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Fs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Lo(Po.set(-.5,-.5,0),Fs,o,Os,s,r),Lo(yr.set(.5,-.5,0),Fs,o,Os,s,r),Lo(Io.set(.5,.5,0),Fs,o,Os,s,r),Fu.set(0,0),Rl.set(1,0),zu.set(1,1);let a=t.ray.intersectTriangle(Po,yr,Io,!1,_r);if(a===null&&(Lo(yr.set(-.5,.5,0),Fs,o,Os,s,r),Rl.set(0,1),a=t.ray.intersectTriangle(Po,Io,yr,!1,_r),a===null))return;let l=t.ray.origin.distanceTo(_r);l<t.near||l>t.far||e.push({distance:l,point:_r.clone(),uv:$i.getInterpolation(_r,Po,yr,Io,Fu,Rl,zu,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lo(n,t,e,i,s,r){zs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(xr.x=r*zs.x-s*zs.y,xr.y=s*zs.x+r*zs.y):xr.copy(zs),n.copy(t),n.x+=xr.x,n.y+=xr.y,n.applyMatrix4(_f)}var rc=class extends bn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$e,h=$e,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new pe,Bu=new pe,Uo=[],ku=new pi,cx=new pe,vr=new be,br=new ji,aa=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),ku.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),br.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(i),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Bu.multiplyMatrices(i,Bs),vr.matrixWorld=Bu,vr.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){let l=Uo[o];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(s*this.count),s,this.count,tf,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Pn=class extends bn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],o=[],a=new O,l=new pe;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Je(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Nr=class extends In{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oc=class extends Nr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Do=new O,Cl=new Dc,Pl=new Dc,Il=new Dc,ac=class extends In{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Do.subVectors(s[0],s[1]).add(s[0]),c=Do);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Do.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Cl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,v,g),Pl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,v,g),Il.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,v,g)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Pl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Il.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Cl.calc(l),Pl.calc(l),Il.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function hx(n,t){let e=1-n;return e*e*t}function ux(n,t){return 2*(1-n)*n*t}function fx(n,t){return n*n*t}function wr(n,t,e,i){return hx(n,t)+ux(n,e)+fx(n,i)}function dx(n,t){let e=1-n;return e*e*e*t}function px(n,t){let e=1-n;return 3*e*e*n*t}function mx(n,t){return 3*(1-n)*n*n*t}function gx(n,t){return n*n*n*t}function Tr(n,t,e,i,s){return dx(n,t)+px(n,e)+mx(n,i)+gx(n,s)}var la=class extends In{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends In{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y),Tr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends In{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends In{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends In{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends In{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Gu(a,l.x,c.x,h.x,u.x),Gu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:ac,CubicBezierCurve:la,CubicBezierCurve3:lc,EllipseCurve:Nr,LineCurve:ca,LineCurve3:cc,QuadraticBezierCurve:ha,QuadraticBezierCurve3:hc,SplineCurve:ua}),fc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new uc[s.type]().fromJSON(s))}return this}},Or=class extends fc{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ca(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ha(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new la(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ua(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Nr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Js=class n extends Pe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new O,f=new _t,p=new O,x=new O,v=new O,g=0,m=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:g=t[E+1].x-t[E].x,m=t[E+1].y-t[E].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[E+1].x-t[E].x,m=t[E+1].y-t[E].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let E=0;E<=e;E++){let y=i+E*h*s,T=Math.sin(y),D=Math.cos(y);for(let I=0;I<=t.length-1;I++){u.x=t[I].x*T,u.y=t[I].y,u.z=t[I].x*D,o.push(u.x,u.y,u.z),f.x=E/e,f.y=I/(t.length-1),a.push(f.x,f.y);let L=l[3*I+0]*T,G=l[3*I+1],Y=l[3*I+0]*D;c.push(L,G,Y)}}for(let E=0;E<e;E++)for(let y=0;y<t.length-1;y++){let T=y+E*t.length,D=T,I=T+t.length,L=T+t.length+1,G=T+1;r.push(D,I,G),r.push(L,G,I)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},fa=class n extends Js{constructor(t=1,e=1,i=4,s=8){let r=new Or;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Qi=class n extends Pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_n=class n extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,v=[],g=i/2,m=0;E(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(f,3)),this.setAttribute("uv",new fe(p,2));function E(){let T=new O,D=new O,I=0,L=(e-t)/i;for(let G=0;G<=r;G++){let Y=[],M=G/r,P=M*(e-t)+t;for(let lt=0;lt<=s;lt++){let ht=lt/s,z=ht*l+a,rt=Math.sin(z),K=Math.cos(z);D.x=P*rt,D.y=-M*i+g,D.z=P*K,u.push(D.x,D.y,D.z),T.set(rt,L,K).normalize(),f.push(T.x,T.y,T.z),p.push(ht,1-M),Y.push(x++)}v.push(Y)}for(let G=0;G<s;G++)for(let Y=0;Y<r;Y++){let M=v[Y][G],P=v[Y+1][G],lt=v[Y+1][G+1],ht=v[Y][G+1];h.push(M,P,ht),h.push(P,lt,ht),I+=6}c.addGroup(m,I,0),m+=I}function y(T){let D=x,I=new _t,L=new O,G=0,Y=T===!0?t:e,M=T===!0?1:-1;for(let lt=1;lt<=s;lt++)u.push(0,g*M,0),f.push(0,M,0),p.push(.5,.5),x++;let P=x;for(let lt=0;lt<=s;lt++){let z=lt/s*l+a,rt=Math.cos(z),K=Math.sin(z);L.x=Y*K,L.y=g*M,L.z=Y*rt,u.push(L.x,L.y,L.z),f.push(0,M,0),I.x=rt*.5+.5,I.y=K*.5*M+.5,p.push(I.x,I.y),x++}for(let lt=0;lt<s;lt++){let ht=D+lt,z=P+lt;T===!0?h.push(z,z+1,ht):h.push(z+1,z,ht),G+=3}c.addGroup(m,G,T===!0?1:2),m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ks=class n extends _n{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let y=new O,T=new O,D=new O;for(let I=0;I<e.length;I+=3)p(e[I+0],y),p(e[I+1],T),p(e[I+2],D),l(y,T,D,E)}function l(E,y,T,D){let I=D+1,L=[];for(let G=0;G<=I;G++){L[G]=[];let Y=E.clone().lerp(T,G/I),M=y.clone().lerp(T,G/I),P=I-G;for(let lt=0;lt<=P;lt++)lt===0&&G===I?L[G][lt]=Y:L[G][lt]=Y.clone().lerp(M,lt/P)}for(let G=0;G<I;G++)for(let Y=0;Y<2*(I-G)-1;Y++){let M=Math.floor(Y/2);Y%2===0?(f(L[G][M+1]),f(L[G+1][M]),f(L[G][M])):(f(L[G][M+1]),f(L[G+1][M+1]),f(L[G+1][M]))}}function c(E){let y=new O;for(let T=0;T<r.length;T+=3)y.x=r[T+0],y.y=r[T+1],y.z=r[T+2],y.normalize().multiplyScalar(E),r[T+0]=y.x,r[T+1]=y.y,r[T+2]=y.z}function h(){let E=new O;for(let y=0;y<r.length;y+=3){E.x=r[y+0],E.y=r[y+1],E.z=r[y+2];let T=g(E)/2/Math.PI+.5,D=m(E)/Math.PI+.5;o.push(T,1-D)}x(),u()}function u(){for(let E=0;E<o.length;E+=6){let y=o[E+0],T=o[E+2],D=o[E+4],I=Math.max(y,T,D),L=Math.min(y,T,D);I>.9&&L<.1&&(y<.2&&(o[E+0]+=1),T<.2&&(o[E+2]+=1),D<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function p(E,y){let T=E*3;y.x=t[T+0],y.y=t[T+1],y.z=t[T+2]}function x(){let E=new O,y=new O,T=new O,D=new O,I=new _t,L=new _t,G=new _t;for(let Y=0,M=0;Y<r.length;Y+=9,M+=6){E.set(r[Y+0],r[Y+1],r[Y+2]),y.set(r[Y+3],r[Y+4],r[Y+5]),T.set(r[Y+6],r[Y+7],r[Y+8]),I.set(o[M+0],o[M+1]),L.set(o[M+2],o[M+3]),G.set(o[M+4],o[M+5]),D.copy(E).add(y).add(T).divideScalar(3);let P=g(D);v(I,M+0,E,P),v(L,M+2,y,P),v(G,M+4,T,P)}}function v(E,y,T,D){D<0&&E.x===1&&(o[y]=E.x-1),T.x===0&&T.z===0&&(o[y]=D/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var js=class extends Or{constructor(t){super(t),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Or().fromJSON(s))}return this}},_x={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(i&&(r=Mx(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let x=e;x<s;x+=e)u=n[x],f=n[x+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Fr(r,o,e,a,l,p,0),o}};function xf(n,t,e,i,s){let r,o;if(s===Ux(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Vu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Vu(r,n[r],n[r+1],o);return o&&Sa(o,o.next)&&(Br(o),o=o.next),o}function ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Sa(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Ax(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?yx(n,i,s,r):xx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Br(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=vx(ts(n),t,e),Fr(n,t,e,i,s,r,2)):o===2&&bx(n,t,e,i,s,r):Fr(ts(n),t,e,i,s,r,1);break}}}function xx(n){let t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=p&&Vs(s,a,r,l,o,c,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function yx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,x=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=pc(p,x,t,e,i),E=pc(v,g,t,e,i),y=n.prevZ,T=n.nextZ;for(;y&&y.z>=m&&T&&T.z<=E;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=g&&y!==s&&y!==o&&Vs(a,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,T.x>=p&&T.x<=v&&T.y>=x&&T.y<=g&&T!==s&&T!==o&&Vs(a,h,l,u,c,f,T.x,T.y)&&Ce(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=g&&y!==s&&y!==o&&Vs(a,h,l,u,c,f,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;T&&T.z<=E;){if(T.x>=p&&T.x<=v&&T.y>=x&&T.y<=g&&T!==s&&T!==o&&Vs(a,h,l,u,c,f,T.x,T.y)&&Ce(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function vx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Sa(s,r)&&yf(s,i,i.next,r)&&zr(s,r)&&zr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Br(i),Br(i.next),i=n=r),i=i.next}while(i!==n);return ts(i)}function bx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Px(o,a)){let l=vf(o,a);o=ts(o,o.next),l=ts(l,l.next),Fr(o,t,e,i,s,r,0),Fr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Mx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=xf(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Cx(c));for(s.sort(Sx),r=0;r<s.length;r++)e=wx(s[r],e);return e}function Sx(n,t){return n.x-t.x}function wx(n,t){let e=Tx(n,t);if(!e)return t;let i=vf(e,n);return ts(i,i.next),ts(e,e.next)}function Tx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Vs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),zr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ex(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ex(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function Ax(n,t,e,i){let s=n;do s.z===0&&(s.z=pc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Rx(s)}function Rx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function pc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Cx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Px(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ix(n,t)&&(zr(n,t)&&zr(t,n)&&Lx(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Sa(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Sa(n,t){return n.x===t.x&&n.y===t.y}function yf(n,t,e,i){let s=Oo(Ce(n,t,e)),r=Oo(Ce(n,t,i)),o=Oo(Ce(e,i,n)),a=Oo(Ce(e,i,t));return!!(s!==r&&o!==a||s===0&&No(n,e,t)||r===0&&No(n,i,t)||o===0&&No(e,n,i)||a===0&&No(e,t,i))}function No(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oo(n){return n>0?1:n<0?-1:0}function Ix(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function zr(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function Lx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vf(n,t){let e=new mc(n.i,n.x,n.y),i=new mc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vu(n,t,e,i){let s=new mc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ux(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Er=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Hu(t),Wu(i,t);let o=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Wu(i,e[l]);let a=_x.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Wu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var kr=class n extends Pe{constructor(t=new js([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Dx,y,T=!1,D,I,L,G;m&&(y=m.getSpacedPoints(h),T=!0,f=!1,D=m.computeFrenetFrames(h,!1),I=new O,L=new O,G=new O),f||(g=0,p=0,x=0,v=0);let Y=a.extractPoints(c),M=Y.shape,P=Y.holes;if(!Er.isClockWise(M)){M=M.reverse();for(let U=0,pt=P.length;U<pt;U++){let it=P[U];Er.isClockWise(it)&&(P[U]=it.reverse())}}let ht=Er.triangulateShape(M,P),z=M;for(let U=0,pt=P.length;U<pt;U++){let it=P[U];M=M.concat(it)}function rt(U,pt,it){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(pt,it)}let K=M.length,ct=ht.length;function at(U,pt,it){let St,ft,Bt,Dt=U.x-pt.x,Wt=U.y-pt.y,oe=it.x-U.x,C=it.y-U.y,w=Dt*Dt+Wt*Wt,Q=Dt*C-Wt*oe;if(Math.abs(Q)>Number.EPSILON){let st=Math.sqrt(w),J=Math.sqrt(oe*oe+C*C),nt=pt.x-Wt/st,wt=pt.y+Dt/st,Zt=it.x-C/J,gt=it.y+oe/J,Pt=((Zt-nt)*C-(gt-wt)*oe)/(Dt*C-Wt*oe);St=nt+Dt*Pt-U.x,ft=wt+Wt*Pt-U.y;let Kt=St*St+ft*ft;if(Kt<=2)return new _t(St,ft);Bt=Math.sqrt(Kt/2)}else{let st=!1;Dt>Number.EPSILON?oe>Number.EPSILON&&(st=!0):Dt<-Number.EPSILON?oe<-Number.EPSILON&&(st=!0):Math.sign(Wt)===Math.sign(C)&&(st=!0),st?(St=-Wt,ft=Dt,Bt=Math.sqrt(w)):(St=Dt,ft=Wt,Bt=Math.sqrt(w/2))}return new _t(St/Bt,ft/Bt)}let ot=[];for(let U=0,pt=z.length,it=pt-1,St=U+1;U<pt;U++,it++,St++)it===pt&&(it=0),St===pt&&(St=0),ot[U]=at(z[U],z[it],z[St]);let Mt=[],xt,zt=ot.concat();for(let U=0,pt=P.length;U<pt;U++){let it=P[U];xt=[];for(let St=0,ft=it.length,Bt=ft-1,Dt=St+1;St<ft;St++,Bt++,Dt++)Bt===ft&&(Bt=0),Dt===ft&&(Dt=0),xt[St]=at(it[St],it[Bt],it[Dt]);Mt.push(xt),zt=zt.concat(xt)}for(let U=0;U<g;U++){let pt=U/g,it=p*Math.cos(pt*Math.PI/2),St=x*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Bt=z.length;ft<Bt;ft++){let Dt=rt(z[ft],ot[ft],St);Xt(Dt.x,Dt.y,-it)}for(let ft=0,Bt=P.length;ft<Bt;ft++){let Dt=P[ft];xt=Mt[ft];for(let Wt=0,oe=Dt.length;Wt<oe;Wt++){let C=rt(Dt[Wt],xt[Wt],St);Xt(C.x,C.y,-it)}}}let ie=x+v;for(let U=0;U<K;U++){let pt=f?rt(M[U],zt[U],ie):M[U];T?(L.copy(D.normals[0]).multiplyScalar(pt.x),I.copy(D.binormals[0]).multiplyScalar(pt.y),G.copy(y[0]).add(L).add(I),Xt(G.x,G.y,G.z)):Xt(pt.x,pt.y,0)}for(let U=1;U<=h;U++)for(let pt=0;pt<K;pt++){let it=f?rt(M[pt],zt[pt],ie):M[pt];T?(L.copy(D.normals[U]).multiplyScalar(it.x),I.copy(D.binormals[U]).multiplyScalar(it.y),G.copy(y[U]).add(L).add(I),Xt(G.x,G.y,G.z)):Xt(it.x,it.y,u/h*U)}for(let U=g-1;U>=0;U--){let pt=U/g,it=p*Math.cos(pt*Math.PI/2),St=x*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Bt=z.length;ft<Bt;ft++){let Dt=rt(z[ft],ot[ft],St);Xt(Dt.x,Dt.y,u+it)}for(let ft=0,Bt=P.length;ft<Bt;ft++){let Dt=P[ft];xt=Mt[ft];for(let Wt=0,oe=Dt.length;Wt<oe;Wt++){let C=rt(Dt[Wt],xt[Wt],St);T?Xt(C.x,C.y+y[h-1].y,y[h-1].x+it):Xt(C.x,C.y,u+it)}}}j(),mt();function j(){let U=s.length/3;if(f){let pt=0,it=K*pt;for(let St=0;St<ct;St++){let ft=ht[St];Ot(ft[2]+it,ft[1]+it,ft[0]+it)}pt=h+g*2,it=K*pt;for(let St=0;St<ct;St++){let ft=ht[St];Ot(ft[0]+it,ft[1]+it,ft[2]+it)}}else{for(let pt=0;pt<ct;pt++){let it=ht[pt];Ot(it[2],it[1],it[0])}for(let pt=0;pt<ct;pt++){let it=ht[pt];Ot(it[0]+K*h,it[1]+K*h,it[2]+K*h)}}i.addGroup(U,s.length/3-U,0)}function mt(){let U=s.length/3,pt=0;yt(z,pt),pt+=z.length;for(let it=0,St=P.length;it<St;it++){let ft=P[it];yt(ft,pt),pt+=ft.length}i.addGroup(U,s.length/3-U,1)}function yt(U,pt){let it=U.length;for(;--it>=0;){let St=it,ft=it-1;ft<0&&(ft=U.length-1);for(let Bt=0,Dt=h+g*2;Bt<Dt;Bt++){let Wt=K*Bt,oe=K*(Bt+1),C=pt+St+Wt,w=pt+ft+Wt,Q=pt+ft+oe,st=pt+St+oe;Et(C,w,Q,st)}}}function Xt(U,pt,it){l.push(U),l.push(pt),l.push(it)}function Ot(U,pt,it){Ht(U),Ht(pt),Ht(it);let St=s.length/3,ft=E.generateTopUV(i,s,St-3,St-2,St-1);Lt(ft[0]),Lt(ft[1]),Lt(ft[2])}function Et(U,pt,it,St){Ht(U),Ht(pt),Ht(St),Ht(pt),Ht(it),Ht(St);let ft=s.length/3,Bt=E.generateSideWallUV(i,s,ft-6,ft-3,ft-2,ft-1);Lt(Bt[0]),Lt(Bt[1]),Lt(Bt[3]),Lt(Bt[1]),Lt(Bt[2]),Lt(Bt[3])}function Ht(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Lt(U){r.push(U.x),r.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Nx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uc[s.type]().fromJSON(s)),new n(i,t.options)}},Dx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],x=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(f,1-x),new _t(v,1-m)]:[new _t(a,1-l),new _t(h,1-u),new _t(p,1-x),new _t(g,1-m)]}};function Nx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class n extends dc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ln=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,p=[],x=[],v=[],g=[];for(let m=0;m<=i;m++){let E=[],y=m/i,T=0;m===0&&o===0?T=.5/e:m===i&&l===Math.PI&&(T=-.5/e);for(let D=0;D<=e;D++){let I=D/e;u.x=-t*Math.cos(s+I*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+I*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(I+T,1-y),E.push(c++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let y=h[m][E+1],T=h[m][E],D=h[m+1][E],I=h[m+1][E+1];(m!==0||o>0)&&p.push(y,T,I),(m!==i-1||l<Math.PI)&&p.push(T,D,I)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let v=x/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,E=(s+1)*p+x;o.push(v,g,E),o.push(g,m,E)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Li=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends mi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new he(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ox(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,a=2*e-i;break;case Zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=t,l=2*i-e;break;case Zh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),v=x*x,g=v*x,m=-f*g+2*f*v-f*x,E=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,y=(-1-p)*g+(1.5+p)*v+.5*x,T=p*g-p*v;for(let D=0;D!==a;++D)r[D]=m*o[h+D]+E*o[c+D]+y*o[l+D]+T*o[u+D];return r}},_c=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},xc=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case el:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ox(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let x=0;x!==i;++x){let v=e[u+x];if(v!==e[f+x]||v!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ko;var ns=class extends Xn{};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Bo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Xn{};yc.prototype.ValueTypeName="color";var vc=class extends Xn{};vc.prototype.ValueTypeName="number";var bc=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gr=class extends Xn{InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.DefaultInterpolation=ko;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Xn{};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Bo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Xn{};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},Fx=new Sc,wc=class{constructor(t){this.manager=t!==void 0?t:Fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},pa=class extends Vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ll=new pe,Xu=new O,qu=new O,ma=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yu=new pe,Mr=new O,Ul=new O,Tc=class extends ma{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Mr),Ul.copy(i.position),Ul.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ul),i.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}},ga=class extends Vr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ec=class extends ma{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Nc="\\[\\]\\.:\\/",zx=new RegExp("["+Nc+"]","g"),Oc="[^"+Nc+"]",Bx="[^"+Nc.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",Oc),Gx=/(WCOD+)?/.source.replace("WCOD",Bx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),Wx=new RegExp("^"+kx+Gx+Vx+Hx+"$"),Xx=["material","materials","bones","map"],Ac=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(t){let e=Wx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Ac;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v1=new Float32Array(1);var Zu=new pe,xa=class{constructor(t,e,i=0,s=1/0){this.ray=new $o(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,i=[]){return Rc(t,this,i,e),i.sort($u),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rc(t[s],this,i,e);return i.sort($u),i}};function $u(n,t){return n.distance-t.distance}function Rc(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Rc(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function Mf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Pe,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);let x=bf(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function bf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new cn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let x=0;x<e;x++){let v=h.getComponent(f,x);a.setComponent(f+u,x,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function qr(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Un(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Oe(n,t,e,i=1,s=i){let r=new Pn(Un(n,t,e));return r.colorSpace=Ge,r.wrapS=r.wrapT=Ar,r.repeat.set(1/i,1/s),r.anisotropy=4,r}function Wr(n,t,e,i,s,r,o=!0){for(let a=0;a<i;a++){n.fillStyle=o&&r()>.5?`rgba(255,255,255,${s*r()})`:`rgba(0,0,0,${s*r()})`;let l=1+r()*3;n.fillRect(r()*t,r()*e,l,l)}}var $t=(n,t={})=>new Li({color:n,...t});function qx(n){let t=new Pn(Un(256,256,e=>{e.fillStyle=n[0],e.fillRect(0,0,256,256);let i=e.createLinearGradient(0,0,60,256);i.addColorStop(0,n[3]),i.addColorStop(.35,n[2]),i.addColorStop(.6,n[1]),i.addColorStop(.8,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256);let s=e.createRadialGradient(100,66,2,100,66,74);s.addColorStop(0,"rgba(255,255,245,.95)"),s.addColorStop(.3,"rgba(255,248,220,.35)"),s.addColorStop(1,"rgba(255,248,220,0)"),e.fillStyle=s,e.fillRect(0,0,256,256)}));return t.colorSpace=Ge,t}function Sf(){let n=qr(7),t={};t.facade=$t("#f6f4ee"),t.trim=$t("#fbfaf6"),t.plinth=$t(16777215,{map:Oe(256,128,(s,r,o)=>{s.fillStyle="#dcd8cf",s.fillRect(0,0,r,o),Wr(s,r,o,900,.05,n),s.strokeStyle="rgba(90,84,74,.45)",s.lineWidth=2,s.strokeRect(0,0,128,64),s.strokeRect(128,0,128,64),s.strokeRect(-64,64,128,64),s.strokeRect(64,64,128,64),s.strokeRect(192,64,128,64)},2,.9)}),t.stone=$t("#d9d5cb"),t.roof=$t("#8d918f"),t.dark=$t("#23211f"),t.fake=$t("#33414d",{emissive:"#1a2732"}),t.gold=new da({matcap:qx(["#5a3f14","#a97a2a","#e0b65a","#f7e3a4"])}),t.brass=t.gold,t.grass=$t(16777215,{map:Oe(256,256,(s,r,o)=>{s.fillStyle="#6f9150",s.fillRect(0,0,r,o),s.fillStyle="rgba(255,255,220,.07)",s.fillRect(0,0,r/2,o),Wr(s,r,o,6e3,.09,n)},6)}),t.gravel=$t(16777215,{map:Oe(256,256,(s,r,o)=>{s.fillStyle="#d9cdb6",s.fillRect(0,0,r,o),Wr(s,r,o,5e3,.16,n)},3)}),t.leaf=$t("#4f7a41"),t.leaf2=$t("#6b9150"),t.hedge=$t("#3f6a39"),t.trunk=$t("#6b5644"),t.flower=$t("#c84f4f"),t.flower2=$t("#e9c651"),t.water=$t("#7fb0c4",{emissive:"#1c3a46"}),t.marble=$t(16777215,{map:Oe(512,512,(s,r,o)=>{for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=(a+l)%2;s.fillStyle=c?"#3d4244":"#efebe2",s.fillRect(a*256,l*256,256,256),s.save(),s.beginPath(),s.rect(a*256,l*256,256,256),s.clip();for(let h=0;h<9;h++){s.strokeStyle=c?`rgba(255,255,255,${.05+n()*.1})`:`rgba(110,104,96,${.06+n()*.12})`,s.lineWidth=1+n()*3;let u=a*256+n()*256,f=l*256;s.beginPath(),s.moveTo(u,f);for(let p=0;p<6;p++)u+=(n()-.4)*70,f+=48,s.lineTo(u,f);s.stroke()}s.restore()}},2)}),t.parquet=$t(16777215,{map:Oe(512,512,(s,r,o)=>{s.fillStyle="#7d5532",s.fillRect(0,0,r,o);let a=64,l=128,c=["#9a6a3f","#8d5f37","#a57447","#845733","#96673d"];for(let h=0;h<8;h++)for(let u=-2;u<18;u++){let f=h%2?1:-1,p=u*32;s.beginPath(),s.moveTo(h*a,p+(f>0?64:0)),s.lineTo((h+1)*a,p+(f>0?0:64)),s.lineTo((h+1)*a,p+32+(f>0?0:64)),s.lineTo(h*a,p+32+(f>0?64:0)),s.closePath(),s.fillStyle=c[((u+16)%16*3+h*2)%5],s.fill(),s.strokeStyle="rgba(50,28,12,.45)",s.lineWidth=1.5,s.stroke()}},1.6)}),t.wood=$t(16777215,{map:Oe(256,256,(s,r,o)=>{s.fillStyle="#6b4024",s.fillRect(0,0,r,o);for(let a=0;a<90;a++){s.strokeStyle=n()>.5?`rgba(30,12,4,${.08+n()*.16})`:`rgba(210,140,80,${.05+n()*.1})`,s.lineWidth=1+n()*2;let l=n()*o;s.beginPath(),s.moveTo(0,l),s.bezierCurveTo(80,l+6*(n()-.5),170,l+8*(n()-.5),r,l),s.stroke()}})});let e=(s,r)=>(o,a,l)=>{o.fillStyle=s,o.fillRect(0,0,a,l),o.fillStyle=r;let c=(h,u)=>{for(let f=0;f<6;f++)o.save(),o.translate(h,u),o.rotate(f*Math.PI/3),o.beginPath(),o.ellipse(0,-34,9,24,0,0,7),o.fill(),o.restore();o.beginPath(),o.arc(h,u,8,0,7),o.fill();for(let f=0;f<4;f++)o.save(),o.translate(h,u),o.rotate(f*Math.PI/2+Math.PI/4),o.beginPath(),o.arc(0,-74,5,0,7),o.fill(),o.restore()};c(128,128),c(0,0),c(256,0),c(0,256),c(256,256)};t.wallGallery=$t(16777215,{map:Oe(256,256,e("#2f4d43","#36574c"),.9)}),t.wallLibrary=$t(16777215,{map:Oe(256,256,e("#8b3a34","#94433b"),.9)}),t.wallBig=$t(16777215,{map:Oe(256,256,e("#41597a","#4a6486"),.9)}),t.wallDining=$t(16777215,{map:Oe(256,256,e("#c9a553","#d2b064"),.9)}),t.wallCab=$t("#d9cfb9"),t.wallCinema=$t("#4a2226"),t.carpetDark=$t(16777215,{map:Oe(128,128,(s,r,o)=>{s.fillStyle="#3a2a2e",s.fillRect(0,0,r,o),Wr(s,r,o,1500,.14,n)},1.2)}),t.wallHall=$t("#ece5d6"),t.wallUp=$t(16777215,{map:Oe(256,256,e("#5b3b52","#65435b"),.9)}),t.wallYellow=$t(16777215,{map:Oe(256,256,e("#e3c365","#ead07c"),.9)}),t.wallBed=$t("#c9d6df"),t.wallGarden=$t("#e4ead9"),t.curtainBlue=$t("#48688a",{side:on}),t.copper=$t("#7fa894"),t.beak=$t("#e08a2c"),t.rosePink=$t("#e59ab0"),t.fir=$t("#35583c"),t.spray=new Ye({color:"#eef8fc"}),t.carpetBed=$t(16777215,{map:Oe(128,128,(s,r,o)=>{s.fillStyle="#b9b3a4",s.fillRect(0,0,r,o),Wr(s,r,o,1500,.08,n)},1.2)}),t.tile=$t(16777215,{map:Oe(256,256,(s,r,o)=>{s.fillStyle="#dfe3d6",s.fillRect(0,0,r,o),s.fillStyle="#8fa68a";for(let[a,l]of[[0,0],[256,0],[0,256],[256,256],[128,128]])s.beginPath(),s.moveTo(a,l-40),s.lineTo(a+40,l),s.lineTo(a,l+40),s.lineTo(a-40,l),s.fill();s.strokeStyle="rgba(80,90,70,.35)",s.lineWidth=3,s.strokeRect(0,0,128,128),s.strokeRect(128,128,128,128),s.strokeRect(128,0,128,128),s.strokeRect(0,128,128,128)},1.2)}),t.wallOval=$t(16777215,{map:Oe(128,16,(s,r,o)=>{s.fillStyle="#eadfc4",s.fillRect(0,0,r,o),s.fillStyle="#e2d5b6",s.fillRect(0,0,64,o)},.34,1)}),t.ceil=$t("#f7f5ef"),t.sky=new Ye({color:"#fffdf6"}),t.bulb=new Ye({color:"#fff3cf"}),t.fire=new Ye({color:"#f08a35"}),t.red=$t("#9c2f2c"),t.redEdge=$t("#c9a04f"),t.leather=$t("#5b3524"),t.sofa=$t("#e9e1cf"),t.cushion=$t("#54708f"),t.navy=$t("#2c3f5a"),t.curtain=$t("#c7a04e",{side:on}),t.curtainRed=$t("#7c2a28",{side:on}),t.paper=$t("#f4efe2"),t.green=$t("#2f6b46"),t.pot=$t("#b9b2a2"),t.glass=new Ye({color:"#dff0f8",transparent:!0,opacity:.16,depthWrite:!1,side:on}),t.carpetOval=$t(16777215,{map:(()=>{let s=Oe(1024,1024,(r,o,a)=>{let l=o/2,c=(h,u)=>{r.fillStyle=u,r.beginPath(),r.arc(l,l,h,0,7),r.fill()};r.fillStyle="#31475f",r.fillRect(0,0,o,a),c(l,"#31475f"),c(480,"#c9a65a"),c(470,"#3b5470"),c(400,"#c9a65a"),c(394,"#d9d0b8");for(let h=0;h<48;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/24),r.fillStyle="#cfc4a7",r.beginPath(),r.moveTo(0,0),r.lineTo(-13,-394),r.lineTo(13,-394),r.fill(),r.restore();for(let h=0;h<32;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/16),r.fillStyle="#d9b869",r.beginPath(),r.arc(0,-435,11,0,7),r.fill(),r.restore();c(120,"#c9a65a"),c(112,"#3b5470");for(let h=0;h<16;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/8),r.fillStyle=h%2?"#d9b869":"#efe6cd",r.beginPath(),r.moveTo(-14,0),r.lineTo(0,-100),r.lineTo(14,0),r.fill(),r.restore()},1);return s.wrapS=s.wrapT=gn,s})()}),t.rug=$t(16777215,{map:Oe(512,768,(r,o,a)=>{let l=(c,h)=>{r.fillStyle=h,r.fillRect(c,c,o-2*c,a-2*c)};l(0,"#c4a76a"),l(12,"#6e2525"),l(56,"#c4a76a"),l(62,"#2d3b4d"),l(84,"#7f2f2c"),r.fillStyle="#c4a76a";for(let c=34;c<a;c+=35)r.fillRect(29,c-5,10,10),r.fillRect(o-39,c-5,10,10);for(let c=64;c<o-40;c+=35)r.fillRect(c,29,10,10),r.fillRect(c,a-39,10,10);r.save(),r.translate(o/2,a/2);for(let[c,h]of[[1,"#c4a76a"],[.92,"#2d3b4d"],[.6,"#c4a76a"],[.5,"#7f2f2c"]])r.fillStyle=h,r.beginPath(),r.moveTo(0,-250*c),r.lineTo(150*c,0),r.lineTo(0,250*c),r.lineTo(-150*c,0),r.fill();r.restore()},1)}),t.globe=$t(16777215,{map:Oe(512,256,(s,r,o)=>{s.fillStyle="#86a9b0",s.fillRect(0,0,r,o),s.fillStyle="#cdb98a";for(let a=0;a<9;a++){let l=n()*r,c=50+n()*150;for(let h=0;h<26;h++)s.beginPath(),s.arc((l+r)%r,c,6+n()*15,0,7),s.fill(),l+=(n()-.5)*34,c+=(n()-.5)*22}s.strokeStyle="rgba(60,60,50,.25)";for(let a=0;a<12;a++)s.beginPath(),s.moveTo(a*r/12,0),s.lineTo(a*r/12,o),s.stroke()},1)});let i=Oe(8,64,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"rgba(20,14,8,0)"),a.addColorStop(.6,"rgba(20,14,8,.12)"),a.addColorStop(1,"rgba(20,14,8,.38)"),s.fillStyle=a,s.fillRect(0,0,r,o)});return i.wrapS=i.wrapT=gn,t.ao=new Ye({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}),t.shade=new Ye({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let s=Oe(128,128,r=>{let o=r.createRadialGradient(64,64,8,64,64,64);o.addColorStop(0,"rgba(15,10,5,.5)"),o.addColorStop(.6,"rgba(15,10,5,.28)"),o.addColorStop(1,"rgba(15,10,5,0)"),r.fillStyle=o,r.fillRect(0,0,128,128)});return s.wrapS=s.wrapT=gn,s})()}),t}var Xr=class{constructor(t){this.M=t,this.bins=new Map}add(t,e,i=0,s=0,r=0,o=0,a=1,l=1,c=1){let h=e.index?e.toNonIndexed():e.clone();for(let u of Object.keys(h.attributes))["position","normal","uv"].includes(u)||h.deleteAttribute(u);h.applyMatrix4(new pe().compose(new O(i,s,r),new Cn().setFromEuler(new Mn(0,o,0)),new O(a,l,c))),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(h)}box(t,e,i,s,r,o,a,l=0){this.add(t,new Sn(r,o,a),e,i,s,l)}slab(t,e,i,s,r,o,a,l=0){this.box(t,e,i+o/2,s,r,o,a,l)}cyl(t,e,i,s,r,o,a,l=16){this.add(t,new _n(o,r,a,l),e,i+a/2,s)}ball(t,e,i,s,r,o=14){this.add(t,new Ln(r,o,Math.max(6,o*.7|0)),e,i,s)}quad(t,e,i=[[0,0],[1,0],[1,1],[0,1]],s){let r=new Pe,o=[0,1,2,0,2,3],a=[],l=[],c=[];if(!s){let h=new O(...e[0]),u=new O(...e[1]).sub(h),f=new O(...e[3]).sub(h);s=u.cross(f).normalize().toArray()}for(let h of o)a.push(...e[h]),l.push(...i[h]),c.push(...Array.isArray(s[0])?s[h]:s);r.setAttribute("position",new fe(a,3)),r.setAttribute("normal",new fe(c,3)),r.setAttribute("uv",new fe(l,2)),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(r)}floor(t,e,i,s,r,o,a=!0){let l=[[e,-r],[i,-r],[i,-s],[e,-s]],c=[[e,o,r],[i,o,r],[i,o,s],[e,o,s]];a?this.quad(t,c,l):this.quad(t,[c[3],c[2],c[1],c[0]],[l[3],l[2],l[1],l[0]])}build(t,e=new Set,i=new Map){for(let[s,r]of this.bins){let o=new be(Mf(r),s);o.castShadow=!e.has(s),o.receiveShadow=!(s.isMeshBasicMaterial||s.isMeshMatcapMaterial),o.renderOrder=i.get(s)||0,o.matrixAutoUpdate=!1,t.add(o)}this.bins.clear()}};var Yr=new O;function Dn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Yr.copy(t),Yr[i]=0,Yr.normalize();let c=.5*o/(o+a),h=1-Yr.angleTo(n)/l;return Math.sign(Yr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var wa=class extends Sn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new O,l=new O,c=new O(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new O,v=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[m+0]=Dn(x,l,"z","y",r,i),f[m+1]=1-Dn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[m+0]=1-Dn(x,l,"z","y",r,i),f[m+1]=1-Dn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[m+0]=1-Dn(x,l,"x","z",r,t),f[m+1]=Dn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),f[m+0]=1-Dn(x,l,"x","z",r,t),f[m+1]=1-Dn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),f[m+0]=1-Dn(x,l,"x","y",r,t),f[m+1]=1-Dn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[m+0]=Dn(x,l,"x","y",r,t),f[m+1]=1-Dn(x,l,"y","x",r,e);break}}};var Ct=.9,ss=4.6,Ke=1.1,Be=Ct+5.1,Yx=4,We=Ct+8.2+Ke,qn={hall:{name:"Парадный холл",x0:-4.75,x1:4.75,z0:0,z1:8,at:[0,6.6,0]},gallery:{name:"Галерея",x0:-15,x1:-5.25,z0:-8,z1:8,at:[-7,5.4,.95]},library:{name:"Библиотека",x0:5.25,x1:15,z0:-8,z1:8,at:[7.4,4.6,-.35]},oval:{name:"Овальный кабинет",cx:0,cz:-6.5,a:4.7,b:6,at:[0,-1.5,0]},big:{name:"Большой зал",x0:-30,x1:-16,z0:-8,z1:1,at:[-17.3,-4.8,1.45]},cab:{name:"Зал заседаний",x0:-30,x1:-16,z0:1.5,z1:8,at:[-17,6.6,1.25]},dining:{name:"Столовая",x0:16,x1:30,z0:-1.75,z1:8,at:[17.2,.3,-1.95]},cinema:{name:"Кинозал",x0:16,x1:30,z0:-8,z1:-2.25,at:[17,-5.1,-1.57]},stairs:{name:"Лестница",x0:-15,x1:-6.6,z0:-17,z1:-9,at:[-13.8,-9.6,0],both:1},garden:{name:"Зимний сад",x0:6.6,x1:15,z0:-17,z1:-9,at:[13.4,-9.7,.35]},ugal:{name:"Верхняя галерея",x0:-15,x1:-5.25,z0:-8,z1:8,lv:1,at:[-7.6,-6.9,2.75]},uhall:{name:"Верхний холл",x0:-4.75,x1:4.75,z0:0,z1:8,lv:1,at:[0,1,3.14]},ubed:{name:"Спальня",x0:5.25,x1:15,z0:-8,z1:8,lv:1,at:[6.2,4,-1.1]},uoval:{name:"Жёлтая гостиная",cx:0,cz:-6.5,a:4.7,b:6,lv:1,at:[0,-1.5,0]},balcony:{name:"Балкон",lv:1,at:[0,9.6,3.14]}},Fc={name:"Двор",at:[0,30,0]},Ta={gate:{name:"Ворота",at:[0,68,0]},maze:{name:"Лабиринт",at:[-40,-26.5,0]},pond:{name:"Пруд",at:[27,-37,-1.2]},rotunda:{name:"Беседка",at:[0,-41,0]}},os={x0:-72,x1:72,z0:-72,z1:74},Zx=(n,t)=>(n/4.7)**2+((t+6.5)/6)**2<1.04&&t<-.3;function je(n,t,e=0){if(t<-8.3&&t>-17.3){if(n>-15.3&&n<-6.3)return"stairs";if(!e&&n>6.3&&n<15.3)return"garden"}return Zx(n,t)?e?"uoval":"oval":e?t>8.3&&t<11.2&&Math.abs(n)<5.7?"balcony":n<-5?"ugal":n>5?"ubed":"uhall":Math.abs(n)<30.3&&Math.abs(t)<8.3?n<-15.5?t<1.25?"big":"cab":n>15.5?t<-2?"cinema":"dining":n<-5?"gallery":n>5?"library":"hall":"yard"}var Ie={xa:-12.6,xb:-9,z0:-10.6,z1:-15,h:2.55};function as(n,t,e=0){let i=je(n,t,e);if(i==="stairs"){if(t<=Ie.z1)return Ct+Ie.h;let s=(Ie.z0-t)/(Ie.z0-Ie.z1);return t<Ie.z0&&n<Ie.xa?Ct+Ie.h*s:t<Ie.z0&&n>Ie.xb?Ct+Ie.h*(2-s):e&&t>=Ie.z0?Be:Ct}return i!=="yard"?e?Be:Ct:Math.abs(n)<6&&t>=8&&t<=12.5?Ct:Math.abs(n)<4&&t>12.5&&t<15.3?Ct*(1-(t-12.5)/2.8):Math.hypot(n,t+48)<4.1?.3:0}var wf=(n,t,e)=>je(n,t,e)!=="stairs"||t<=Ie.z1||t>=Ie.z0?e:n>Ie.xb?1:0,ei=[],rs=class{constructor(t,e,i,s,r,o=Ct,a=0){this.fy=o,this.lv=a,this.id=t,this.room=e,this.A=i,this.H=r;let l=s[0]-i[0],c=s[1]-i[1];this.L=Math.hypot(l,c),this.d=[l/this.L,c/this.L],this.n=[-this.d[1],this.d[0]],this.open=[],this.block=[]}at(t){return{x:this.A[0]+this.d[0]*t,z:this.A[1]+this.d[1]*t,nx:this.n[0],nz:this.n[1]}}uOf(t,e){return(t-this.A[0])*this.d[0]+(e-this.A[1])*this.d[1]}hits(t,e){let i=e.x*this.n[0]+e.z*this.n[1];if(Math.abs(i)<1e-6)return[];let s=((this.A[0]-t.x)*this.n[0]+(this.A[1]-t.z)*this.n[1])/i;return s<.001?[]:[{t:s,u:this.uOf(t.x+e.x*s,t.z+e.z*s),front:i<0}]}sag(){return 0}},Di=class{constructor(t,e,i,s,r,o,a,l=Ct,c=0){Object.assign(this,{id:t,room:e,cx:i,cz:s,a:r,b:o,H:a,fy:l,lv:c,open:[],block:[]}),this.N=720,this.tab=[0];let h=this.pt(0);for(let u=1;u<=this.N;u++){let f=this.pt(u/this.N*2*Math.PI);this.tab.push(this.tab[u-1]+Math.hypot(f[0]-h[0],f[1]-h[1])),h=f}this.L=this.tab[this.N]}pt(t){return[this.cx-this.a*Math.sin(t),this.cz+this.b*Math.cos(t)]}at(t){t=Math.max(0,Math.min(this.L,t));let e=0,i=this.N;for(;i-e>1;){let h=e+i>>1;this.tab[h]<=t?e=h:i=h}let s=(t-this.tab[e])/(this.tab[i]-this.tab[e]),[r,o]=this.pt((e+s)/this.N*2*Math.PI),a=-(r-this.cx)/this.a**2,l=-(o-this.cz)/this.b**2,c=Math.hypot(a,l);return{x:r,z:o,nx:a/c,nz:l/c}}uOf(t,e){let i=Math.atan2(-(t-this.cx)/this.a,(e-this.cz)/this.b);i<0&&(i+=2*Math.PI);let s=i/(2*Math.PI)*this.N,r=Math.min(this.N-1,s|0);return this.tab[r]+(this.tab[r+1]-this.tab[r])*(s-r)}hits(t,e){let i=(t.x-this.cx)/this.a,s=(t.z-this.cz)/this.b,r=e.x/this.a,o=e.z/this.b,a=r*r+o*o,l=i*r+s*o,c=i*i+s*s-1,h=l*l-a*c;return h<0||a<1e-9?[]:[(-l-Math.sqrt(h))/a,(-l+Math.sqrt(h))/a].map((u,f)=>({t:u,u:this.uOf(t.x+e.x*u,t.z+e.z*u),front:f===1})).filter(u=>u.t>.001)}sag(t){return t*t/(8*5.2)+.012}},Nn=n=>ei.find(t=>t.id===n),ze=0,Tf=[],Ef=[],Af=[],Fe={push:n=>Ef.push([...n,ze])},gi={push:n=>Af.push([...n,ze])},re=(n,t,e,i)=>Tf.push([n,t,e,i,ze]);function nr(n,t=0,e=.32){for(let i=0;i<3;i++){for(let[s,r,o,a,l]of Tf){if(l!==2&&l!==t||n.x<Math.min(s,o)-e||n.x>Math.max(s,o)+e||n.z<Math.min(r,a)-e||n.z>Math.max(r,a)+e)continue;let c=o-s,h=a-r,u=((n.x-s)*c+(n.z-r)*h)/(c*c+h*h);u=Math.max(0,Math.min(1,u));let f=n.x-s-c*u,p=n.z-r-h*u,x=Math.hypot(f,p);x<e&&x>1e-6&&(n.x+=f/x*(e-x),n.z+=p/x*(e-x))}for(let[s,r,o,a]of Ef){if(a!==2&&a!==t)continue;let l=n.x-s,c=n.z-r,h=Math.hypot(l,c)||1e-4;h<o+e&&(n.x=s+l/h*(o+e),n.z=r+c/h*(o+e))}for(let[s,r,o,a,l]of Af){if(l!==2&&l!==t)continue;let c=n.x-(s-e),h=r+e-n.x,u=n.z-(o-e),f=a+e-n.z;if(c>0&&h>0&&u>0&&f>0){let p=Math.min(c,h,u,f);p===c?n.x=s-e:p===h?n.x=r+e:p===u?n.z=o-e:n.z=a+e}}}n.x=Math.max(os.x0+.7,Math.min(os.x1-.7,n.x)),n.z=Math.max(os.z0+.7,Math.min(os.z1-.7,n.z))}var Zr=[],xn=(n,t,e,i,s)=>{let r=s||[n-Math.sin(e||0)*.85,t-Math.cos(e||0)*.85];Zr.push({x:n,z:t,yaw:e,h:i,out:r,lv:ze})},zc=[[-10.8,-13,16,2],[10.8,-13,9,0],[-10.1,-3.4,9,1],[-10.1,3.4,9,1],[0,4,7,1],[0,-5.4,7,1],[10.1,0,11,1],[0,4,8],[0,-5.4,7],[10.1,0,13],[-10.1,-3.4,10],[-10.1,3.4,10],[-19.6,-3.5,8],[-26.4,-3.5,8],[-23,4.75,9],[19.6,3.1,8],[26.4,3.1,8],[23,-5.1,4]],$x={hall:"low",oval:"low",gallery:"low",library:"low",big:"w",cab:"w",dining:"e",cinema:"e",stairs:"st",garden:"gd",ugal:"up",uhall:"up",ubed:"up",uoval:"up"},Jx={yard:"low w e st gd up front rear",balcony:"up front",hall:"low w e front rear",oval:"low rear",gallery:"low w st front",library:"low e gd front",big:"w low front",cab:"w low front",dining:"e low front",cinema:"e low",garden:"gd low rear",stairs:"st low up rear",ugal:"up st front",uhall:"up front rear",ubed:"up front",uoval:"up rear"},Bc=n=>$x[n],Rf=n=>Jx[n].split(" ");function Cf(n,t){let e=Ct,i=ss,s={};for(let d of["ext","low","w","e","st","gd","up","front","rear"])s[d]=new Xr(t);let r=s.low,o=s.w,a=s.e,l=qr(21),c=Ct+5.2,h=d=>{e=d?Be:Ct,i=d?Yx:ss,ze=d?1:0};function u(d,_,S,A,R,F=0,B=!1,V=0,W=_.L,Z=S){let ut=new Set([V,W]),tt=new Set([S,A]);if(_ instanceof Di)for(let b=0;b<=96;b++){let N=b/96*_.L;N>V&&N<W&&ut.add(N)}for(let b of R){for(let N of[b.u0,b.u1])N>V&&N<W&&ut.add(N);for(let N of[b.v0,b.v1])N>S&&N<A&&tt.add(N)}let vt=[...ut].sort((b,N)=>b-N),Ut=[...tt].sort((b,N)=>b-N);for(let b=0;b+1<vt.length;b++)for(let N=0;N+1<Ut.length;N++){let H=(vt[b]+vt[b+1])/2,X=(Ut[N]+Ut[N+1])/2;if(vt[b+1]-vt[b]<1e-5||R.some(de=>H>de.u0&&H<de.u1&&X>de.v0&&X<de.v1))continue;let q=_.at(vt[b]),At=_.at(vt[b+1]),Gt=B?-1:1,Yt=(de,dn)=>[de.x+de.nx*F,dn,de.z+de.nz*F],jt=de=>[de.nx*Gt,0,de.nz*Gt],ne=[Yt(q,Ut[N]),Yt(At,Ut[N]),Yt(At,Ut[N+1]),Yt(q,Ut[N+1])],Qt=[[vt[b],Ut[N]-Z],[vt[b+1],Ut[N]-Z],[vt[b+1],Ut[N+1]-Z],[vt[b],Ut[N+1]-Z]],te=[jt(q),jt(At),jt(At),jt(q)];B&&(ne=[ne[1],ne[0],ne[3],ne[2]],Qt=[Qt[1],Qt[0],Qt[3],Qt[2]],te=[te[1],te[0],te[3],te[2]]),r.quad(d,ne,Qt,te)}}function f(d,_,S,A,R,F=[],B=e){let V=_ instanceof Di?72:1,W=[[0,_.L]];for(let Z of F)W=W.flatMap(([ut,tt])=>Z.u1<=ut||Z.u0>=tt?[[ut,tt]]:[[ut,Z.u0],[Z.u1,tt]].filter(vt=>vt[1]-vt[0]>.02));for(let[Z,ut]of W){let tt=Math.max(1,Math.round(V*(ut-Z)/_.L));for(let vt=0;vt<tt;vt++){let Ut=_.at(Z+(ut-Z)*vt/tt),b=_.at(Z+(ut-Z)*(vt+1)/tt),N=Math.hypot(b.x-Ut.x,b.z-Ut.z),H=-(b.z-Ut.z)/N,X=(b.x-Ut.x)/N;r.box(d,(Ut.x+b.x)/2+H*(R/2-.01),B+S+A/2,(Ut.z+b.z)/2+X*(R/2-.01),N+(V>1?.02:0),A,R,Math.atan2(H,X))}}}let p=[[0,1],[1,1],[1,0],[0,0]];function x(d,_,S=t.trim){u(_,d,e,e+i,d.open.map(V=>({...V,v0:V.v0+e,v1:V.v1+e})));let A=d.open.filter(V=>V.v0<.1),R=d.open.filter(V=>V.v0<.95),F=V=>({u0:V.u0-.14,u1:V.u1+.14});f(t.trim,d,0,.2,.05,A.map(F)),f(t.trim,d,.92,.07,.05,R.map(F)),f(S,d,.2,.72,.02,R.map(F)),f(t.trim,d,i-.24,.24,.14),f(t.trim,d,i-.34,.11,.07);let B=d instanceof Di?48:1;for(let V=0;V<B;V++){let W=d.at(d.L*V/B),Z=d.at(d.L*(V+1)/B),ut=.03,tt=e+i-.34,vt=tt-.9;r.quad(t.ao,[[W.x+W.nx*ut,vt,W.z+W.nz*ut],[Z.x+Z.nx*ut,vt,Z.z+Z.nz*ut],[Z.x+Z.nx*ut,tt,Z.z+Z.nz*ut],[W.x+W.nx*ut,tt,W.z+W.nz*ut]],[[0,1],[1,1],[1,.15],[0,.15]],[W.nx,0,W.nz]);let Ut=.85,b=e+.012;r.quad(t.ao,[[W.x,b,W.z],[W.x+W.nx*Ut,b,W.z+W.nz*Ut],[Z.x+Z.nx*Ut,b,Z.z+Z.nz*Ut],[Z.x,b,Z.z]],[[0,0],[0,1],[1,1],[1,0]],[0,1,0])}}function v(d,_,S,A,R,F,B,V=t.trim){let W=Math.cos(S),Z=Math.sin(S),ut=tt=>[d+tt*W,_-tt*Z];for(let tt of[-1,1]){let[vt,Ut]=ut(tt*(A/2+.07));r.box(V,vt,e+(R+F)/2,Ut,.14,F-R,B,S)}r.box(V,d,e+F+.09,_,A+.28,.18,B,S),r.box(V,d,e+F+.21,_,A+.44,.07,B+.1,S),R>.05&&r.box(V,d,e+R-.05,_,A+.36,.1,B+.12,S)}function g(d,_,S,A,R,F,B=2,V=4){let W=Math.cos(S),Z=Math.sin(S);r.add(t.glass,new wn(A,F-R),d,e+(R+F)/2,_,S);for(let ut=0;ut<=B;ut++){let tt=-A/2+A*ut/B;r.box(t.trim,d+tt*W,e+(R+F)/2,_-tt*Z,ut%B?.035:.08,F-R,.05,S)}for(let ut=0;ut<=V;ut++)r.box(t.trim,d,e+R+(F-R)*ut/V,_,A,ut%V?.035:.08,.05,S)}function m(d,_,S,A,R,F,B=1){let V=Math.cos(S),W=Math.sin(S);for(let Z of[-1,1]){let ut=new wn(.42,R+.15,14,5),tt=ut.attributes.position;for(let Ut=0;Ut<tt.count;Ut++){let b=tt.getX(Ut),N=tt.getY(Ut)/(R+.15)+.5,H=1-.45*Math.exp(-(((N-.38)/.16)**2));tt.setZ(Ut,Math.sin(b*44)*.035),tt.setX(Ut,Z*.21+(b-Z*.21)*H)}ut.computeVertexNormals();let vt=Z*(A/2+.1);r.add(F,ut,d+vt*V,e+(R+.15)/2+.02,_-vt*W,S)}r.box(F,d,e+R+.14,_,A+.8,.34,.16,S),r.box(t.gold,d,e+R+.33,_,A+.86,.05,.2,S)}function E(d,_,S,A,R,F,B=!0){let V=Math.cos(A),W=Math.sin(A),Z=(tt,vt)=>[d+tt*V+vt*W,S-tt*W+vt*V],ut=(tt,vt,Ut,b,N,H,X)=>{let[q,At]=Z(vt,b);r.box(tt,q,_+Ut,At,N,H,X,A)};ut(t.fake,0,F/2,0,R,F,.06);for(let tt of[-1,0,1])ut(t.trim,tt*R/2,F/2,.03,tt?.12:.04,F,.1);for(let tt=0;tt<=4;tt++)ut(t.trim,0,F*tt/4,.03,R,tt%4?.04:.12,.1);ut(t.trim,0,-.1,.08,R+.4,.12,.26),B&&(ut(t.trim,0,F+.16,.06,R+.4,.16,.22),ut(t.trim,0,F+.27,.1,R+.6,.07,.34))}let y={v0:0,v1:3},T={v0:.8,v1:3.5};function D(d,_){let S=qn[d],A={n:new rs(d+"-n",d,[S.x0,S.z0],[S.x1,S.z0],i,e,S.both?2:ze),s:new rs(d+"-s",d,[S.x1,S.z1],[S.x0,S.z1],i,e,S.both?2:ze),w:new rs(d+"-w",d,[S.x0,S.z1],[S.x0,S.z0],i,e,S.both?2:ze),e:new rs(d+"-e",d,[S.x1,S.z0],[S.x1,S.z1],i,e,S.both?2:ze)};for(let[R,F,B,V]of _){let W=A[R],Z="ns".includes(R)?W.uOf(F,W.A[1]):W.uOf(W.A[0],F);W.open.push({u0:Z-B/2,u1:Z+B/2,...V})}return ei.push(...Object.values(A)),A}let I=D("hall",[["s",0,2,{v0:0,v1:3.1}],["s",-3.3,1.1,T],["s",3.3,1.1,T],["w",4,1.9,y],["e",4,1.9,y],["n",0,1.9,y]]),L=D("gallery",[["s",-12.3,1.4,T],["s",-7.9,1.4,T],["e",4,1.9,y],["w",-4.8,1.9,y],["n",-13.85,1.5,y]]),G=D("library",[["s",12.3,1.4,T],["s",7.9,1.4,T],["w",4,1.9,y],["e",.05,1.9,y],["n",13.4,1.5,y]]),Y=qn.oval,M=new Di("oval","oval",Y.cx,Y.cz,Y.a,Y.b,i);ei.push(M);let P=M.L/2,lt={v0:.35,v1:3.6};M.open.push({u0:0,u1:.96,...y},{u0:M.L-.96,u1:M.L,...y});let ht=[P-2.35,P,P+2.35];for(let d of ht)M.open.push({u0:d-.62,u1:d+.62,...lt});let z=D("big",[["e",-4.8,1.9,y],["s",-23,1.9,y]]),rt=D("cab",[["n",-23,1.9,y],...[-19,-23,-27].map(d=>["s",d,1.4,T])]),K=D("dining",[["w",.05,1.9,y],["n",18.6,1.9,y],...[19,23,27].map(d=>["s",d,1.4,T])]),ct=D("cinema",[["s",18.6,1.9,y]]);r=o;for(let d of Object.values(z))x(d,t.wallBig);for(let d of Object.values(rt))x(d,t.wallCab,t.wood);r=a;for(let d of Object.values(K))x(d,t.wallDining);for(let d of Object.values(ct))x(d,t.wallCinema,t.wood);r=s.low;for(let d of Object.values(I))x(d,t.wallHall);for(let d of Object.values(L))x(d,t.wallGallery);for(let d of Object.values(G))x(d,t.wallLibrary,t.wood);x(M,t.wallOval),r=s.st,i=9.1;let at=D("stairs",[["s",-13.85,1.5,y],["s",-7.7,1.5,{v0:5.1,v1:8.1}],["n",-10.8,2.2,{v0:3.7,v1:7.9}]]);for(let d of Object.values(at))x(d,t.wallHall);i=ss,r=s.gd;let ot={v0:.5,v1:4},Mt=D("garden",[["s",13.4,1.5,y],...[8.3,10.8,13.3].map(d=>["n",d,1.8,ot]),...[-11.2,-14.7].flatMap(d=>[["e",d,2,ot],["w",d,2,ot]])]);for(let d of Object.values(Mt))x(d,t.wallGarden);h(!0),r=s.up;let xt={v0:.8,v1:3},zt=D("uhall",[["s",0,1.6,y],["s",-3.3,1.1,xt],["s",3.3,1.1,xt],["w",4,1.9,y],["e",4,1.9,y],["n",0,1.9,y]]),ie=D("ugal",[["s",-12.3,1.3,xt],["s",-7.9,1.3,xt],["e",4,1.9,y],["n",-7.7,1.5,y]]),j=D("ubed",[["s",12.3,1.3,xt],["s",7.9,1.3,xt],["w",4,1.9,y]]),mt=new Di("uoval","uoval",Y.cx,Y.cz,Y.a,Y.b,i,e,1);ei.push(mt),mt.open.push({u0:0,u1:.96,...y},{u0:M.L-.96,u1:M.L,...y});for(let d of ht)mt.open.push({u0:d-.62,u1:d+.62,v0:.5,v1:3});for(let d of Object.values(zt))x(d,t.wallHall);for(let d of Object.values(ie))x(d,t.wallUp);for(let d of Object.values(j))x(d,t.wallBed);x(mt,t.wallYellow),h(!1),r=s.low;for(let d of ei){for(let _ of d.open)d.block.push({u0:_.u0-(_.v0>.1&&d.room!=="hall"?.5:.3),u1:_.u1+(_.v0>.1&&d.room!=="hall"?.5:.3),v0:_.v0-.2,v1:_.v1+.45});for(ze of d.lv===2?[0,1]:[d.lv]){let _=d instanceof Di?48:1,S=d.open.filter(R=>d.lv===2&&ze?R.v0===5.1:R.v0<.1),A=[0,d.L,...S.flatMap(R=>[R.u0,R.u1])];for(let R=1;R<_;R++)A.push(d.L*R/_);A=A.sort((R,F)=>R-F);for(let R=0;R+1<A.length;R++){let F=(A[R]+A[R+1])/2;if(A[R+1]-A[R]<.001||S.some(W=>F>W.u0&&F<W.u1))continue;let B=d.at(A[R]),V=d.at(A[R+1]);re(B.x,B.z,V.x,V.z)}}}ze=0,v(0,8.25,0,2,0,3.1,.6),v(-5,4,Math.PI/2,1.9,0,3,.6),v(5,4,Math.PI/2,1.9,0,3,.6),v(0,-.31,0,1.9,0,3,.82),v(-15.5,-4.8,Math.PI/2,1.9,0,3,1.1),v(15.5,.05,Math.PI/2,1.9,0,3,1.1),v(-23,1.25,0,1.9,0,3,.6),v(18.6,-2,0,1.9,0,3,.6),v(-13.85,-8.5,0,1.5,0,3,1.1),v(13.4,-8.5,0,1.5,0,3,1.1);for(let[d,_]of[[-13.85,0],[13.4,0],[-7.7,1]])for(let S of[-.75,.75])ze=_,re(d+S,-8,d+S,-9);ze=0;for(let d of[-1,1])re(d,8,d,8.5),re(d*5.25,3.05,d*4.75,3.05),re(d*5.25,4.95,d*4.75,4.95),re(d*.95,0,d*.95,-.65),re(-15,-4.8+d*.95,-16,-4.8+d*.95),re(15,.05+d*.95,16,.05+d*.95),re(-23+d*.95,1,-23+d*.95,1.5),re(18.6+d*.95,-1.75,18.6+d*.95,-2.25);for(let[d,_,S,A]of[[-1,1,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-16,-15,-5.75,-3.85],[15,16,-.9,1],[-23.95,-22.05,1,1.5],[17.65,19.55,-2.25,-1.75],[-14.6,-13.1,-9,-8],[12.65,14.15,-9,-8]])r.floor(t.stone,d,_,S,A,e);for(let[d,_]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.4],[-7.9,1.4],[12.3,1.4],[7.9,1.4],...[-27,-23,-19,19,23,27].map(S=>[S,1.4])])v(d,8.25,0,_,T.v0,T.v1,.58),g(d,8.3,0,_,T.v0,T.v1),Math.abs(d)>5&&m(d,7.86,0,_,T.v1,d<-15?t.curtainRed:d<0||d>15?t.curtain:t.curtainRed);for(let d of ht){let _=M.at(d),S=Math.atan2(_.nx,_.nz);v(_.x-_.nx*.22,_.z-_.nz*.22,S,1.24,lt.v0,lt.v1,.56),g(_.x-_.nx*.24,_.z-_.nz*.24,S,1.24,lt.v0,lt.v1),m(_.x+_.nx*.16,_.z+_.nz*.16,S,1.24,lt.v1,t.curtain)}{r=s.up,h(!0),v(0,8.25,0,1.6,0,3,.6),v(-5,4,Math.PI/2,1.9,0,3,.6),v(5,4,Math.PI/2,1.9,0,3,.6),v(0,-.31,0,1.9,0,3,.82),v(-7.7,-8.5,0,1.5,0,3,1.1);for(let[d,_,S,A]of[[-.8,.8,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-8.45,-6.95,-9,-8]])r.floor(t.stone,d,_,S,A,e);for(let d of[-1,1])re(d*.8,8,d*.8,8.5),re(d*5.25,3.05,d*4.75,3.05),re(d*5.25,4.95,d*4.75,4.95),re(d*.95,0,d*.95,-.65);for(let[d,_]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.3],[-7.9,1.3],[12.3,1.3],[7.9,1.3]])v(d,8.25,0,_,.8,3,.58),g(d,8.3,0,_,.8,3,2,3),Math.abs(d)>5&&m(d,7.86,0,_,3,d<0?t.curtain:t.curtainBlue);for(let d of ht){let _=mt.at(d),S=Math.atan2(_.nx,_.nz);v(_.x-_.nx*.22,_.z-_.nz*.22,S,1.24,.5,3,.56),g(_.x-_.nx*.24,_.z-_.nz*.24,S,1.24,.5,3,2,3),m(_.x+_.nx*.16,_.z+_.nz*.16,S,1.24,3,t.curtain)}h(!1),r=s.st,v(-10.8,-17.25,0,2.2,3.7,7.9,.58),g(-10.8,-17.3,0,2.2,3.7,7.9,3,5),r=s.gd;for(let d of[8.3,10.8,13.3])v(d,-17.25,0,1.8,.5,4,.58),g(d,-17.3,0,1.8,.5,4,2,4);for(let d of[-11.2,-14.7])for(let _ of[6.35,15.25])v(_,d,Math.PI/2,2,.5,4,.58),g(_,d,Math.PI/2,2,.5,4,2,4);r=s.low}for(let d of[-1,1])r.slab(t.wood,d*1.02,e,7.45,.07,3.05,.95),r.ball(t.gold,d*.95,e+1.1,7.1,.05,8);let yt=qn;r.floor(t.marble,yt.hall.x0,yt.hall.x1,0,8,e),r.floor(t.parquet,yt.gallery.x0,yt.gallery.x1,-8,8,e),r.floor(t.parquet,yt.library.x0,yt.library.x1,-8,8,e),r=o;for(let d of["big","cab"])r.floor(t.parquet,yt[d].x0,yt[d].x1,yt[d].z0,yt[d].z1,e);r=a,r.floor(t.parquet,16,30,-1.75,8,e),r.floor(t.carpetDark,16,30,-8,-2.25,e);for(let d of["big","cab","dining","cinema"])r=d==="big"||d==="cab"?o:a,r.floor(t.ceil,yt[d].x0,yt[d].x1,yt[d].z0,yt[d].z1,e+i,!1);r=s.low;for(let d of["hall","gallery","library"])r.floor(t.ceil,yt[d].x0,yt[d].x1,yt[d].z0,yt[d].z1,e+i,!1);h(!0),r=s.up;for(let[d,_]of[["uhall",t.parquet],["ugal",t.parquet],["ubed",t.carpetBed]])r.floor(_,yt[d].x0,yt[d].x1,yt[d].z0,yt[d].z1,e),r.floor(t.ceil,yt[d].x0,yt[d].x1,yt[d].z0,yt[d].z1,e+i,!1);h(!1),r=s.st,r.floor(t.marble,-15,-6.6,-17,-9,Ct),r.floor(t.ceil,-15,-6.6,-17,-9,Ct+9.1,!1),r=s.gd,r.floor(t.tile,6.6,15,-17,-9,Ct),r.floor(t.ceil,6.6,15,-17,-9,Ct+ss,!1),r.floor(t.sky,7.8,13.8,-15.8,-10.2,Ct+ss-.05,!1);for(let d=0;d<=6;d++)r.box(t.trim,7.8+d,Ct+ss-.07,-13,.07,.1,5.7);for(let d of[-15.8,-13,-10.2])r.box(t.trim,10.8,Ct+ss-.07,d,6.1,.1,.07);r=s.low;let Xt=(d,_,S,A,R)=>{let F=new Qi(1,64);if(R){let B=F.attributes.position,V=F.attributes.uv;for(let W=0;W<B.count;W++)V.setXY(W,B.getX(W)*Y.a*S,B.getY(W)*Y.b*S)}F.scale(Y.a*S,Y.b*S,1),F.rotateX(A?-Math.PI/2:Math.PI/2),r.add(d,F,Y.cx,_,Y.cz)};Xt(t.parquet,e,1,!0,!0),Xt(t.ceil,e+i,1,!1),Xt(t.carpetOval,e+.015,.74,!0);{let d=new es(1,.02,6,64);d.scale(Y.a*.62,Y.b*.62,2),d.rotateX(Math.PI/2),r.add(t.trim,d,Y.cx,e+i-.02,Y.cz)}h(!0),r=s.up,Xt(t.parquet,e,1,!0,!0),Xt(t.ceil,e+i,1,!1),Xt(t.carpetOval,e+.015,.62,!0),h(!1),r=s.low,r.slab(t.redEdge,0,e,4,1.8,.012,7.7),r.slab(t.red,0,e,4,1.62,.02,7.7);let Ot=(d,_,S=1)=>{let A=e+i-1.5*Math.min(1,S);r.cyl(t.gold,d,A,_,.02,.02,1.5,6),r.cyl(t.gold,d,e+i-.06,_,.16,.2,.06,16),r.ball(t.gold,d,A,_,.11*S,12);for(let[R,F,B]of[[.62*S,10,-.08],[.36*S,6,.28]]){let V=new es(R,.022,6,36);V.rotateX(Math.PI/2),r.add(t.gold,V,d,A+B,_);for(let W=0;W<F;W++){let Z=W/F*2*Math.PI,ut=d+Math.cos(Z)*R,tt=_+Math.sin(Z)*R;r.cyl(t.trim,ut,A+B,tt,.02,.02,.12,6),r.ball(t.bulb,ut,A+B+.16,tt,.042,8),W%2===0&&r.box(t.gold,d+Math.cos(Z)*R/2,A+B,_+Math.sin(Z)*R/2,R,.016,.016,-Z)}}};Ot(0,4),Ot(0,-5.2),Ot(10.1,1),r.floor(t.sky,-11.7,-8.55,-5.6,5.6,e+i-.05,!1);for(let d=0;d<=7;d++)r.box(t.trim,-10.125,e+i-.07,-5.6+11.2*d/7,3.3,.1,d%7?.06:.16);for(let d of[-11.7,-10.125,-8.55])r.box(t.trim,d,e+i-.07,0,d===-10.125?.06:.16,.1,11.3);let Et=(d,_,S,A,R,F,B,V=0,W=.05)=>r.add(d,new wa(R,F,B,2,W),_,S+F/2,A,V),Ht=(d,_,S,A,R=0)=>{let F=new wn(S,A);F.rotateX(-Math.PI/2),r.add(t.shade,F,d,e+.028,_,R)},Lt=(d,_,S,A)=>gi.push([d-S/2,d+S/2,_-A/2,_+A/2]),U=(d,_,S,A,R,F,B=.06)=>{for(let V of[-1,1])for(let W of[-1,1])r.slab(d,_+V*(A/2-B/2),e,S+W*(R/2-B/2),B,F,B)};for(let d of[-3.6,1]){Ht(-10.1,d,1.3,2.7),Et(t.leather,-10.1,e+.36,d,.72,.14,2),U(t.wood,-10.1,d,.64,1.9,.37),Lt(-10.1,d,.7,2);for(let _ of[-.5,.5])xn(-10.1,d+_,null,.5,[-11.1,d+_])}for(let d of[-1,1]){let _=d*4.42,S=1.5;Ht(_,S,1,1.9),r.slab(t.stone,_,e+.82,S,.5,.05,1.35),r.slab(t.gold,_,e+.74,S,.42,.08,1.25),U(t.gold,_,S,.42,1.25,.76,.05),Lt(_,S,.5,1.35),r.cyl(t.trim,_,e+.87,S,.08,.15,.3,14);for(let A=0;A<26;A++){let R=l()*6.28,F=l()*.24;r.ball(A%3?t.leaf2:t.flower,_+Math.cos(R)*F,e+1.24+l()*.26,S+Math.sin(R)*F,.05+l()*.035,6)}}let pt=(d,_)=>{Ht(d,_,1,1),r.cyl(t.pot,d,e,_,.2,.28,.46,14);for(let S=0;S<16;S++){let A=S*2.4,R=.1+l()*.34;r.ball(S%2?t.leaf:t.leaf2,d+Math.cos(A)*R,e+.75+l()*.95,_+Math.sin(A)*R,.17+l()*.09,7)}Fe.push([d,_,.32])};pt(-14.4,7.3),pt(-5.85,-7.4),pt(4.2,7.3),pt(-4.2,7.3);{Ht(0,-9.6,2.9,1.9),r.slab(t.wood,0,e+.74,-9.6,2.15,.07,1.12);for(let _ of[-1,1]){r.slab(t.wood,_*.76,e,-9.6,.56,.74,1);for(let S of[0,1,2])_>0&&S===2||(r.slab(t.wood,_*.76,e+.08+S*.21,-9.6-.5,.46,.18,.04),r.ball(t.gold,_*.76,e+.17+S*.21,-9.6-.53,.02,6))}r.slab(t.wood,0,e+.08,-9.6+.42,1,.66,.06);for(let _ of[-.72,0,.72])r.slab(t.gold,_,e+.14,-9.6+(_?.505:.455),_?.4:.7,.46,.012),r.slab(t.wood,_,e+.16,-9.6+(_?.51:.46),_?.36:.66,.42,.014);Lt(0,-9.6,2.15,1.12),r.slab(t.leather,0,e+.81,-9.6-.05,.8,.008,.5),r.slab(t.paper,.06,e+.82,-9.6-.06,.24,.006,.32,.1),r.slab(t.navy,-.72,e+.81,-9.6,.2,.05,.28,.2),r.slab(t.red,-.72,e+.86,-9.6,.18,.04,.26,.05),r.cyl(t.gold,.8,e+.81,-9.6+.1,.09,.02,.3,12),r.cyl(t.green,.8,e+1.1,-9.6+.1,.19,.1,.16,16),Ht(0,-9.6-1.15,1.2,1.2),Et(t.leather,0,e+.42,-9.6-1.1,.66,.14,.62),Et(t.leather,0,e+.5,-9.6-1.42,.64,.85,.14);for(let _ of[-1,1])Et(t.leather,_*.34,e+.5,-9.6-1.1,.09,.24,.5,0,.03);r.cyl(t.dark,0,e+.06,-9.6-1.1,.05,.05,.38,8),r.cyl(t.dark,0,e,-9.6-1.1,.32,.28,.06,10),Fe.push([0,-9.6-1.1,.38]),xn(0,-9.6-1.05,Math.PI,.56,[.95,-9.6-1.25]);for(let _ of[-1,1]){let S=_*1.75,A=-5.6;Ht(S,A,1.5,2.9),Et(t.sofa,S,e+.1,A,.92,.34,2.15),Et(t.sofa,S+_*.36,e+.3,A,.24,.56,2.15);for(let R of[-1,1])Et(t.sofa,S,e+.2,A+R*1,.9,.44,.2),Et(t.sofa,S-_*.06,e+.4,A+R*.46,.64,.14,.88),Et(t.cushion,S+_*.14,e+.52,A+R*.7,.14,.36,.36);Lt(S,A,.95,2.2);for(let R of[-.46,.46])xn(S-_*.08,A+R,_*Math.PI/2,.54,[S-_*.82,A+R])}Ht(0,-5.6,1.4,1.9),r.slab(t.wood,0,e+.4,-5.6,.85,.05,1.35),U(t.wood,0,-5.6,.78,1.26,.4),r.cyl(t.trim,0,e+.45,-5.6,.14,.2,.08,16);for(let _=0;_<9;_++)r.ball(t.flower2,(l()-.5)*.26,e+.56+l()*.05,-5.6+(l()-.5)*.26,.055,7);Lt(0,-5.6,.85,1.35)}let it=(d,_,S,A,R=!0)=>{let F=Math.cos(S),B=Math.sin(S),V=(Z,ut,tt,vt,Ut,b,N)=>r.slab(Z,d+ut*F+vt*B,e+tt,_-ut*B+vt*F,Ut,b,N,S);V(A,0,.42,0,.48,.07,.46),V(t.wood,0,.38,0,.5,.05,.48),V(A,0,.56,.215,.4,.46,.05);for(let Z of[-1,1])V(t.wood,Z*.22,0,.22,.045,1.08,.045),V(t.wood,Z*.22,0,-.2,.045,.4,.045);V(t.wood,0,1.04,.22,.5,.07,.05),Fe.push([d,_,.24]);let W=R?1:-1;xn(d,_,S,.49,[d+B*.8*W,_+F*.8*W])};r=o;{Ot(-19.6,-3.5,1.15),Ot(-26.4,-3.5,1.15);let d=new wn(6.4,9.6);d.rotateX(-Math.PI/2),d.rotateY(Math.PI/2),r.add(t.rug,d,-23,e+.014,-3.5);for(let F of[-20.4,-25.6]){Ht(F,-3.5,1.3,2.7),Et(t.cushion,F,e+.36,-3.5,.72,.14,2),U(t.gold,F,-3.5,.64,1.9,.37),Lt(F,-3.5,.7,2);for(let B of[-.5,.5])xn(F,-3.5+B,null,.5,[F+(F<-23?.95:-.95),-3.5+B])}let _=-28,S=-6.1,A=new js;A.moveTo(-.75,.75),A.lineTo(.75,.75),A.lineTo(.75,-.1),A.bezierCurveTo(.75,-.7,.15,-.55,.05,-1.1),A.bezierCurveTo(-.05,-1.45,-.75,-1.4,-.75,-.9),A.closePath();let R=new kr(A,{depth:.28,bevelEnabled:!1,curveSegments:10});R.rotateX(Math.PI/2),r.add(t.dark,R,_,e+1,S,0),Ht(_,S,2.4,3);for(let[F,B]of[[-.62,.6],[.62,.6],[-.4,-1]])r.cyl(t.dark,_+F,e,S+B,.04,.06,.74,8);r.slab(t.dark,_,e+.78,S+.86,1.5,.1,.26),r.slab(t.paper,_,e+.88,S+.87,1.3,.015,.2);for(let F=0;F<24;F++)[2,6,9,13,16,20].includes(F)||r.slab(t.dark,_-.62+F*.054,e+.892,S+.82,.022,.014,.11);r.slab(t.paper,_,e+1.02,S+.45,.5,.3,.02),r.slab(t.leather,_,e+.44,S+1.5,.8,.08,.36),U(t.dark,_,S+1.5,.74,.3,.44,.05),Lt(_,S-.15,1.55,2.2),Fe.push([_,S+1.5,.26]),xn(_,S+1.5,0,.5,[_,S+2.35]),pt(-29.4,.4),pt(-16.6,.4),pt(-16.6,-7.4)}{Ot(-23,4.75,1.1);let d=-23,_=4.75;Ht(d,_,8.4,3.2);let S=new _n(1,1,.08,40);S.scale(3.6,1,.95),r.add(t.wood,S,d,e+.76,_);let A=new _n(1,1,.03,40);A.scale(3.45,1,.82),r.add(t.leather,A,d,e+.805,_);for(let R of[-1.9,0,1.9])r.slab(t.wood,d+R,e,_,.5,.72,.7);for(let[R,F]of[[-3,.5],[-2,.72],[-1,.85],[0,.88],[1,.85],[2,.72],[3,.5]])gi.push([d+R-.5,d+R+.5,_-F,_+F]);for(let R of[-2.4,-1.2,0,1.2,2.4])for(let F of[-1,1])it(d+R,_+F*(1.28-Math.abs(R)*.09),F>0?0:Math.PI,t.leather),r.slab(t.paper,d+R,e+.82,_+F*.5,.22,.006,.3);it(d-4.05,_,-Math.PI/2,t.red),it(d+4.05,_,Math.PI/2,t.red);for(let R of[-1.7,1.7])r.cyl(t.gold,d+R,e+.82,_,.09,.02,.3,12),r.cyl(t.green,d+R,e+1.1,_,.19,.1,.16,14);pt(-29.4,7.3),pt(-16.6,2.1)}r=a;{Ot(19.6,3.1),Ot(26.4,3.1);let d=23,_=3.4,S=new wn(4.6,10.6);S.rotateX(-Math.PI/2),S.rotateY(Math.PI/2),r.add(t.rug,S,d,e+.014,_),Ht(d,_,9,2.6),r.slab(t.trim,d,e+.3,_,7.4,.44,1.36),r.slab(t.trim,d,e+.74,_,7.5,.04,1.46),U(t.wood,d,_,7.1,1.1,.4,.1),Lt(d,_,7.5,1.46);for(let A of[-3,-1.8,-.6,.6,1.8,3])for(let R of[-1,1])it(d+A,_+R*1.12,R>0?0:Math.PI,t.curtainRed),r.cyl(t.paper,d+A,e+.78,_+R*.5,.12,.14,.015,16),r.cyl(t.gold,d+A+.2,e+.78,_+R*.3,.035,.045,.13,8);it(d-4.15,_,-Math.PI/2,t.curtainRed),it(d+4.15,_,Math.PI/2,t.curtainRed);for(let A of[-2.4,0,2.4]){r.cyl(t.gold,d+A,e+.78,_,.08,.025,.34,10);for(let R of[-.14,0,.14])r.cyl(t.trim,d+A+R,e+1.12,_,.014,.014,.16,6),r.ball(t.bulb,d+A+R,e+1.3,_,.024,6);if(r.box(t.gold,d+A,e+1.12,_,.32,.02,.03),A)for(let R=0;R<8;R++)r.ball(R%2?t.flower2:t.leaf2,d+A-1.2*Math.sign(A)+(l()-.5)*.3,e+.88+l()*.1,_+(l()-.5)*.3,.07,6)}pt(29.4,7.3),pt(16.6,7.3),pt(29.4,-1.1)}{let d=ct.e,_=d.L/2,S=d.at(_-2.35),A=d.at(_+2.35),R=Z=>[Z.x+Z.nx*.006,Z.z+Z.nz*.006],[F,B]=R(S),[V,W]=R(A);r.quad(t.paper,[[F,e+1.05,B],[V,e+1.05,W],[V,e+4,W],[F,e+4,B]]);for(let Z of[20.6,22.9,25.2])for(let ut of[-1.65,-.55,.55,1.65]){let tt=-5.12+ut;r.slab(t.red,Z,e+.16,tt,.66,.3,.74),r.slab(t.red,Z-.32,e+.3,tt,.16,.8,.74);for(let vt of[-1,1])r.slab(t.dark,Z-.02,e+.1,tt+vt*.46,.7,.56,.12);xn(Z+.02,tt,-Math.PI/2,.48,[Z+.85,tt])}for(let Z of[20.6,22.9,25.2])Lt(Z-.05,-5.12,.85,4.5),Ht(Z,-5.12,1.6,5.4);for(let Z of[19,27.4])for(let ut of[-7.9,-2.35]){let tt=ut<-5?1:-1;Z<20&&tt<0||(r.box(t.gold,Z,e+2.5,ut+tt*.06,.16,.34,.1),r.ball(t.bulb,Z,e+2.76,ut+tt*.12,.07,10))}}r=s.low;let St=[],ft,Bt=["#6d2a26","#274336","#2b3b58","#7a5a2c","#3c2a22","#8b7a5a","#4b2f49","#a08a5c","#5a2020","#1f3a40"];function Dt(d,_,S,A){let R=Math.cos(A),F=Math.sin(A),B=(vt,Ut)=>[d+vt*R+Ut*F,_-vt*F+Ut*R],V=.4,W=3.25,Z=(vt,Ut,b,N,H,X,q)=>{let[At,Gt]=B(Ut,N);r.slab(vt,At,e+b,Gt,H,X,q,A)};Z(t.wood,0,0,.03,S,W,.05);for(let vt of[-1,1])Z(t.wood,vt*(S/2-.03),0,V/2,.07,W,V);Z(t.wood,0,W,V/2,S+.1,.12,V+.1),Z(t.wood,0,0,V/2,S,.5,V+.04);for(let vt=0;vt<7;vt++){let Ut=.52+vt*.39;Z(t.wood,0,Ut-.02,V/2,S-.1,.03,V-.02);let b=-S/2+.09;for(;b<S/2-.11;){let N=.028+l()*.034,H=.22+l()*.1;if(l()<.05){b+=.09;continue}let[X,q]=B(b+N/2,V-.13);St.push([X,e+Ut+.012+H/2,q,N*.94,H,.2,A,Bt[l()*Bt.length|0]]),b+=N}}let[ut,tt]=[B(-S/2,0),B(S/2,V+.03)];gi.push([Math.min(ut[0],tt[0]),Math.max(ut[0],tt[0]),Math.min(ut[1],tt[1]),Math.max(ut[1],tt[1])])}for(let d of[-6.35,-3.15,3.25,6.1])Dt(15,d,d>6?2.45:3.15,-Math.PI/2);G.e.block.push({u0:0,u1:G.e.L,v0:0,v1:3.5}),Dt(6.95,-8,2.9,0);{let d=G.n.uOf(6.95,-8);G.n.block.push({u0:d-1.6,u1:d+1.6,v0:0,v1:3.5})}Dt(11.88,-8,.95,0);{let d=G.n.uOf(11.88,-8);G.n.block.push({u0:d-.55,u1:d+.55,v0:0,v1:3.5})}{for(let A of[-1,1])r.slab(t.trim,10+A*.82,e,-8+.2,.34,1.2,.4);r.slab(t.trim,10,e+1.02,-8+.2,1.98,.24,.4),r.slab(t.stone,10,e+1.26,-8+.24,2.2,.07,.52),r.slab(t.dark,10,e,-8+.03,1.32,1.04,.05),r.slab(t.stone,10,e,-8+.5,2.1,.04,1);for(let[A,R]of[[-.12,.3],[.14,-.25],[0,.05]]){let F=new _n(.055,.055,.7,8);F.rotateZ(Math.PI/2),r.add(t.trunk,F,10+A,e+.1+Math.abs(R)*.3,-8+.2,R)}for(let A=0;A<7;A++)r.add(t.fire,new Ks(.05+l()*.05,.2+l()*.22,6),10+(l()-.5)*.5,e+.3,-8+.18);r.cyl(t.gold,10-.85,e+1.33,-8+.25,.06,.02,.26,10),r.cyl(t.trim,10-.85,e+1.59,-8+.25,.018,.018,.16,6),r.cyl(t.gold,10+.85,e+1.33,-8+.25,.06,.02,.26,10),r.cyl(t.trim,10+.85,e+1.59,-8+.25,.018,.018,.16,6),gi.push([10-1.1,10+1.1,-8,-8+.55]);let S=G.n.uOf(10,-8);G.n.block.push({u0:S-1.15,u1:S+1.15,v0:0,v1:1.5})}{let d=new wn(4.2,6.2);d.rotateX(-Math.PI/2),r.add(t.rug,d,10.1,e+.014,-2.2);for(let _ of[-1,1]){let S=10.1+_*1.35,A=-4.6,R=-_*.5;Ht(S,A,1.5,1.5);let F=Math.cos(R),B=Math.sin(R),V=(Z,ut)=>[S+Z*F+ut*B,A-Z*B+ut*F],W=(Z,ut,tt,vt,Ut,b)=>{let[N,H]=V(Z,ut);Et(t.leather,N,e+tt,H,vt,Ut,b,R,.06)};W(0,0,.14,.8,.3,.8),W(0,.36,.3,.8,.75,.18),W(-.36,0,.3,.16,.36,.78),W(.36,0,.3,.16,.36,.78),Fe.push([S,A,.5]),xn(S,A,R,.46)}Ht(10.1,-.6,2.8,1.8),r.slab(t.wood,10.1,e+.73,-.6,2.1,.06,1.05),U(t.wood,10.1,-.6,1.95,.92,.73,.09),Lt(10.1,-.6,2.1,1.05),r.slab(t.navy,9.6,e+.79,-.6,.26,.06,.34,.3),r.slab(t.red,9.62,e+.85,-.6,.24,.05,.32,.1),r.slab(t.paper,10.2,e+.79,-.55,.42,.02,.3,-.1),r.cyl(t.gold,10.9,e+.79,-.6,.09,.02,.3,12),r.cyl(t.green,10.9,e+1.08,-.6,.19,.1,.16,16),r.cyl(t.wood,7.4,e,-4.9,.26,.05,.5,12);{let _=new es(.42,.025,6,32);_.rotateX(Math.PI/2),r.add(t.wood,_,7.4,e+.86,-4.9)}for(let _ of[0,1,2])r.cyl(t.wood,7.4+Math.cos(_*2.09)*.4,e,-4.9+Math.sin(_*2.09)*.4,.02,.02,.86,6);r.ball(t.globe,7.4,e+.88,-4.9,.36,26),Ht(7.4,-4.9,1.3,1.3),Fe.push([7.4,-4.9,.44])}{let d=new aa(new Sn(1,1,1),new Li,St.length),_=new pe,S=new Cn,A=new Mn,R=new he;St.forEach((F,B)=>{A.set(0,F[6],0),_.compose(new O(F[0],F[1],F[2]),S.setFromEuler(A),new O(F[3],F[4],F[5])),d.setMatrixAt(B,_),d.setColorAt(B,R.set(F[7]))}),d.computeBoundingSphere(),ft=d}let Wt=(d,_,S,A,R=.72,F=t.wood)=>{Ht(d,_,S+.6,A+.6),r.slab(F,d,e+R-.05,_,S,.05,A),U(F,d,_,S-.1,A-.1,R-.05),Lt(d,_,S,A)},oe=(d,_,S,A=t.flower,R=t.flower2)=>{r.cyl(t.trim,d,_,S,.07,.11,.24,12);for(let F=0;F<14;F++){let B=l()*6.28,V=l()*.17;r.ball(F%3?F%2?A:R:t.leaf2,d+Math.cos(B)*V,_+.32+l()*.18,S+Math.sin(B)*V,.045+l()*.025,6)}},C=(d,_,S,A,R,F=t.cushion)=>{let B=Math.cos(S),V=Math.sin(S),W=(tt,vt,Ut,b,N,H,X,q=.05)=>Et(tt,d+vt*B+Ut*V,e+b,_-vt*V+Ut*B,N,H,X,S,q);Ht(d,_,A+.7,1.6,S),W(R,0,0,.1,A,.34,.9),W(R,0,.36,.3,A,.56,.22);for(let tt of[-1,1])W(R,tt*(A/2-.08),0,.2,.2,.44,.9),W(R,tt*A*.23,-.05,.4,A*.42,.14,.62),W(F,tt*A*.34,.16,.52,.34,.34,.13);let Z=Math.abs(B)*A/2+Math.abs(V)*.45,ut=Math.abs(V)*A/2+Math.abs(B)*.45;Lt(d,_,Z*2,ut*2);for(let tt of[-1,1]){let vt=d+tt*A*.23*B,Ut=_-tt*A*.23*V;xn(vt,Ut,S,.54,[vt-V*.95,Ut-B*.95])}},w=(d,_,S,A)=>{let R=Math.cos(S),F=Math.sin(S),B=(V,W,Z,ut,tt,vt)=>Et(A,d+V*R+W*F,e+Z,_-V*F+W*R,ut,tt,vt,S,.06);Ht(d,_,1.5,1.5),B(0,0,.14,.8,.3,.8),B(0,.36,.3,.8,.75,.18),B(-.36,0,.3,.16,.36,.78),B(.36,0,.3,.16,.36,.78),Fe.push([d,_,.5]),xn(d,_,S,.46)},Q=(d,_,S,A)=>{let R=new wn(S,A);R.rotateX(-Math.PI/2),r.add(t.rug,R,d,e+.014,_)},st=(d,_)=>{let S=_[0]-d[0],A=_[1]-d[1],R=_[2]-d[2],F=Math.hypot(S,R),B=Math.hypot(F,A);for(let[W,Z,ut]of[[1,.09,t.wood],[.12,.05,t.trim]]){let tt=new Sn(B+.05,W>.5?.07:.05,Z);tt.rotateZ(Math.atan2(A,F)),tt.rotateY(Math.atan2(-R,S)),r.add(ut,tt,(d[0]+_[0])/2,(d[1]+_[1])/2+W,(d[2]+_[2])/2)}let V=Math.round(F/.24);for(let W=1;W<V;W++){let Z=W/V;r.box(t.trim,d[0]+S*Z,d[1]+A*Z+.55,d[2]+R*Z,.035,.9,.035)}for(let W of[d,_])r.slab(t.trim,W[0],W[1],W[2],.13,1.08,.13),r.ball(t.gold,W[0],W[1]+1.15,W[2],.075,10)};{r=s.st;let d=15,_=(Ie.z0-Ie.z1)/d,S=Ie.h/d,A=2.4;for(let F=0;F<d;F++){let B=Ie.z0-_*(F+.5),V=S*(F+1),W=Ie.h+S*(d-F),Z=_+.001;r.slab(t.trim,-13.8,Ct,B,A,V,Z),r.slab(t.red,-13.8,Ct+V,B,1.5,.012,Z),r.slab(t.trim,-7.8,Ct,B,A,W-S*0,Z),r.slab(t.red,-7.8,Ct+W,B,1.5,.012,Z)}r.slab(t.trim,-10.8,Ct,-16,8.4,Ie.h-.02,2),r.floor(t.stone,-15,-6.6,-17,-15,Ct+Ie.h),r.box(t.trim,-10.8,Be-.13,-9.8,8.4,.24,1.6),r.floor(t.stone,-15,-6.6,-10.6,-9,Be);let R=Ct+Ie.h;st([-12.6,Ct,-10.6],[-12.6,R,-15]),st([-12.6,R,-15],[-9,R,-15]),st([-9,R,-15],[-9,Be,-10.6]),st([-9,Be,-10.6],[-15,Be,-10.6]),ze=2,re(-12.6,-10.6,-12.6,-15),re(-9,-10.6,-9,-15),re(-12.6,-15,-9,-15),ze=0,re(-9,-10.6,-6.6,-10.6),ze=1,re(-15,-10.6,-9,-10.6),ze=0,Ht(-10.8,-14,1.6,1.6),r.slab(t.stone,-10.8,Ct,-14.2,.8,.9,.8),oe(-10.8,Ct+.9,-14.2),Lt(-10.8,-14.2,.8,.8);{let F=e;e=Be-.1,Ot(-10.8,-13,1.35),e=F}}{r=s.gd;let d=(_,S,A)=>{Ht(_,S,1.5,1.5),r.cyl(t.pot,_,e,S,.32,.42,.55,14),r.cyl(t.trunk,_,e+.5,S,.07,.05,1.7*A,7);for(let R=0;R<11;R++){let F=R*2.4,B=new Ks(.16,1.25,4);B.scale(1,1,.25),B.translate(0,.62,0),B.rotateX(1.05+R%3*.28),r.add(R%2?t.leaf:t.leaf2,B,_,e+.5+1.7*A,S,F)}Fe.push([_,S,.45])};d(7.5,-16.2,1),d(14.1,-16.2,1.1),d(7.5,-9.9,.9),d(7.4,-13,.8),d(14.2,-13,.9),r.cyl(t.stone,10.8,e,-13,1.25,1.25,.45,28),r.cyl(t.water,10.8,e+.36,-13,1.08,1.08,.12,28),r.cyl(t.stone,10.8,e+.4,-13,.16,.12,.75,12),r.cyl(t.stone,10.8,e+1.1,-13,.15,.5,.12,18),r.cyl(t.water,10.8,e+1.19,-13,.45,.45,.05,18),Fe.push([10.8,-13,1.25]);for(let[_,S,A]of[[10.8,-16.1,Math.PI],[10.6,-9.85,0]]){r.slab(t.wood,_,e+.4,S,1.7,.07,.46);for(let R of[-.7,.7])r.slab(t.dark,_+R,e,S,.07,.4,.4);Lt(_,S,1.7,.46);for(let R of[-.42,.42])xn(_+R,S,A,.48)}for(let[_,S]of[[9.2,-16.4],[12.5,-16.4],[14.4,-14.9],[14.4,-11.3],[7.2,-11.4],[7.2,-14.7]]){r.cyl(t.pot,_,e,S,.16,.22,.3,10);for(let A=0;A<9;A++){let R=A*2.4,F=.05+l()*.2;r.ball(A%3?t.leaf2:A%2?t.flower:t.flower2,_+Math.cos(R)*F,e+.4+l()*.28,S+Math.sin(R)*F,.09+l()*.05,6)}Fe.push([_,S,.25])}}h(!0),r=s.up,Ot(0,4,.95),Q(0,4,3.4,5.4),Ht(0,4,1.7,1.7),r.cyl(t.wood,0,e+.7,4,.62,.62,.05,28),r.cyl(t.wood,0,e,4,.3,.07,.7,12),Fe.push([0,4,.62]),oe(0,e+.75,4,t.flower2,t.flower),C(-3.95,1.45,-Math.PI/2,2,t.navy),C(3.95,1.45,Math.PI/2,2,t.navy),pt(4.25,7.4),pt(-4.25,7.4);{Ot(-10.1,-3.6,.95),Ot(-10.1,3.6,.95);for(let d of[-2.6,1.6]){Ht(-10.1,d,1.3,2.7),Et(t.curtainRed,-10.1,e+.36,d,.72,.14,2),U(t.gold,-10.1,d,.64,1.9,.37),Lt(-10.1,d,.7,2);for(let _ of[-.5,.5])xn(-10.1,d+_,null,.5,[-11.1,d+_])}pt(-14.4,7.3),pt(-14.4,-7.3),pt(-5.9,7.3),pt(-9.5,-7.4)}{Ot(10.1,0,.95),Q(9.6,-1.2,5,7);let d=13.5,_=-4;Ht(d,_,3.6,3.2),r.slab(t.wood,d,e,_,2.5,.34,2.1),Et(t.sofa,d,e+.32,_,2.42,.3,2.02,0,.08),Et(t.curtainBlue,d-.45,e+.36,_,1.5,.3,2.08,0,.07);for(let S of[-.5,.5])Et(t.paper,d+.85,e+.6,_+S,.5,.16,.8,0,.07);r.slab(t.wood,d+1.28,e,_,.1,1.35,2.1);for(let S of[-1.2,1.24])for(let A of[-1.02,1.02])r.slab(t.wood,d+S,e,_+A,.08,2.5,.08);r.slab(t.curtainBlue,d,e+2.46,_,2.62,.1,2.22);for(let S of[-1.08,1.08])r.slab(t.gold,d,e+2.4,_+S,2.6,.06,.04);r.slab(t.gold,d-1.3,e+2.4,_,.04,.06,2.2),Lt(d,_,2.6,2.2),xn(d-.5,_,Math.PI/2,.62,[d-1.75,_]),j.e.block.push({u0:j.e.uOf(15,_-1.2),u1:j.e.uOf(15,_+1.2),v0:0,v1:2.7});for(let S of[-1.65,1.65])Wt(14.6,_+S,.55,.55,.6),r.cyl(t.gold,14.6,e+.6,_+S,.08,.02,.28,10),r.cyl(t.paper,14.6,e+.86,_+S,.16,.1,.2,14);Wt(10.1,6.7,1.7,.75,.74),r.slab(t.paper,10.1,e+.74,6.6,.3,.008,.22,.2),r.cyl(t.gold,10.75,e+.74,6.8,.08,.02,.26,10),r.cyl(t.green,10.75,e+.98,6.8,.17,.09,.15,14),it(10.1,5.95,Math.PI,t.curtainBlue),w(7,-5.6,-2.4,t.cushion),w(7,-2.9,-.75,t.cushion),Wt(6.2,-4.2,.6,.6,.5);{let S=j.n,A=S.uOf(9.8,-8);r.slab(t.wood,9.8,e,-7.7,2.2,2.4,.6);for(let R of[-.55,.55])r.slab(t.trim,9.8+R,e+.1,-7.39,1,2.15,.03),r.ball(t.gold,9.8+R*.12,e+1.2,-7.35,.035,8);gi.push([8.7,10.9,-8,-7.38]),S.block.push({u0:A-1.2,u1:A+1.2,v0:0,v1:2.5})}pt(14.4,7.3),pt(5.95,7.3)}Ot(0,-6,.95),C(-2.6,-6.6,-Math.PI/2,2.1,t.curtain,t.paper),C(2.6,-6.6,Math.PI/2,2.1,t.curtain,t.paper),Ht(0,-6.6,1.7,1.7),r.cyl(t.trim,0,e+.46,-6.6,.6,.6,.04,28),r.cyl(t.gold,0,e,-6.6,.26,.06,.46,12),Fe.push([0,-6.6,.6]),oe(0,e+.5,-6.6,t.flower2,t.paper),w(-1.25,-9.7,Math.PI+.45,t.sofa),w(1.25,-9.7,Math.PI-.45,t.sofa),h(!1),r=s.low,r=s.ext;let J=15.5,nt=8.5,wt=-8.5,Zt=4.86,gt=(d,_,S=[],A=We)=>{let R=new rs("x","x",d,_,1),F=S.map(([B,V,W,Z])=>{let ut=Math.abs(R.d[0])>.5?R.uOf(B,d[1]):R.uOf(d[0],B);return{u0:ut-V/2,u1:ut+V/2,v0:W+Ct,v1:Z+Ct}});u(t.plinth,R,0,Ct,F),u(t.facade,R,Ct,A,F),f(t.trim,R,Ct-.06,.14,.1,F.filter(B=>B.v0<=Ct+.01),0),A===We&&f(t.trim,R,Ct+4.55,.16,.1,[],0),f(t.trim,R,A-.75,.2,.16,[],0),f(t.trim,R,A-.3,.16,.42,[],0),f(t.trim,R,A-.14,.16,.62,[],0);for(let B=.3;B<R.L;B+=.52){let V=R.at(B);r.box(t.trim,V.x+V.nx*.2,A-.39,V.z+V.nz*.2,.2,.16,.26,Math.atan2(V.nx,V.nz))}return R},Pt=[[0,2,0,3.1],...[-12.3,-7.9,7.9,12.3].map(d=>[d,1.4,T.v0,T.v1]),[-3.3,1.1,T.v0,T.v1],[3.3,1.1,T.v0,T.v1],[0,1.6,5.1,8.1],...[-12.3,-7.9,7.9,12.3].map(d=>[d,1.3,5.9,8.1]),[-3.3,1.1,5.9,8.1],[3.3,1.1,5.9,8.1]];gt([-J,nt],[J,nt],Pt),gt([J,nt],[J,wt],[[.05,1.9,0,3]]),gt([-J,wt],[-J,nt],[[-4.8,1.9,0,3]]);for(let d of[-1,1]){let _=d*30.5,S=[19,23,27].map(A=>[d*A,1.4,T.v0,T.v1]);d>0?gt([J,nt],[_,nt],S,c):gt([_,nt],[-J,nt],S,c),d>0?gt([_,nt],[_,wt],[],c):gt([_,wt],[_,nt],[],c),d>0?gt([_,wt],[J,wt],[],c):gt([-J,wt],[_,wt],[],c),r.floor(t.roof,Math.min(d*J,_),Math.max(d*J,_),wt,nt,c+.02);for(let A of[nt-.15,wt+.15])r.box(t.trim,d*23,c+.3,A,15,.5,.24),r.box(t.trim,d*23,c+.58,A,15.1,.1,.36);r.box(t.trim,_-d*.15,c+.3,0,.24,.5,16.8),r.box(t.trim,_-d*.15,c+.58,0,.36,.1,17);for(let A of[19,23,27])E(d*A,Ct+T.v0,wt-.02,Math.PI,1.4,2.7);for(let A of[-5.5,0,5.5])E(_+d*.02,Ct+T.v0,A,d*Math.PI/2,1.4,2.7);re(d*J,nt,_,nt),re(_,nt,_,wt),re(_,wt,d*J,wt),r.slab(t.hedge,d*23,0,9.4,12.4,.7,.9),gi.push(d>0?[16.8,29.2,8.5,9.9]:[-29.2,-16.8,8.5,9.9])}gt([J,wt],[Zt,wt],[[13.4,1.5,0,3]]),gt([-Zt,wt],[-J,wt],[[-13.85,1.5,0,3],[-7.7,1.5,5.1,8.1]]);{gt([-J,-17.5],[-J,wt]),gt([-6.1,-17.5],[-J,-17.5],[[-10.8,2.2,3.7,7.9]]),gt([-6.1,wt],[-6.1,-17.5]),r.floor(t.roof,-J,-6.1,-17.5,wt,We+.02);let _=[-11.2,-14.7].map(S=>[S,2,.5,4]);gt([J,-17.5],[6.1,-17.5],[8.3,10.8,13.3].map(S=>[S,1.8,.5,4]),c),gt([J,wt],[J,-17.5],_,c),gt([6.1,-17.5],[6.1,wt],_,c),r.floor(t.roof,6.1,J,-17.5,wt,c+.02),r.box(t.trim,10.8,c+.3,-17.5+.15,9.4,.5,.24);for(let S of[6.25,J-.15])r.box(t.trim,S,c+.3,-13,.24,.5,9);ze=0,re(-J,-17.5,-J,wt),re(-J,-17.5,-6.1,-17.5),re(-6.1,-17.5,-6.1,wt),re(6.1,-17.5,6.1,wt),re(6.1,-17.5,J,-17.5),re(J,-17.5,J,wt);for(let S of[-9.5,-15.6])E(-6.08,Ct+1,S,Math.PI/2,1.1,2.4);for(let S of[-10.5,-13,-15.5])E(-J-.02,Ct+5.9,S,-Math.PI/2,1.1,2.1)}let Kt=0,bt=0;for(let d=0;d<M.L;d+=.02){let _=M.at(d);_.z-_.nz*.45<wt&&(Kt||(Kt=d),bt=d)}{let d=[...M.open.filter(A=>A.v0>.1).map(A=>({...A,v0:A.v0+Ct,v1:A.v1+Ct})),...mt.open.filter(A=>A.v0>.1).map(A=>({...A,v0:A.v0+Be,v1:A.v1+Be}))];u(t.plinth,M,0,Ct,d,-.45,!0,Kt,bt),u(t.facade,M,Ct,We,d,-.45,!0,Kt,bt);let _=28;for(let A=0;A<_;A++){let R=M.at(Kt+(bt-Kt)*A/_),F=M.at(Kt+(bt-Kt)*(A+1)/_),B=N=>[N.x-N.nx*.45,N.z-N.nz*.45],V=B(R),W=B(F),Z=Math.hypot(W[0]-V[0],W[1]-V[1])+.1,ut=-(R.nx+F.nx)/2,tt=-(R.nz+F.nz)/2,vt=Math.atan2(ut,tt),Ut=(V[0]+W[0])/2,b=(V[1]+W[1])/2;for(let[N,H,X]of[[Ct-.06,.14,.1],[Ct+4.55,.16,.1],[We-.75,.2,.16],[We-.3,.16,.42],[We-.14,.16,.62]])r.box(t.trim,Ut+ut*X/2,N+H/2,b+tt*X/2,Z+X*.12,H,X,vt);r.box(t.trim,Ut-ut*.1,We+.94,b-tt*.1,Z,.14,.3,vt),r.box(t.trim,Ut-ut*.1,We+.1,b-tt*.1,Z,.2,.3,vt);for(let N of[-.25,.25])r.cyl(t.trim,Ut-ut*.1+tt*N*Z,We+.2,b-tt*.1-ut*N*Z,.06,.06,.68,6);A&&re(V[0],V[1],W[0],W[1])}let S=new Qi(1,48);S.scale(Y.a+.4,Y.b+.4,1),S.rotateX(-Math.PI/2),r.add(t.roof,S,Y.cx,We+.02,Y.cz)}for(let d of[7.9,12.3])E(d,Ct+5.95,wt-.02,Math.PI,1.3,2.1);for(let d of[-6,-2,2,6])for(let _ of[-1,1])E(_*(J+.02),Ct+6,d,_*Math.PI/2,1.3,2.1);r.floor(t.roof,-J,J,wt,nt,We+.02);{let d=new _n(.62,1,1.5,4,1);d.rotateY(Math.PI/4),d.scale(1.414,1,1.414),r.add(t.roof,d,0,We+.75,0,0,12.6,1,6.2)}let _e=(d,_,S,A)=>{let R=Math.hypot(S-d,A-_),F=Math.atan2(-(A-_),S-d),B=(d+S)/2,V=(_+A)/2;r.box(t.trim,B,We+.1,V,R,.2,.34,F),r.box(t.trim,B,We+.94,V,R+.1,.14,.34,F);let W=Math.round(R/.36);for(let Z=0;Z<=W;Z++){let ut=Z/W,tt=d+(S-d)*ut,vt=_+(A-_)*ut;Z%8===0?r.slab(t.trim,tt,We+.2,vt,.4,.7,.4):r.cyl(t.trim,tt,We+.2,vt,.075,.055,.68,6)}},kt=.15;_e(-J+kt,nt-kt,-5.9,nt-kt),_e(5.9,nt-kt,J-kt,nt-kt),_e(-J+kt,-17.5+kt,-6.1-kt,-17.5+kt),_e(-6.1-kt,-17.5+kt,-6.1-kt,wt+kt),_e(-J+kt,-17.5+kt,-J+kt,wt+kt),_e(Zt,wt+kt,J-kt,wt+kt),_e(-J+kt,wt+kt,-J+kt,nt-kt),_e(J-kt,wt+kt,J-kt,nt-kt);for(let d of[-10.5,10.5])for(let _ of[-3,3])r.slab(t.facade,d,We+.6,_,1.5,2.3,.8),r.slab(t.trim,d,We+2.9,_,1.7,.15,1);r.box(t.plinth,0,Ct/2-.02,10.5,12,Ct-.04,4),r.floor(t.stone,-6,6,8.5,12.5,Ct);for(let d=0;d<6;d++)r.slab(t.stone,0,0,12.5+(d+1)*.467/2,8,Ct-(d+1)*.15+.15-0,(d+1)*.467);for(let d of[-1,1])r.slab(t.plinth,d*4.35,0,13.6,.7,Ct+.02,2.6),r.slab(t.trim,d*4.35,Ct,13.6,.85,.1,2.75),r.cyl(t.pot,d*4.35,Ct+.1,14.4,.2,.36,.5,14),r.ball(t.hedge,d*4.35,Ct+.85,14.4,.42,12);let Jt=[[0,0],[.6,0],[.6,.12],[.56,.16],[.56,.26],[.5,.32],[.46,.36],[.455,.4],[.45,1.8],[.425,4],[.38,6.45+Ke],[.42,6.5+Ke],[.42,6.56+Ke],[.39,6.6+Ke],[.4,6.7+Ke],[.55,6.95+Ke],[0,6.95+Ke]].map(d=>new _t(...d)),qt=(d,_)=>{r.add(t.trim,new Js(Jt,22),d,Ct+.12,_),r.slab(t.trim,d,Ct,_,1.3,.13,1.3),r.slab(t.trim,d,Ct+7.05+Ke,_,1.12,.15,1.12);for(let S of[-1,1]){let A=new es(.11,.055,6,14);r.add(t.trim,A,d+S*.46,Ct+6.93+Ke,_+.42)}Fe.push([d,_,.55])};for(let d of[-4.95,-1.65,1.65,4.95])qt(d,11.7);for(let d of[-4.95,4.95])r.slab(t.trim,d,Ct,8.62,.9,7.2+Ke,.26),r.slab(t.trim,d,Ct+6.9+Ke,8.65,1.1,.3,.36);r.box(t.trim,0,Ct+7.6+Ke,10.45,11.3,.8,3.9),r.box(t.trim,0,Ct+8.06+Ke,10.5,11.9,.16,4.3),r.box(t.trim,0,Ct+8.2+Ke,10.5,12.3,.14,4.6);for(let d=-5.7;d<=5.71;d+=.52)r.box(t.trim,d,Ct+7.93+Ke,12.5,.2,.13,.3);{let d=Ct+8.27+Ke;((R,F,B,V,W)=>{let Z=new js;Z.moveTo(-R,0),Z.lineTo(R,0),Z.lineTo(0,F),Z.closePath();let ut=new kr(Z,{depth:B,bevelEnabled:!1});r.add(W,ut,0,d,V)})(5.6,1.95,3.8,8.5,t.facade);let S=Math.atan2(2.15,6.15),A=Math.hypot(2.15,6.15)+.12;for(let R of[-1,1]){let F=new Sn(A,.2,4.6);F.rotateZ(-R*S),r.add(t.trim,F,R*3.07,d+1.13,10.5);let B=new Sn(A*.97,.12,.3);B.rotateZ(-R*S),r.add(t.trim,B,R*2.95,d+.96,12.38)}{let R=new _n(.55,.55,.12,28);R.rotateX(Math.PI/2),r.add(t.trim,R,0,d+.82,12.32);let F=new _n(.42,.42,.06,28);F.rotateX(Math.PI/2),r.add(t.fake,F,0,d+.82,12.37)}}{let d=new _n(.13,.22,.5,6);r.cyl(t.dark,0,Ct+4.65,10.2,.012,.012,.25,5),r.add(t.bulb,d,0,Ct+4.35,10.2),r.box(t.dark,0,Ct+4.63,10.2,.36,.06,.36),r.box(t.dark,0,Ct+4.08,10.2,.24,.05,.24)}{r.box(t.trim,0,Be-.12,9.75,11,.24,2.5),r.floor(t.stone,-5.5,5.5,8.5,11,Be+.005);for(let[d,_,S,A]of[[-5.4,10.9,5.4,10.9],[-5.4,8.6,-5.4,10.9],[5.4,8.6,5.4,10.9]]){let R=Math.hypot(S-d,A-_),F=Math.atan2(-(A-_),S-d);r.box(t.trim,(d+S)/2,Be+1,(_+A)/2,R+.1,.08,.12,F),r.box(t.trim,(d+S)/2,Be+.1,(_+A)/2,R,.06,.08,F);let B=Math.round(R/.26);for(let V=0;V<=B;V++)r.box(t.trim,d+(S-d)*V/B,Be+.5,_+(A-_)*V/B,.035,.95,.035)}ze=1,re(-5.4,10.9,5.4,10.9),re(-5.4,8.5,-5.4,10.9),re(5.4,8.5,5.4,10.9),re(-5.4,8.5,-.8,8.5),re(.8,8.5,5.4,8.5),e=Be,it(-3,9.3,Math.PI,t.navy,!1),it(3,9.3,Math.PI,t.navy,!1),e=Ct,ze=0}re(-J,nt,-1,nt),re(1,nt,J,nt),re(-6.1,wt,-Zt,wt),re(Zt,wt,6.1,wt);for(let d of[-1,1])re(d*6,8.5,d*6,12.5),re(d*6,12.5,d*4,12.5),re(d*4,12.5,d*4,15),gi.push(d>0?[4,4.7,12.4,14.9]:[-4.7,-4,12.4,14.9]);let Ft=d=>{r=d>=0?s.front:s.rear},ee=t.gravel;r=s.ext;{let d=new Qi(300,48);d.rotateX(-Math.PI/2);let _=d.attributes.position,S=d.attributes.uv;for(let A=0;A<_.count;A++)S.setXY(A,_.getX(A),_.getZ(A));r.add(t.grass,d,0,0,0)}let se=(d,_,S,A,R,F)=>{let B=new Qi(1,40),V=B.attributes.position,W=B.attributes.uv;for(let Z=0;Z<V.count;Z++)W.setXY(Z,V.getX(Z)*A,V.getY(Z)*R);B.scale(A,R,1),B.rotateX(-Math.PI/2),r.add(d,B,_,F,S)};Ft(1),r.floor(ee,-2.8,2.8,15,74,.02),r.floor(ee,-37,37,15.6,19,.025),se(ee,0,50,9.5,9.5,.03);for(let d of[-1,1])r.floor(ee,d*35-1.5,d*35+1.5,0,16,.02),r.floor(ee,d>0?2.8:-26,d>0?26:-2.8,37,39,.02);Ft(-1);for(let d of[-1,1])r.floor(ee,d*35-1.5,d*35+1.5,-26,0,.02);r.floor(ee,-41.5,36.5,-28,-25,.022),r.floor(ee,-1.5,1.5,-45,-28,.02),r.floor(ee,-41.5,-38.5,-33,-28,.02),r.floor(ee,25.5,28.5,-38,-28,.02);let ve=(d,_)=>{Ft(_),r.cyl(t.dark,d,0,_,.12,.05,2.6,8),r.add(t.bulb,new _n(.17,.11,.36,6),d,2.82,_),r.cyl(t.dark,d,3,_,.22,.02,.16,6),Fe.push([d,_,.15])};for(let d of[-1,1])for(let _ of[19.6,32.6,42,58,66])ve(d*(_>40&&_<60?10.4:3.4),_);for(let[d,_]of[[-33,-23],[33,-23],[-3,-36],[3,-36],[-43,-29],[30,-31]])ve(d,_);let k=(d,_,S)=>{Ft(_);let A=Math.cos(S),R=Math.sin(S),F=(W,Z,ut,tt,vt,Ut,b)=>r.slab(W,d+Z*A+tt*R,ut,_-Z*R+tt*A,vt,Ut,b,S);for(let W of[-.14,.02,.18])F(t.wood,0,.42,W,1.9,.05,.13);for(let W of[.55,.74])F(t.wood,0,W,.27,1.9,.13,.04);for(let W of[-.8,.8])F(t.dark,W,0,0,.07,.42,.46),F(t.dark,W,.4,.3,.06,.5,.04);let B=Math.abs(A)*1.9+Math.abs(R)*.6,V=Math.abs(R)*1.9+Math.abs(A)*.6;Lt(d,_,B,V);for(let W of[-.45,.45])xn(d+W*A,_-W*R,S,.5)};for(let d of[-1,1])k(d*8.2,45.2,d>0?2.1:-2.1),k(d*8.2,54.8,d>0?1.05:-1.05),k(d*4,64,d*Math.PI/2);let It=(d,_,S)=>{Ft(_),r.cyl(t.stone,d,0,_,2.7*S,2.7*S,.5,32),r.cyl(t.water,d,.38,_,2.45*S,2.45*S,.15,32),r.cyl(t.stone,d,.5,_,.3*S,.22*S,.9*S,14),r.cyl(t.stone,d,.45+.9*S,_,.35*S,1*S,.22,24),r.cyl(t.water,d,.6+.9*S,_,.92*S,.92*S,.09,24),Fe.push([d,_,2.7*S])};for(let d of[-1,1])It(d*11.5,26,1),r.cyl(t.stone,d*11.5,1.55,26,.13,.1,.6,10),r.ball(t.stone,d*11.5,2.25,26,.16,10);It(0,50,1.7),r.cyl(t.stone,0,2,50,.3,.2,1,12),r.cyl(t.stone,0,2.9,50,.25,.95,.18,22),r.cyl(t.water,0,3.02,50,.87,.87,.08,22),r.ball(t.gold,0,3.3,50,.3,14);{let d=(_,S,A,R,F,B)=>{for(let V=0;V<9;V++){let W=V/8;r.ball(t.spray,_+Math.cos(R)*F*W,S+B*4*W*(1-W),A+Math.sin(R)*F*W,.05+W*.03,5)}};for(let _=0;_<10;_++)d(0,2.2,50,_*.628,3.4,1.3);for(let _ of[-1,1])for(let S=0;S<6;S++)d(_*11.5,1.6,26,S*1.047,1.8,.8)}for(let d of[-1,1]){r.slab(t.hedge,d*3.4,0,26,.6,.55,12),gi.push(d>0?[3.1,3.7,20,32]:[-3.7,-3.1,20,32]),r.slab(t.hedge,d*10.2,0,9.4,7.6,.7,.9),gi.push(d>0?[6.4,14,8.5,9.9]:[-14,-6.4,8.5,9.9]);for(let _=0;_<22;_++)r.ball(_%2?t.flower:t.flower2,d*(6.7+_*.33),.2+l()*.1,10.15+l()*.22,.13,6)}{Ft(1),r.floor(ee,25,39,31,45,.024);for(let S of[-1,1])for(let A of[-1,1]){let R=32+S*3.7,F=38+A*3.7;r.slab(t.hedge,R,0,F,4.6,.32,4.6),Lt(R,F,4.6,4.6);for(let B=0;B<42;B++)r.ball(B%3?S+A?t.flower:B%2?t.rosePink:t.paper:t.leaf2,R+(l()-.5)*4.1,.38+l()*.22,F+(l()-.5)*4.1,.14+l()*.06,5)}r.cyl(t.stone,32,0,38,.5,.34,.95,14),r.cyl(t.gold,32,.95,38,.42,.42,.03,20),r.box(t.dark,32,1.1,38,.02,.28,.34),Fe.push([32,38,.5]);for(let S of[-1,1])k(32,38+S*7.6,S>0?0:Math.PI)}{Ft(1),r.slab(t.stone,-32,0,38,13,.03,13);for(let B=0;B<8;B++)for(let V=0;V<8;V++)r.floor((B+V)%2?t.dark:t.trim,-32+(B-4)*1.5,-32+(B-3)*1.5,38+(V-4)*1.5,38+(V-3)*1.5,.04);let R=new Js([[0,0],[.42,0],[.42,.1],[.2,.25],[.14,.75],[.24,.8],[.12,.88],[.27,1.05],[.2,1.28],[0,1.36]].map(B=>new _t(...B)),10),F=[1.35,1.2,1.25,1.55,1.7,1.25,1.2,1.35];for(let B=0;B<8;B++)for(let[V,W]of[[0,t.dark],[1,t.dark],[6,t.paper],[7,t.paper]]){let Z=-32+(B-3.5)*1.5,ut=38+(V-3.5)*1.5,tt=V%7?1:F[B];if(B===3&&V===6){r.add(W,R,Z,.04,ut-2*1.5),Fe.push([Z,ut-2*1.5,.4]);continue}r.add(W,R,Z,.04,ut,0,1,tt,1),V%7||(B===4?(r.box(t.gold,Z,.04+1.36*tt+.14,ut,.08,.34,.08),r.box(t.gold,Z,.04+1.36*tt+.17,ut,.24,.08,.08)):B===3?r.ball(t.gold,Z,.04+1.36*tt+.06,ut,.12,8):(B===0||B===7)&&r.cyl(W,Z,.04+1.36*tt-.16,ut,.24,.28,.24,8)),Fe.push([Z,ut,.42])}k(-32+7.6,38,Math.PI/2),k(-32-7.6,38,-Math.PI/2)}{Ft(-1),r.cyl(t.stone,0,0,-48,4.3,4.1,.3,36);for(let d=0;d<8;d++){let _=(d+.5)*Math.PI/4,S=Math.cos(_)*3.5,A=-48+Math.sin(_)*3.5;r.cyl(t.trim,S,.3,A,.2,.16,3,12),r.slab(t.trim,S,.3,A,.5,.14,.5),r.slab(t.trim,S,3.2,A,.46,.12,.46),Fe.push([S,A,.24])}{let d=new _n(4,4,.4,36);r.add(t.trim,d,0,3.5,-48);let _=new Ln(3.8,28,9,0,6.2832,0,Math.PI/2);_.scale(1,.62,1),r.add(t.copper,_,0,3.68,-48)}r.ball(t.gold,0,6.2,-48,.22,12),e=.3;for(let d of[-1,1]){let _=d*1.9;r.slab(t.stone,_,.72,-48,.5,.08,1.9);for(let S of[-.7,.7])r.slab(t.stone,_,.3,-48+S,.4,.42,.2);Lt(_,-48,.5,1.9);for(let S of[-.45,.45])xn(_,-48+S,d*Math.PI/2,.5)}e=Ct}let $=(d,_,S,A,R,F=t.paper)=>{let B=Math.cos(A),V=Math.sin(A),W=(Z,ut,tt,vt,Ut=1,b=1,N=1)=>{let H=new Ln(vt,10,7);H.scale(Ut,b,N),r.add(Z,H,d+ut*V*R,_+tt*R,S+ut*B*R,A,R,R,R)};if(W(F,0,.16,.24,.8,.7,1.25),W(F,-.3,.24,.1,.8,.6,1.3),W(F,.22,.42,.13),W(t.beak,.37,.4,.06,1,.5,1.4),F!==t.gold)for(let Z of[-1,1])r.ball(t.dark,d+(.3*V+Z*.08*B)*R,_+.46*R,S+(.3*B-Z*.08*V)*R,.022*R,5)};{Ft(-1);let d=34,_=-47;se(t.stone,d,_,13.6,9.1,.03),se(t.water,d,_,13,8.5,.06);let S=26,A=R=>{let F=R/S*6.2832;return[d+Math.cos(F)*13.4,_+Math.sin(F)*8.9]};for(let R=0;R<S;R++){let F=A(R),B=A(R+1);re(...F,...B);for(let V=0;V<2;V++){let W=(V+l()*.8)/2;r.add(t.stone,new Qs(.28+l()*.25,0),F[0]+(B[0]-F[0])*W,.08,F[1]+(B[1]-F[1])*W,l()*6)}}for(let[R,F,B,V]of[[29,-44,.6,1],[30.4,-45,.8,.6],[30.9,-45.9,.7,.6],[31.5,-46.6,.9,.6],[38,-49,3.4,1.1],[41,-45,4.6,1],[34,-51,1.8,1]])$(R,.08,F,B,V*1.5,V<.8?t.flower2:t.paper);for(let R=0;R<9;R++){let F=l()*6.28,B=.35+l()*.5;r.cyl(t.leaf2,d+Math.cos(F)*11*B,.07,_+Math.sin(F)*7*B,.4,.4,.015,10),R%3===0&&r.ball(t.rosePink,d+Math.cos(F)*11*B,.16,_+Math.sin(F)*7*B,.13,7)}for(let R=0;R<22;R++){let F=2.2+l()*2.4,B=d-Math.cos(F)*12.2,V=_+Math.sin(F)*7.9;r.cyl(t.leaf,B,0,V,.03,.01,1+l()*.7,4)}k(27,-36,0),k(23.4,-38.2,.5)}{Ft(-1);let d=7,_=3.4,S=-40-d*_/2,A=-32-d*_,R=Array(d*d).fill(!1),F=Array.from({length:d},()=>Array(d+1).fill(!0)),B=Array.from({length:d+1},()=>Array(d).fill(!0));r.floor(ee,S,S+d*_,A,A+d*_,.018);let V=(tt,vt)=>{R[vt*d+tt]=!0;let Ut=[[1,0],[-1,0],[0,1],[0,-1]].map(b=>[l(),b]).sort((b,N)=>b[0]-N[0]);for(let[,[b,N]]of Ut){let H=tt+b,X=vt+N;H<0||X<0||H>=d||X>=d||R[X*d+H]||(b?F[vt][Math.max(tt,H)]=!1:B[Math.max(vt,X)][tt]=!1,V(H,X))}};V(3,3),B[d][3]=!1;for(let[tt,vt]of[[1,2],[4,5],[5,2]])F[tt][vt]=!1;let W=(tt,vt,Ut,b)=>{r.slab(t.hedge,tt,0,vt,Ut,2.05,b),Lt(tt,vt,Ut,b)};for(let tt=0;tt<d;tt++)for(let vt=0;vt<=d;vt++)F[tt][vt]&&W(S+vt*_,A+(tt+.5)*_,.7,_+.7);for(let tt=0;tt<=d;tt++)for(let vt=0;vt<d;vt++)B[tt][vt]&&W(S+(vt+.5)*_,A+tt*_,_-.7,.7);let Z=-40,ut=A+3.5*_;r.slab(t.stone,Z,0,ut,.8,.75,.8),$(Z,.75,ut,.3,1.7,t.gold),Lt(Z,ut,.8,.8)}{let d=(B,V,W=1)=>{Ft(V),r.slab(t.plinth,B,0,V,.8*W,2.5*W,.8*W),r.slab(t.trim,B,2.5*W,V,1*W,.16,1*W),r.ball(t.trim,B,2.5*W+.4,V,.3*W,10)},_=(B,V,W,Z)=>{let ut=Math.hypot(W-B,Z-V),tt=Math.round(ut/9),vt=Math.atan2(-(Z-V),W-B);for(let Ut=0;Ut<tt;Ut++){let b=B+(W-B)*Ut/tt,N=V+(Z-V)*Ut/tt,H=B+(W-B)*(Ut+1)/tt,X=V+(Z-V)*(Ut+1)/tt,q=(b+H)/2,At=(N+X)/2;d(b,N),Ft(At),r.slab(t.plinth,q,0,At,ut/tt,.45,.4,vt);for(let Gt of[.6,1.95])r.box(t.dark,q,Gt,At,ut/tt,.06,.05,vt);for(let Gt=1;Gt<16;Gt++){let Yt=Gt/16;r.cyl(t.dark,b+(H-b)*Yt,.45,N+(X-N)*Yt,.025,.02,1.75,4)}}},{x0:S,x1:A,z0:R,z1:F}=os;_(-3.6,F,S,F),_(S,F,S,R),_(S,R,A,R),_(A,R,A,F),_(A,F,3.6,F);for(let B of[-1,1]){d(B*3.6,F,1.35),Ft(1),r.add(t.bulb,new Ln(.3,12,8),B*3.6,4.05,F);for(let V of[.35,2.1])r.box(t.dark,B*1.6,V,F,3.05,.08,.08);for(let V=0;V<=12;V++){let W=B*(.08+V*.255);r.cyl(t.dark,W,.15,F,.03,.025,2.5+.75*(1-V/12),5),r.ball(t.gold,W,2.72+.75*(1-V/12),F,.055,6)}}}let Tt=(d,_,S)=>{Ft(_),r.cyl(t.trunk,d,0,_,.24*S,.15*S,2.6*S,7);let A=l()>.5?t.leaf:t.leaf2;for(let R=0;R<4;R++){let F=R*2.1+l(),B=R?1.05*S:0,V=new Qs((R?1.3:1.7)*S,1);r.add(A,V,d+Math.cos(F)*B,(3.4+(R?l()*1.4:1.1))*S,_+Math.sin(F)*B,l()*6)}Fe.push([d,_,.3*S])},Nt=(d,_,S)=>{Ft(_),r.cyl(t.trunk,d,0,_,.2*S,.16*S,1*S,6);for(let A=0;A<4;A++)r.add(t.fir,new Ks((1.7-A*.36)*S,1.9*S,9),d,(1.6+A*1.12)*S,_,l());Fe.push([d,_,.3*S])},ue=[[-39,39,-20,21],[-6,6,14,74],[-11,11,39,61],[-42,-22,28,48],[22,42,27,49],[-16,16,21,31],[-44,39,-30,-23],[-6,6,-55,-20],[-54,-26,-58,-28],[18,50,-58,-34],[-28,28,35,41]],me=[];for(let d=0;d<900&&me.length<62;d++){let _=os.x0+4+l()*136,S=os.z0+4+l()*138;ue.some(A=>_>A[0]-2&&_<A[1]+2&&S>A[2]-2&&S<A[3]+2)||me.some(A=>Math.hypot(A[0]-_,A[1]-S)<6)||(me.push([_,S]),(l()>.72?Nt:Tt)(_,S,1.15+l()*.6))}for(let d=0;d<76;d++){let _=d/76*6.283,S=1/Math.max(Math.abs(Math.cos(_))/72,Math.abs(Math.sin(_))/73)+9+l()*12,A=1+Math.sin(_)*S;Ft(A),r.add(l()>.5?t.leaf:t.hedge,new Qs(5+l()*3.4,1),Math.cos(_)*S,2.4+l()*2,A,l()*6)}let Me={};for(let d in s)Me[d]=new an,n.add(Me[d]),s[d].build(Me[d],new Set([t.glass,t.ao,t.shade,t.grass,t.gravel,t.sky,t.bulb]),new Map([[t.ao,1],[t.shade,1],[t.glass,5]]));{Me.low.add(ft);let d=new Xr(t);d.slab(t.wood,0,0,0,.46,.18,.04),d.slab(t.wood,0,.01,.2,.42,.02,.4);for(let S of[-.2,.2])d.slab(t.wood,S,.01,.2,.02,.14,.4);d.ball(t.gold,0,.09,-.03,.02,6),d.box(t.gold,.12,.09,-.022,.03,.05,.01),d.slab(t.paper,0,.035,.16,.26,.008,.3);let _=new an;d.build(_),_.position.set(.76,Ct+.5,-10.1),Me.low.add(_),Me.drawer=_}return Me}var kc={x:.76,z:-10.5};var Kx=new Li({color:"#4d86d8",transparent:!0,opacity:.5,depthWrite:!1}),Gc=(n,t)=>{let e=new fa(t,n-2*t,3,8);return e.translate(0,-n/2,0),e},Ea={head:new Ln(.15,16,12),body:Gc(.6,.06),limb:Gc(.42,.042),arm:Gc(.31,.036)};function Pf(n){let t=new an,e=new an;t.add(e);let i=(u,f,p,x,v)=>{let g=new be(u,Kx);return g.position.set(p,x,v),g.renderOrder=3,f.add(g),g};i(Ea.body,e,0,.6,0),i(Ea.head,e,0,.75,0);let s=(u,f,p,x)=>{let v=new an;v.position.set(f,p,0),e.add(v),i(u,v,0,0,0);let g=new an;return g.position.y=-x,v.add(g),i(u,g,0,0,0),[v,g]},r=[-1,1].map(u=>s(Ea.limb,u*.09,0,.41)),o=[-1,1].map(u=>s(Ea.arm,u*.13,.53,.3)),a=Un(512,96,(u,f,p)=>{u.font="600 46px system-ui, sans-serif";let x=Math.min(f-8,u.measureText(n).width+44);u.fillStyle="rgba(16,18,22,.62)",u.beginPath(),u.moveTo((f-x)/2,10),u.lineTo((f+x)/2,10),u.lineTo((f+x)/2,p-10),u.lineTo((f-x)/2,p-10),u.fill(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.fillText(n,f/2,p/2+2,f-40)}),l=new Pn(a);l.colorSpace=Ge;let c=new oa(new Ur({map:l,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));c.scale.set(1.5,1.5*96/512,1),c.renderOrder=6,t.add(c);let h={g:t,hip:e,legs:r,arms:o,tag:c,name:n,dispose(){l.dispose(),c.material.dispose()}};return Vc(h,0,0),h}function Vc(n,t,e){let i=e?Math.sin(e):0;n.hip.position.y=t?t+.06:.83-Math.abs(i)*.02,n.tag.position.y=n.hip.position.y+1.16,n.legs.forEach(([s,r],o)=>{let a=o?-i:i;s.rotation.x=t?1.5:a*.55,r.rotation.x=t?-1.45:-Math.max(0,-a)*.7}),n.arms.forEach(([s,r],o)=>{let a=o?i:-i;s.rotation.x=t?.5:a*.45,s.rotation.z=(o?1:-1)*.13,r.rotation.x=t?.8:.22})}var jx={"4:5":.8,"1:1":1},ls=[{id:"gold",name:"Золото",sw:"linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)",prof:[[0,.015],[.018,.03],[.03,.026],[.075,.07],[.095,.074],[.105,.06],[.13,.05],[.14,0]]},{id:"wood",name:"Дерево",sw:"#6b4024",prof:[[0,.02],[.012,.032],[.016,.03],[.07,.05],[.085,.04],[.09,0]]},{id:"white",name:"Белая",sw:"#fbfaf6",prof:[[0,.02],[.015,.035],[.08,.045],[.09,.035],[.092,0]]},{id:"black",name:"Чёрная",sw:"#1c1b1a",prof:[[0,.03],[.004,.04],[.032,.04],[.035,0]]},{id:"none",name:"Без рамы",sw:"transparent",prof:[[0,.035],[.001,.035],[.002,0]]}],Qx=n=>{let t=(ls.find(e=>e.id===n)||ls[0]).prof;return t[t.length-1][0]};function If(n,t,e){let i=[],s=[],r=[],o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let l=0;l<4;l++){let c=o[l],h=o[(l+1)%4],u=[[0,-1],[1,0],[0,1],[-1,0]][l];for(let f=0;f+1<e.length;f++){let[p,x]=e[f],[v,g]=e[f+1],m=(Y,M,P)=>[Y[0]*(n/2+M),Y[1]*(t/2+M),P],E=[m(c,v,g),m(h,v,g),m(h,p,x),m(c,p,x)],y=Math.hypot(v-p,g-x)||1,T=-(g-x)/y,D=(v-p)/y,I=[u[0]*T,u[1]*T,D],L=l%2?t:n,G=[[0,v*3],[L,v*3],[L,p*3],[0,p*3]];for(let Y of[0,1,2,0,2,3])i.push(...E[Y]),s.push(...I),r.push(...G[Y])}}let a=new Pe;return a.setAttribute("position",new fe(i,3)),a.setAttribute("normal",new fe(s,3)),a.setAttribute("uv",new fe(r,2)),a}var ir={};function t1(n){if(ir[n])return ir[n];let t=[["#6d7f7a","#36454a"],["#94785a","#4a3a30"],["#6f7690","#343a4e"],["#8a6a66","#46302f"]][n%4],e=qr(40+n),i=Un(512,640,(s,r,o)=>{let a=s.createRadialGradient(r*.4,o*.34,30,r/2,o/2,o*.72);a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),s.fillStyle=a,s.fillRect(0,0,r,o);for(let c=0;c<260;c++){s.strokeStyle=`rgba(${e()>.5?"255,255,255":"0,0,0"},${e()*.05})`,s.lineWidth=8+e()*22;let h=e()*r,u=e()*o;s.beginPath(),s.moveTo(h,u),s.lineTo(h+(e()-.5)*130,u+(e()-.5)*130),s.stroke()}let l=(c,h,u,f)=>{let p=s.createLinearGradient(u,0,f,0);return p.addColorStop(0,c),p.addColorStop(1,h),p};s.fillStyle=l("#4f565e","#2d3238",60,450),s.beginPath(),s.moveTo(34,o),s.bezierCurveTo(44,500,110,466,196,440),s.lineTo(316,440),s.bezierCurveTo(402,466,468,500,478,o),s.fill(),s.fillStyle="#ece7dc",s.beginPath(),s.moveTo(200,436),s.lineTo(312,436),s.lineTo(256,566),s.fill(),s.fillStyle="#5d6b7c",s.beginPath(),s.moveTo(244,452),s.lineTo(268,452),s.lineTo(276,540),s.lineTo(256,566),s.lineTo(236,540),s.fill(),s.fillStyle=l("#3f464d","#262a2f",160,350);for(let c of[-1,1])s.beginPath(),s.moveTo(256+c*58,432),s.lineTo(256+c*92,470),s.lineTo(256+c*66,492),s.lineTo(256+c*2,572),s.fill();s.fillStyle=l("#c9bfae","#8f8677",206,306),s.fillRect(212,356,88,66),s.beginPath(),s.ellipse(256,420,44,26,0,0,7),s.fill(),s.fillStyle=l("#e0d7c8","#a89f90",170,345),s.beginPath(),s.moveTo(172,236),s.bezierCurveTo(170,130,342,130,340,236),s.bezierCurveTo(340,320,304,392,256,392),s.bezierCurveTo(208,392,172,320,172,236),s.fill(),s.font="600 25px system-ui, sans-serif",s.textAlign="center",s.fillStyle="rgba(255,255,255,.8)",s.fillText("место для портрета",256,610)});return ir[n]=i}var Aa=new wn(1,1),Ra=class{constructor(t,e,i){this.d=t,this.M=e,this.side=i,this.g=new an,this.src=null,this.pic=new be(Aa,new Ye({toneMapped:!1})),this.shadow=new be(Aa,e.shade),this.shadow.renderOrder=2,this.fr=new be(new Pe,e.gold),this.back=new be(Aa,e.dark),this.plate=new be(Aa,new Ye({toneMapped:!1})),this.sel=new be(new Pe,new Ye({color:"#4c86ff",toneMapped:!1})),this.sel.visible=!1,this.g.add(this.shadow,this.back,this.pic,this.fr,this.plate,this.sel),this.setImage(null),this.refresh()}get ir(){return this.src?this.src.width/this.src.height:.8}get ratio(){return this.d.ar==="orig"?Math.max(.4,Math.min(2.5,this.ir)):jx[this.d.ar]||.8}get w(){return this.d.w}get h(){return this.d.w/this.ratio}get b(){return Qx(this.d.frame)}setImage(t){this.pic.material.map&&this.pic.material.map.dispose(),this.src=t;let e=this.d.img&&!t,i=()=>e?ir.wait||(ir.wait=Un(8,10,(a,l,c)=>{a.fillStyle="#4a4640",a.fillRect(0,0,l,c)})):t1(this.d.ph||0),s=t||i(),r=Math.min(1,this.side/Math.max(s.width,s.height));r<1&&(s=Un(Math.round(s.width*r),Math.round(s.height*r),(a,l,c)=>{a.imageSmoothingQuality="high",a.drawImage(t||i(),0,0,l,c)}));let o=new Pn(s);o.colorSpace=Ge,o.anisotropy=4,this.pic.material.map=o,this.pic.material.needsUpdate=!0}refresh(){let{w:t,h:e,d:i,b:s}=this,r=ls.find(f=>f.id===i.frame)||ls[0],o=this.M;this.pic.scale.set(t,e,1),this.pic.position.z=r.prof[0][1]-.004,this.back.scale.set(t+s,e+s,1),this.back.position.z=.004;let a=[t,e,i.frame].join();a!==this.key&&(this.key=a,this.fr.geometry.dispose(),this.fr.geometry=If(t,e,r.prof),this.fr.material={gold:o.gold,wood:o.wood,white:o.trim,black:o.dark,none:o.paper}[r.id],this.sel.geometry.dispose(),this.sel.geometry=If(t+2*s+.02,e+2*s+.02,[[0,.012],[0,.05],[.022,.05],[.022,.012]])),this.shadow.scale.set((t+2*s)*1.42,(e+2*s)*1.36,1),this.shadow.position.set(0,-.07,.001);let l=this.pic.material.map,c=this.ratio,h=this.ir,u=i.shift??.5;l.repeat.set(1,1),l.offset.set(0,0),h>c+.001?(l.repeat.x=c/h,l.offset.x=(1-c/h)*u):h<c-.001&&(l.repeat.y=h/c,l.offset.y=(1-h/c)*(1-u)),this.label(),this.place()}get cropped(){return this.src&&Math.abs(this.ir-this.ratio)>.01?this.ir>this.ratio?"x":"y":""}label(){let{title:t,sub:e}=this.d,i=(t||"")+`
`+(e||"");if(this.plate.visible=!!(t||e),i===this.lk)return;this.lk=i;let s=this.plate.material;if(s.map&&s.map.dispose(),!this.plate.visible)return;let r=Un(1024,224,(a,l,c)=>{let h=a.createLinearGradient(0,0,l,c);h.addColorStop(0,"#e8cc84"),h.addColorStop(.5,"#d2ad58"),h.addColorStop(1,"#c1984a"),a.fillStyle=h,a.fillRect(0,0,l,c),a.strokeStyle="rgba(80,54,14,.55)",a.lineWidth=6,a.strokeRect(13,13,l-26,c-26),a.fillStyle="#33240c",a.textAlign="center",a.textBaseline="middle";let u=(f,p,x,v)=>{if(f){do a.font=`${v} ${x}px Georgia, 'Times New Roman', serif`,x-=2;while(a.measureText(f).width>l-90&&x>22);a.fillText(f,l/2,p,l-70)}};u(t,e?84:114,78,700),u(e,t?160:114,46,400)}),o=new Pn(r);o.colorSpace=Ge,o.anisotropy=4,s.map=o,s.needsUpdate=!0}place(){let t=Nn(this.d.wall);if(!t)return;let e=t.at(this.d.u),i=t.sag(this.w+2*this.b)+.004;this.g.position.set(e.x+e.nx*i,t.fy+this.d.v,e.z+e.nz*i),this.g.rotation.y=Math.atan2(e.nx,e.nz);let s=Math.min(.62,Math.max(.3,this.w*.56));this.plate.scale.set(s,s*224/1024,1),this.plate.position.set(0,-this.h/2-this.b-.05-s*.11,.012)}hit(t,e){let i=new O(0,0,1).applyAxisAngle(new O(0,1,0),this.g.rotation.y),s=e.dot(i);if(s>-1e-5)return null;let r=this.g.position.clone().addScaledVector(i,.04),o=r.clone().sub(t).dot(i)/s;if(o<0)return null;let a=t.clone().addScaledVector(e,o).sub(r),l=a.x*i.z-a.z*i.x,c=.02;return Math.abs(l)<this.w/2+this.b+c&&Math.abs(a.y)<this.h/2+this.b+c?{t:o,x:l,y:a.y}:null}dispose(){this.pic.material.map?.dispose(),this.plate.material.map?.dispose(),this.fr.geometry.dispose(),this.sel.geometry.dispose()}};function Ca(n,t){let e=null;for(let i of ei)for(let s of i.hits(n,t)){let r=n.y-i.fy+t.y*s.t;s.u<0||s.u>i.L||r<0||r>i.H||e&&s.t>=e.t||i.open.some(o=>s.u>o.u0&&s.u<o.u1&&r>o.v0&&r<o.v1)||(e={wall:i,u:s.u,v:r,t:s.t,front:s.front})}return e}function cs(n,t,e,i,s){let r=n.w/2+n.b,o=n.h/2+n.b,a=o+.12,l=t.H-o-.4,c=.06;if(a>l)return null;let h=/oval$/.test(t.id),u=h?r:r+.1,f=t.L-u;if(u>f)return null;let p=(T,D,I)=>Math.max(D,Math.min(I,T));e=p(e,u,f),i=p(i,a,l);let x=[...t.block,...s.filter(T=>T!==n&&T.d.wall===t.id).map(T=>{let D=T.w/2+T.b+c,I=T.h/2+T.b+c,L=T.plate.visible?.16:0;return{u0:T.d.u-D,u1:T.d.u+D,v0:T.d.v-I-L,v1:T.d.v+I}})],v=(T,D)=>T>=u-1e-6&&T<=f+1e-6&&D>=a-1e-6&&D<=l+1e-6&&!x.some(I=>T+r>I.u0+1e-4&&T-r<I.u1-1e-4&&D+o>I.v0+1e-4&&D-o<I.v1-1e-4);if(v(e,i))return{u:e,v:i};let g=[e,u,f],m=[i,a,l];for(let T of x)g.push(T.u0-r,T.u1+r),m.push(T.v0-o,T.v1+o);let E=null,y=1e9;for(let T of g)for(let D of m){let I=Math.hypot(T-e,(D-i)*1.3);I<y&&v(T,D)&&(y=I,E={u:T,v:D})}return E}function Lf(n,t,e,i){let s=null,r=1e9;for(let o of ei)if(o.room===t)for(let a=.4;a<o.L;a+=.35){let l=Math.max(2,e.y-o.fy),c=cs(n,o,a,l,i);if(!c||Math.abs(c.v-l)>.7)continue;let h=o.at(c.u),u=Math.hypot(h.x-e.x,h.z-e.z);u<r-.01&&(r=u,s={wall:o.id,...c})}return s}var Hc=()=>[["hall-n",2.05,2.1,1.15],["hall-n",7.45,2.1,1.15],["hall-w",6.5,2.2,.9],["hall-e",1.5,2.2,.9],["gallery-w",1.6,2.1,1.05],["gallery-w",4.6,2.1,1.25],["gallery-w",8,2.2,1.5],["gallery-w",10.6,2.1,1.05],["gallery-n",3.4,2.1,1.2],["gallery-n",6.4,2.1,1.2],["gallery-e",3.4,2.1,1.05],["gallery-e",6.8,2.1,1.05],["library-n",4.75,2.42,.95],["library-w",7.2,2.1,1.05],["library-w",11.5,2.1,1.05],["oval",7.6,2.1,1.15],["oval",-7.6,2.1,1.15],["big-n",4,2.2,1.5],["big-n",7,2.3,1.8],["big-n",10,2.2,1.5],["big-w",4.5,2.2,1.6],["cab-w",3.25,2.2,1.5],["dining-n",8,2.2,1.4],["dining-e",4.9,2.2,1.6]].map(([n,t,e,i],s)=>({id:"p"+s,wall:n,u:t<0?Nn(n).L+t:t,v:e,w:i,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:s%4,img:!1}));var et=n=>document.getElementById(n),us=(n,t,e)=>Math.max(t,Math.min(e,n)),ni=matchMedia("(pointer: coarse)").matches,Kr=matchMedia("(prefers-reduced-motion: reduce)").matches,Ze=et("view"),Bn=document.documentElement.hasAttribute("data-site"),Zn=!Bn,Xc=0,ro=!1,Oa=new Set,Fn;try{Fn=new Ir({canvas:Ze,antialias:!0,powerPreference:"high-performance"})}catch(n){throw et("nogl").hidden=!1,n}Fn.toneMapping=Qn;Fn.shadowMap.enabled=!0;Fn.shadowMap.type=ya;Fn.shadowMap.autoUpdate=!1;Fn.shadowMap.needsUpdate=!0;var Ua=Math.min(devicePixelRatio||1,ni?1.6:2),kn=new sa,Ue=new rn(64,1,.08,420);Ue.rotation.order="YXZ";var Da;{let n=Un(16,512,(e,i,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#5f97cf"),r.addColorStop(.34,"#9cc4e6"),r.addColorStop(.5,"#e2eef4"),r.addColorStop(1,"#cfe0cf"),e.fillStyle=r,e.fillRect(0,0,i,s)}),t=new Pn(n);t.colorSpace=Ge,Da=new be(new Ln(390,24,16),new Ye({map:t,side:ln,fog:!1,toneMapped:!1,depthWrite:!1})),Da.renderOrder=-1,kn.add(Da)}kn.fog=new ia("#dbe9ee",60,260);var Qc=Sf();for(let n of["facade","roof","ceil","plinth"])Qc[n].shadowSide=on;var jr=Cf(kn,Qc);kn.add(new pa("#ffffff","#e9e3d8",2.1));var ps=new _a("#fff7ea",1.7);ps.position.set(29,49,54);ps.castShadow=!0;ps.shadow.mapSize.set(2048,2048);Object.assign(ps.shadow.camera,{left:-50,right:50,top:38,bottom:-38,near:1,far:175});ps.shadow.bias=-6e-4;ps.shadow.normalBias=.035;kn.add(ps);var qc=Array.from({length:5},()=>{let n=new ga("#ffe6bd",1,11,1.7);return kn.add(n),n});function e1(){let n=je(dt.x,dt.z,dt.lv),t=Rf(n);zc.map((s,r)=>[Math.hypot(s[0]-dt.x,s[1]-dt.z)+(s[3]===2||(s[3]||0)===dt.lv?0:60),r]).sort((s,r)=>s[0]-r[0]).slice(0,5).map(s=>s[1]).sort((s,r)=>s-r).forEach((s,r)=>{let[o,a,l,c]=zc[s];qc[r].position.set(o,c===2?Be+.6:c?Be+2.6:Ct+2.9,a),qc[r].intensity=l});let e=Fn.shadowMap.needsUpdate,i=n==="yard";for(let s in jr)s!=="ext"&&s!=="drawer"&&(jr[s].visible=e||t.includes(s));for(let s of Ae)s.g.visible=t.includes(Bc(Nn(s.d.wall).room))&&!(i&&Math.hypot(s.g.position.x-dt.x,s.g.position.z-dt.z)>24);for(let s of un.values())s.g.visible=m1(s,t)}var Qr=(()=>{let n=null,t=new Promise(i=>{if(Bn)return i(!1);try{let s=indexedDB.open("hoichikov4_dom",1);s.onupgradeneeded=()=>s.result.createObjectStore("kv"),s.onsuccess=()=>{n=s.result,i(!0)},s.onerror=()=>i(!1),s.onblocked=()=>i(!1)}catch{i(!1)}}),e=(i,s)=>t.then(r=>r?new Promise((o,a)=>{let l=n.transaction("kv",i),c=s(l.objectStore("kv"));l.oncomplete=()=>o(c.result),l.onerror=l.onabort=()=>a(l.error)}):void 0);return{ok:t,get:i=>e("readonly",s=>s.get(i)),set:(i,s)=>e("readwrite",r=>r.put(s,i)),del:i=>e("readwrite",s=>s.delete(i))}})(),Ae=[],oo=new Map,Uf=0,Df=!0,Xf=()=>Ae.map(n=>({...n.d}));function Yc(){Df&&(Df=!1,De("Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».",7e3))}function tn(){if(Bn){ro=!0,et("pubBtn").hidden=!Zn;return}clearTimeout(Uf),Uf=setTimeout(async()=>{if(!await Qr.ok)return Yc();try{await Qr.set("layout",Xf())}catch{Yc()}},350)}var qf=(n,t)=>{oo.set(n,t),Bn||Qr.set("img:"+n,t).catch(Yc)},za=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("img")),i.src=n});function ao(n,t){let e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=Math.min(1,t/Math.max(e,i));return Un(Math.max(1,Math.round(e*s)),Math.max(1,Math.round(i*s)),(r,o,a)=>{r.fillStyle="#fff",r.fillRect(0,0,o,a),r.imageSmoothingQuality="high",r.drawImage(n,0,0,o,a)})}async function n1(n){let t=URL.createObjectURL(n);try{let e=ao(await za(t),1280);return{c:e,url:e.toDataURL("image/jpeg",.86)}}finally{URL.revokeObjectURL(t)}}var i1=ni?800:1280,Vt=null,fn=!1;function Oi(n){let t=new Ra(n,Qc,i1);return Ae.push(t),kn.add(t.g),t.g.traverse(e=>{e.castShadow=!1}),ge(),t}function Fa(n){Ae.splice(Ae.indexOf(n),1),kn.remove(n.g),n.dispose(),Vt===n&&zn(null),ge()}var sr=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Nf=(n,t)=>typeof n=="string"?n.slice(0,t):"",hs=(n,t,e,i)=>Number.isFinite(n)?us(n,t,e):i;function Yf(n){let t=n&&Nn(n.wall);return t?{id:sr(),k:typeof n.k=="string"&&/^[a-z0-9]{6,40}$/.test(n.k)?n.k:void 0,wall:t.id,u:hs(n.u,0,t.L,1),v:hs(n.v,0,t.H,1.9),w:hs(n.w,.4,2.8,1),ar:["4:5","1:1","orig"].includes(n.ar)?n.ar:"4:5",frame:ls.some(e=>e.id===n.frame)?n.frame:"gold",title:Nf(n.title,60),sub:Nf(n.sub,80),shift:hs(n.shift,0,1,.5),ph:hs(n.ph,0,3,0)|0,img:!!n.img}:null}function ms(n){let t=Nn(n.d.wall),e=cs(n,t,n.d.u,n.d.v,Ae);return e&&Object.assign(n.d,e),n.refresh(),!!e}async function Ba(n,t,e){if(!Zn)return;if(n=[...n].filter(o=>!o.type||o.type.startsWith("image/")),!n.length)return De("Это не картинка. Подойдут JPG, PNG и WebP.");xs(!0);let i=null,s=0,r=0;for(let o of n){let a;try{a=await n1(o)}catch{s++;continue}let l=t;if(t=null,!l&&e){let c={id:sr(),wall:e.wall.id,u:e.u,v:e.v,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1};l=Oi(c);let h=cs(l,e.wall,e.u,e.v,Ae);h?Object.assign(c,h):(Fa(l),l=null),e=null}if(!l){let c=je(dt.x,dt.z,dt.lv),h=s1(),u=Ae.filter(f=>!f.d.img).map(f=>({q:f,s:f.g.position.distanceTo(h)+(Nn(f.d.wall).room===c?0:100)})).sort((f,p)=>f.s-p.s)[0];if(u&&(u.s<100||!qn[c]))l=u.q;else{l=Oi({id:sr(),wall:"gallery-w",u:1,v:1.8,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1});let f=null;for(let p of[c,"gallery","hall","oval","library","ugal","uhall","big"])if(qn[p]&&(f=Lf(l,p,h,Ae)))break;if(!f){Fa(l),r++;continue}Object.assign(l.d,f)}}l.d.img=!0,l.d.k=sr(),l.setImage(a.c),l.d.shift=l.ir<l.ratio?.2:.5,l.refresh(),qf(l.d.id,a.url),i=l,ge()}tn(),i&&(zn(i),r1(i)||to(i)),s?De(s===n.length?"Картинка не открылась. Попробуйте JPG или PNG.":`Не открылось файлов: ${s}. Попробуйте JPG или PNG.`):r&&De("На стенах больше нет места. Уменьшите или уберите часть портретов.")}var dt={x:0,z:30,y:0,lv:0,yaw:0,pitch:.04},gs=new Set,yi={x:0,y:0},Ne=null,Yn=!0,ge=()=>{Yn=!0},Of=()=>new O(0,0,-1).applyEuler(Ue.rotation);function s1(){let n=Ca(Ue.position,Of());return n?Ue.position.clone().addScaledVector(Of(),n.t):Ue.position.clone()}function r1(n){let t=n.g.position.clone().project(Ue);return t.z<1&&Math.abs(t.x)<.8&&t.y>-.75&&t.y<.8&&n.g.position.distanceTo(Ue.position)<9&&Ca(Ue.position,n.g.position.clone().sub(Ue.position).normalize())?.wall.id===n.d.wall}var th=(n,t)=>{let e=(t-n)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function Zf(n,t,e,i=0,s=dt.lv,r=900){Qe=null;let o=s!==dt.lv||Math.hypot(n-dt.x,t-dt.z)>12||je(n,t,s)!==je(dt.x,dt.z,dt.lv)||je(n,t,s)==="stairs";Kr||o?(Object.assign(dt,{x:n,z:t,yaw:e,pitch:i,lv:s,y:as(n,t,s)}),Ne=null,o&&!Kr&&(Ze.classList.remove("fade"),Ze.offsetWidth,Ze.classList.add("fade"))):Ne={t:0,ms:r,a:{...dt},x:n,z:t,dyaw:th(dt.yaw,e),pitch:i},ge()}function to(n){let t=Nn(n.d.wall).lv,e=t===2?+(n.g.position.y>Be&&n.g.position.z>-10.8):t,i=n.g.rotation.y,s=Math.tan(Ue.fov*Math.PI/360),r=n.h+2*n.b+.5,o=n.w+2*n.b+.3,a=Qf()?.5:.66,l=us(Math.max(r/(2*s*a),o/(2*s*Ue.aspect*.8)),1.1,5.5),c={x:0,z:0};for(;;l-=.25)if(c.x=n.g.position.x+Math.sin(i)*l,c.z=n.g.position.z+Math.cos(i)*l,l<1.1||je(c.x,c.z,e)===Nn(n.d.wall).room){let h={...c};if(nr(h,e),l<1.1||Math.hypot(h.x-c.x,h.z-c.z)<.05)break}nr(c,e),Zf(c.x,c.z,Math.atan2(c.x-n.g.position.x,c.z-n.g.position.z),Math.atan2(n.g.position.y-as(c.x,c.z,e)-eh,Math.hypot(c.x-n.g.position.x,c.z-n.g.position.z)),e)}var o1=n=>n==="yard"?Fc:qn[n]||Ta[n];function ka(n){let t=o1(n),[e,i,s]=t.at;Zf(e,i,s,qn[n]?.03:.04,t.lv||0),_s()}var eh=1.62,$r=eh,Qe=null,Ff=null,zf=null;function nh(){if(fn||Ne)return null;let n=je(dt.x,dt.z,dt.lv),t=null,e=1.5;for(let i of Zr){let s=i.x-dt.x,r=i.z-dt.z,o=Math.hypot(s,r);o>=e||i.lv!==dt.lv||je(i.x,i.z,i.lv)!==n||g1(i)||o>.5&&(-Math.sin(dt.yaw)*s-Math.cos(dt.yaw)*r)/o<.25||(e=o,t=i)}return t}var $f=(n,t,e,i,s,r)=>{Kr?(Object.assign(dt,{x:n,z:t,yaw:e,pitch:i}),Ne=null):Ne={t:0,ms:s,a:{...dt},x:n,z:t,dyaw:th(dt.yaw,e),pitch:i,...r},ge()};function Jf(n){fn||(Qe=n,_s(),$f(n.x,n.z,n.yaw??dt.yaw,Math.max(-.25,Math.min(.12,dt.pitch)),650))}function Ga(){if(!Qe)return;let n={x:Qe.out[0],z:Qe.out[1]};nr(n,dt.lv),Qe=null,$f(n.x,n.z,dt.yaw,dt.pitch,380,{hold:!0})}var Kf=()=>{if(Qe)Ga();else{let n=nh();n&&Jf(n)}},jf={x:1,y:1,flip:!1},On={...jf};try{let n=JSON.parse(localStorage.getItem("hoichikov4_dom_look")||"null");n&&Object.assign(On,{x:hs(n.x,.3,3,1),y:hs(n.y,.3,3,1),flip:!!n.flip})}catch{}function Wc(n,t,e,i){let s=On.flip?-1:1;dt.yaw+=n*e*On.x*s,dt.pitch=us(dt.pitch+t*i*On.y*s,-1.35,1.35),ge()}var _i=0,xi=0,Qf=()=>Vt&&fn&&innerWidth<760?et("panel").offsetHeight:0;function eo(){_i=innerWidth,xi=innerHeight,Fn.setPixelRatio(Ua),Fn.setSize(_i,xi,!1),Ue.aspect=_i/xi,Ue.fov=_i<xi?78:62;let n=Qf();n?Ue.setViewOffset(_i,xi,0,n/2,_i,xi):Ue.clearViewOffset(),Ue.updateProjectionMatrix(),ge()}var Bf=0,Pa=0,Ia=0;function Zc(n){requestAnimationFrame(Zc);let t=n-Bf,e=Math.min(.05,t/1e3);if(Bf=n,Ne){Ne.t=Math.min(1,Ne.t+e*1e3/Ne.ms);let c=Ne.t<.5?2*Ne.t**2:1-(2-2*Ne.t)**2/2,h=Ne.a;dt.x=h.x+(Ne.x-h.x)*c,dt.z=h.z+(Ne.z-h.z)*c,dt.yaw=h.yaw+Ne.dyaw*c,dt.pitch=h.pitch+(Ne.pitch-h.pitch)*c,dt.y=as(dt.x,dt.z,dt.lv),Ne.t>=1&&(Ne=null),Yn=!0}let i=yi.x,s=yi.y,r=(...c)=>c.some(h=>gs.has(h));r("KeyW","ArrowUp")&&(s+=1),r("KeyS","ArrowDown")&&(s-=1),r("KeyD")&&(i+=1),r("KeyA")&&(i-=1),r("ArrowLeft")&&(dt.yaw+=e*1.9,Yn=!0),r("ArrowRight")&&(dt.yaw-=e*1.9,Yn=!0);let o=Math.hypot(i,s);if(o>.05&&Qe&&Ga(),o>.05&&!Ne?.hold){Ne=null,_s();let c=(r("ShiftLeft","ShiftRight")?7.5:je(dt.x,dt.z,dt.lv)==="yard"?5.4:3.2)*e/Math.max(1,o),h=Math.sin(dt.yaw),u=Math.cos(dt.yaw),f=(i*u-s*h)*c,p=(-i*h-s*u)*c,x=Math.ceil(Math.hypot(f,p)/.12);for(let v=0;v<x;v++)dt.x+=f/x,dt.z+=p/x,nr(dt,dt.lv),dt.lv=wf(dt.x,dt.z,dt.lv);Yn=!0}let a=as(dt.x,dt.z,dt.lv);Math.abs(a-dt.y)>.002?(dt.y+=(a-dt.y)*Math.min(1,e*12),Yn=!0):dt.y=a;let l=Qe?Qe.h+.74:eh;if(Math.abs(l-$r)>.002&&($r+=(l-$r)*(Kr?1:Math.min(1,e*8)),Yn=!0),_1(e)&&(Yn=!0),y1(e)&&(Yn=!0),!Yn){Pa=Ia=0;return}Yn=!1,e1(),Ue.position.set(dt.x,dt.y+$r,dt.z),Ue.rotation.set(dt.pitch,dt.yaw,0),Ue.updateMatrixWorld(),Da.position.copy(Ue.position),Fn.render(kn,Ue),p1(),t<200&&(Pa+=t,++Ia===45&&(Pa/Ia>27&&Ua>.8&&(Ua=Math.max(.8,Ua*.8),eo()),Pa=Ia=0))}var kf=new xa,Ni=new Map,yn=null,rr=null,fs=()=>document.pointerLockElement===Ze;function ds(n,t){kf.setFromCamera(new _t(n/_i*2-1,1-t/xi*2),Ue);let{origin:e,direction:i}=kf.ray,s=Ca(e,i),r=null;for(let o of Ae){let a=o.g.visible&&o.hit(e,i);a&&(!r||a.t<r.t)&&(!s||a.t<s.t+.05)&&(r={p:o,...a})}return{wall:s&&s.front?s:null,hit:r}}Ze.addEventListener("pointerdown",n=>{if(fs()){let e=ds(_i/2,xi/2).hit;e&&e.t<9&&to(e.p);return}if(n.button)return;$n(),document.activeElement?.blur?.();try{Ze.setPointerCapture(n.pointerId)}catch{}if(Ni.set(n.pointerId,{x:n.clientX,y:n.clientY}),Ne=null,Ni.size===2&&fn&&Vt){let[e,i]=[...Ni.values()];rr={d:Math.hypot(e.x-i.x,e.y-i.y),w:Vt.d.w},yn=null;return}if(Ni.size>1)return;let t=ds(n.clientX,n.clientY).hit;yn={x:n.clientX,y:n.clientY,move:!1,hit:t,grab:null},fn&&t&&(t.p===Vt||!ni)&&(t.p!==Vt&&zn(t.p),yn.grab={x:t.x,y:t.y})});Ze.addEventListener("pointermove",n=>{if(fs()){Wc(-n.movementX,-n.movementY,.0022,.0022);return}let t=Ni.get(n.pointerId);if(!t){if(!ni){let s=ds(n.clientX,n.clientY).hit;Ze.style.cursor=s?fn?"grab":"pointer":""}return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,rr){let[s,r]=[...Ni.values()];s&&r&&ih(rr.w*Math.hypot(s.x-r.x,s.y-r.y)/rr.d);return}yn&&(!yn.move&&Math.hypot(n.clientX-yn.x,n.clientY-yn.y)<6||(yn.move||(yn.move=!0,_s()),yn.grab?(a1(n.clientX,n.clientY),Ze.style.cursor="grabbing"):ni?Wc(e,i,.0052,.0026):Wc(e,i,.0036,.0036)))});function td(n){if(!Ni.delete(n.pointerId))return;if(rr){Ni.size<2&&(rr=null,yn=null,tn());return}let t=yn;if(yn=null,Ze.style.cursor="",!t||n.type==="pointercancel"){t?.grab&&tn();return}if(t.move){t.grab&&tn();return}if(fn)t.hit?(t.hit.p===Vt&&ni&&to(Vt),zn(t.hit.p)):zn(null);else if(t.hit&&t.hit.t<14)to(t.hit.p);else if(!ni&&Ze.requestPointerLock)try{Ze.requestPointerLock()?.catch?.(()=>{})}catch{}}Ze.addEventListener("pointerup",td);Ze.addEventListener("pointercancel",td);document.addEventListener("pointerlockchange",()=>{et("cross").hidden=!fs(),fs()&&_s()});function a1(n,t){let e=ds(n,t).wall;if(!e||!Vt)return;let i=e.wall,s=e.u-yn.grab.x,r=e.v-yn.grab.y,o=Ae.filter(c=>c!==Vt&&c.d.wall===i.id).map(c=>c.d.v),a=o.find(c=>Math.abs(c-r)<.07);a!==void 0&&(r=a);let l=cs(Vt,i,s,r,Ae);l&&(Object.assign(Vt.d,{wall:i.id,...l}),Vt.place(),ge())}Ze.addEventListener("wheel",n=>{n.preventDefault(),fn&&Vt&&ih(Vt.d.w*(n.deltaY<0?1.05:.952))},{passive:!1});function ih(n){if(!Vt)return;let t={...Vt.d};Vt.d.w=us(Math.round(n*100)/100,.4,2.8),(!ms(Vt)||Math.hypot(Vt.d.u-t.u,Vt.d.v-t.v)>.8)&&(Vt.d=Object.assign(Vt.d,t),Vt.refresh()),et("size").value=Vt.d.w,sh(),tn(),ge()}{let n=et("joy"),t=et("knob"),e=null,i=r=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(r.clientX-o.left-a)/a,c=(r.clientY-o.top-a)/a,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),yi.x=Math.abs(l)<.12?0:l,yi.y=Math.abs(c)<.12?0:-c,t.style.transform=`translate(${l*a*.6}px,${c*a*.6}px)`};n.addEventListener("pointerdown",r=>{e=r.pointerId;try{n.setPointerCapture(e)}catch{}i(r),r.preventDefault()}),n.addEventListener("pointermove",r=>{r.pointerId===e&&i(r)});let s=r=>{r.pointerId===e&&(e=null,yi.x=yi.y=0,t.style.transform="")};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),ni&&document.body.classList.add("touch")}addEventListener("keydown",n=>{if(!lr){if(n.target.closest?.("input,textarea,select")){n.key==="Escape"&&n.target.blur();return}if(!(n.ctrlKey||n.metaKey||n.altKey))if(/^(Key[WASD]|Arrow|Shift)/.test(n.code)){if(fn&&Vt&&n.shiftKey&&n.code.startsWith("Arrow")){l1(n.code),n.preventDefault();return}gs.add(n.code),n.code.startsWith("Arrow")&&n.preventDefault()}else n.code==="KeyF"?Kf():n.code==="KeyG"?et("drawer").hidden||hh():n.code==="KeyM"?hr(et("big").hidden):n.code==="KeyE"?xs(!fn):n.key==="Escape"?Vt?zn(null):$n():(n.key==="Delete"||n.key==="Backspace")&&fn&&Vt&&nd(Vt)}});addEventListener("keyup",n=>gs.delete(n.code));addEventListener("blur",()=>gs.clear());function l1(n){let e=cs(Vt,Nn(Vt.d.wall),Vt.d.u+(n==="ArrowRight"?.05:n==="ArrowLeft"?-.05:0),Vt.d.v+(n==="ArrowUp"?.05:n==="ArrowDown"?-.05:0),Ae);e&&(Object.assign(Vt.d,e),Vt.place(),tn(),ge())}addEventListener("dragover",n=>{n.preventDefault()});addEventListener("drop",n=>{if(n.preventDefault(),!n.dataTransfer.files.length)return;let t=ds(n.clientX,n.clientY);Ba(n.dataTransfer.files,t.hit&&!t.hit.p.d.img?t.hit.p:null,t.wall)});addEventListener("paste",n=>{if(n.target.closest?.("input,textarea"))return;let t=[...n.clipboardData?.files||[]];t.length&&Ba(t,Vt&&!Vt.d.img?Vt:null)});var Gf=0;function De(n,t=4200,e,i){let s=et("toast");if(s.replaceChildren(n),e){let r=document.createElement("button");r.textContent=e,r.onclick=()=>{s.hidden=!0,i()},s.append(r)}s.hidden=!1,clearTimeout(Gf),Gf=setTimeout(()=>{s.hidden=!0},t)}function _s(){et("hint").hidden=!0}function $n(){et("big").hidden=!0,et("menu").hidden=!0,et("look").hidden=!0,et("setBtn").setAttribute("aria-expanded","false"),et("fileBtn").setAttribute("aria-expanded","false")}function xs(n){n===fn||n&&!Zn||(fn=n,n&&Ga(),n&&fs()&&document.exitPointerLock(),document.body.classList.toggle("edit",n),et("editBtn").textContent=n?"Готово":"Расставить портреты",et("editBtn").setAttribute("aria-pressed",n),et("addBtn").hidden=!n,n?(_s(),["yard","balcony"].includes(je(dt.x,dt.z,dt.lv))&&ka("hall"),Ae.length||De("Стены пустые. Нажмите «Добавить» и выберите картинки.")):zn(null),ge())}function sh(){Vt&&(et("sizeOut").textContent=`${Math.round(Vt.w*100)} × ${Math.round(Vt.h*100)} см`)}function zn(n){Vt&&(Vt.sel.visible=!1);let t=Vt;Vt=n,et("panel").hidden=!n,document.body.classList.toggle("has-sel",!!n),n&&(n.sel.visible=!0,et("pTitle").value=n.d.title,et("pSub").value=n.d.sub,et("size").value=n.d.w,sh(),rh()),(!!t!=!!n||n)&&eo(),ge()}function rh(){let n=Vt;et("pick").textContent=n.d.img?"Заменить картинку":"Выбрать картинку",et("pick").classList.toggle("main",!n.d.img),et("arRow").hidden=!n.d.img;for(let e of et("frames").children)e.setAttribute("aria-checked",e.dataset.id===n.d.frame);for(let e of et("ratios").children)e.setAttribute("aria-checked",e.dataset.id===n.d.ar);let t=n.cropped;et("shiftRow").hidden=!t,et("shiftL").textContent=t==="x"?"Кадр левее или правее":"Кадр выше или ниже",et("shift").value=n.d.shift}for(let n of ls){let t=document.createElement("button");t.type="button",t.dataset.id=n.id,t.setAttribute("role","radio"),t.title=n.name,t.setAttribute("aria-label",n.name),t.innerHTML=`<i style="background:${n.sw}"></i>`,t.onclick=()=>{let e=Vt.d.frame;Vt.d.frame=n.id,ms(Vt)||(Vt.d.frame=e,Vt.refresh(),De("С этой рамой портрет здесь не помещается.")),rh(),tn(),ge()},et("frames").append(t)}for(let n of et("ratios").children)n.onclick=()=>{let t=Vt.d.ar;Vt.d.ar=n.dataset.id,ms(Vt)||(Vt.d.ar=t,Vt.refresh(),De("Так портрет здесь не помещается. Уменьшите его.")),sh(),rh(),tn(),ge()};et("pTitle").oninput=n=>{Vt.d.title=n.target.value.slice(0,60),Vt.refresh(),tn(),ge()};et("pSub").oninput=n=>{Vt.d.sub=n.target.value.slice(0,80),Vt.refresh(),tn(),ge()};et("size").oninput=n=>ih(+n.target.value);et("shift").oninput=n=>{Vt.d.shift=+n.target.value,Vt.refresh(),tn(),ge()};var ed=null,oh=n=>{ed=n,et("file").value="",et("file").multiple=!n,et("file").click()};et("pick").onclick=()=>oh(Vt);et("addBtn").onclick=()=>oh(null);et("file").onchange=n=>Ba(n.target.files,ed);et("done").onclick=()=>zn(null);function nd(n){let t={...n.d},e=n.src;Fa(n),tn(),De("Портрет убран.",6e3,"Вернуть",()=>{let i=Oi(t);e&&i.setImage(e),ms(i),xs(!0),zn(i),tn()})}et("del").onclick=()=>nd(Vt);et("editBtn").onclick=()=>xs(!fn);et("sit").onclick=Kf;function id(){et("lx").value=On.x,et("ly").value=On.y,et("lf").checked=On.flip,et("lxo").textContent=Math.round(On.x*100)+"%",et("lyo").textContent=Math.round(On.y*100)+"%"}function Va(n){Object.assign(On,n),id();try{localStorage.setItem("hoichikov4_dom_look",JSON.stringify(On))}catch{}}et("lx").oninput=n=>Va({x:+n.target.value});et("ly").oninput=n=>Va({y:+n.target.value});et("lf").onchange=n=>Va({flip:n.target.checked});et("lr").onclick=()=>Va(jf);id();et("setBtn").onclick=()=>{let n=!et("look").hidden;$n(),et("look").hidden=n,et("setBtn").setAttribute("aria-expanded",!n)};et("fileBtn").onclick=()=>{let n=et("menu"),t=n.hidden;$n(),n.hidden=!t,et("fileBtn").setAttribute("aria-expanded",!n.hidden)};et("mSave").onclick=()=>{$n();let n={format:"hoichikov4-dom",version:1,items:Ae.map(i=>({...i.d,image:i.d.img?oo.get(i.d.id):void 0}))},t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));t.href=e,t.download="dom-portrety.json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e4)};et("mOpen").onclick=()=>{$n(),et("json").value="",et("json").click()};et("json").onchange=async n=>{let t=n.target.files[0];if(t)try{let e=JSON.parse(await t.text());if(e?.format!=="hoichikov4-dom"||!Array.isArray(e.items))throw 0;let i=ah();await ch(e.items.slice(0,120),s=>s.image),De("Расстановка открыта.",7e3,"Вернуть прежнюю",()=>lh(i))}catch{De("Файл не подошёл. Нужен файл, который сохранила эта страница.")}};et("mReset").onclick=async()=>{if(Bn)return $n(),Ha();$n();let n=ah();sd(),De("Развеска как в начале.",7e3,"Вернуть портреты",()=>lh(n))};et("mClear").onclick=()=>{$n();let n=ah();cr(),tn(),De("Стены пустые.",7e3,"Вернуть портреты",()=>lh(n))};var sd=()=>{let n=et("preset"),t=n?JSON.parse(n.textContent):Hc();if(n)return ch(t,e=>e.image);cr(),t.forEach(e=>Oi({...e,id:sr()})),tn()},ah=()=>Ae.map(n=>({d:{...n.d},src:n.src}));function cr(){for(zn(null);Ae.length;)Fa(Ae[0])}function lh(n){cr();for(let{d:t,src:e}of n){let i=Oi(t);e&&(i.setImage(e),i.refresh())}tn()}async function ch(n,t){let e=[];for(let i of n){let s=Yf(i);if(!s)continue;let r=null,o=s.img&&await t(i);if(typeof o=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(o))try{r=ao(await za(o),1280)}catch{}s.img=!!r,s.k=r?sr():void 0,e.push({d:s,c:r,s:o})}cr();for(let{d:i,c:s,s:r}of e){let o=Oi(i);s&&(o.setImage(s),qf(i.id,r.length<16e5?r:s.toDataURL("image/jpeg",.9))),o.refresh()}for(let i of Ae)ms(i);tn()}async function Ha(){let n=null;try{n=await Auth.rpc("dom_get",{p_token:Auth.token})}catch{return De("Портреты не загрузились. Проверьте интернет и обновите страницу.",8e3),!1}cr(),Xc=n?.rev||0,Oa.clear();let t=n?n.items:Zn?Hc():[];for(let e of t){let i=Yf(e);if(!i||!Zn&&!i.img)continue;let s=Oi(i);i.img&&(Oa.add(i.k),Auth.rpc("dom_image",{p_token:Auth.token,p_key:i.k}).then(async r=>{if(!/^data:image\/(jpeg|png|webp);base64,/.test(r||""))return;let o=ao(await za(r),1280);oo.set(i.id,r),s.d.k===i.k&&Ae.includes(s)&&(s.setImage(o),s.refresh(),ge())}).catch(()=>{}))}for(let e of Ae)ms(e);return ro=!1,et("pubBtn").hidden=!0,ge(),!0}async function rd(){let n=et("pubBtn");n.disabled=!0,n.textContent="Сохраняю…";try{for(let i of Ae)if(i.d.img&&!Oa.has(i.d.k)){let s=oo.get(i.d.id);for(let r=1280;s&&s.length>11e5&&r>500;r-=200)s=ao(i.src,r).toDataURL("image/jpeg",.84);await Auth.rpc("dom_image_put",{p_token:Auth.token,p_key:i.d.k,p_data:s}),Oa.add(i.d.k)}let t=Ae.map(({d:i})=>({wall:i.wall,u:i.u,v:i.v,w:i.w,ar:i.ar,frame:i.frame,title:i.title,sub:i.sub,shift:i.shift,ph:i.ph,img:i.img,k:i.img?i.k:void 0})),e=await Auth.rpc("dom_save",{p_token:Auth.token,p_items:t,p_rev:Xc});e.conflict?De("На сайте уже новая расстановка с другого устройства.",12e3,"Загрузить её",Ha):(Xc=e.rev,ro=!1,n.hidden=!0,De("Сохранено. Теперь это видят все, кто заходит в дом."))}catch(t){De("Не сохранилось: "+String(t.message||t).slice(0,120),8e3)}n.disabled=!1,n.textContent="Сохранить на сайте"}et("pubBtn").onclick=rd;function Vf(){Zn=!!(window.Auth&&Auth.isAdmin),et("editBtn").hidden=et("fileBtn").hidden=!Zn,Zn||(xs(!1),$n())}Bn&&(et("home").hidden=!1,et("editBtn").hidden=et("fileBtn").hidden=!0,et("mReset").textContent="Вернуть как на сайте",addEventListener("beforeunload",n=>{ro&&Zn&&n.preventDefault()}));var c1="http://www.w3.org/2000/svg",Le=(n,t,e,i)=>{let s=document.createElementNS(c1,n);for(let r in t)s.setAttribute(r,t[r]);return i&&(s.textContent=i),e?.append(s),s},h1="-32 -19.5 64 35",u1="-75 -75 150 152",f1={stairs:"Лестница",cab:"Зал заседаний",oval:"Овальный кабинет",uoval:"Жёлтая гостиная",hall:"Парадный холл"};function od(n,t){let e=(c,h,u)=>{c.dataset.room=h,c.setAttribute("tabindex",0),c.setAttribute("role","button"),c.setAttribute("aria-label",u);let f=()=>{hr(!1),ka(h)};c.onclick=p=>{p.stopPropagation(),f()},c.onkeydown=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),f())}},i=(c,h,u,f,p)=>{let x=u.split(" "),v=Le("text",{x:c,y:h-(x.length-1)*f*.55,"font-size":f},p);x.forEach((g,m)=>Le("tspan",{x:c,dy:m?f*1.1:0},v,g))};e(Le("rect",{x:-75,y:-75,width:150,height:152,class:"land"},n),"yard","Двор");let s=Le("g",{class:"deco"},n);for(let[c,h,u,f]of[[-2.8,15,5.6,59],[-37,15.6,74,3.4],[-36.5,-26,3,42],[33.5,-26,3,42],[-41.5,-28,78,3],[-1.5,-45,3,17],[-41.5,-33,3,5],[-26,37,52,2],[25,31,14,14],[-38.5,31.5,13,13]])Le("rect",{x:c,y:h,width:u,height:f},s);Le("circle",{cx:0,cy:50,r:9.5},s),Le("rect",{x:-72,y:-72,width:144,height:146,class:"fence"},s);let r=Le("g",{class:"wet"},n);Le("ellipse",{cx:34,cy:-47,rx:13,ry:8.5},r);for(let[c,h,u]of[[0,50,4.6],[-11.5,26,2.7],[11.5,26,2.7]])Le("circle",{cx:c,cy:h,r:u},r);if(Le("rect",{x:-51.9,y:-55.8,width:23.8,height:23.8,class:"maze"},n),Le("circle",{cx:0,cy:-48,r:4.3,class:"maze"},n),t){for(let[c,h,u]of[["gate",0,70],["maze",-40,-44],["pond",34,-47],["rotunda",0,-56]]){let f=Le("g",{class:"spot"},n);e(f,c,Ta[c].name),Le("rect",{x:h-13,y:u-5,width:26,height:10,class:"hit"},f),i(h,u+1,Ta[c].name,6,f)}Le("g",{class:"only-land"},n)}let o=[0,1].map(c=>{let h=Le("g",{},n);Le("path",{d:"M-30.5-8.5H-15.5V-17.5H-6.1V-8.5H6.1V-17.5H15.5V-8.5H30.5V8.5H-30.5z",class:"body"},h);for(let u in qn){let f=qn[u];if(!f.both&&(f.lv||0)!==c)continue;let p=f.a?Le("ellipse",{cx:f.cx,cy:f.cz,rx:f.a,ry:f.b},h):u==="balcony"?Le("rect",{x:-5.4,y:8.6,width:10.8,height:2.3},h):Le("rect",{x:f.x0,y:f.z0,width:f.x1-f.x0,height:f.z1-f.z0},h);e(p,u,f.name),t&&u!=="balcony"?i(f.a?f.cx:(f.x0+f.x1)/2,(f.a?f.cz:(f.z0+f.z1)/2)+.6,f1[u]||f.name,1.75,h):t&&i(0,10.3,"Балкон",1.6,h)}return h}),a=Le("g",{class:"ppl"},n),l=Le("path",{d:"M0-3L2.1 2.1L0 1L-2.1 2.1z",class:"dot"},n);return{svg:n,fl:o,ppl:a,dot:l,view(c){this.v=c,n.setAttribute("viewBox",c==="land"?u1:h1),o[0].style.display=c===1?"none":"",o[1].style.display=c===1?"":"none",n.classList.toggle("island",c==="land")}}}var Na=od(et("plan"),!1),Jr=od(et("bigPlan"),!0),d1=0;function ad(n){d1=n,Jr.view(n);for(let t of et("tabs").children)t.setAttribute("aria-pressed",t.dataset.v===String(n));ge()}for(let n of et("tabs").children)n.onclick=()=>ad(n.dataset.v==="land"?"land":+n.dataset.v);function hr(n){n&&($n(),fs()&&document.exitPointerLock(),ad(je(dt.x,dt.z,dt.lv)==="yard"?"land":dt.lv)),et("big").hidden=!n}et("mapBtn").onclick=()=>hr(!0);et("bigX").onclick=()=>hr(!1);et("big").onclick=n=>{n.target===et("big")&&hr(!1)};et("enter").onclick=()=>ka("hall");var Hf="",$c=null;function p1(){let n=je(dt.x,dt.z,dt.lv);if(n!==Hf){Hf=n,et("where").textContent=n==="yard"?Fc.name:qn[n].name;for(let s of document.querySelectorAll("#plan [data-room], #bigPlan [data-room]"))s.classList.toggle("on",s.dataset.room===n);n!=="yard"&&_s()}Na.view(n==="yard"&&Math.max(Math.abs(dt.x)/31,dt.z/15,-dt.z/19)>1?"land":dt.lv);for(let s of et("big").hidden?[Na]:[Na,Jr]){let r=s.v==="land"?2.3:1;s.dot.setAttribute("transform",`translate(${us(dt.x,-73,73)} ${us(dt.z,-73,75)}) scale(${s===Jr?r*.6:r}) rotate(${-dt.yaw*180/Math.PI})`),s.dot.style.display=s===Jr&&s.v!=="land"&&(s.v!==dt.lv||n==="yard")?"none":"";let o=s.ppl;for(;o.childNodes.length>un.size;)o.lastChild.remove();for(;o.childNodes.length<un.size;)Le("circle",{},o);let a=0;for(let l of un.values()){let c=o.childNodes[a++];c.setAttribute("cx",l.x.toFixed(1)),c.setAttribute("cy",l.z.toFixed(1)),c.setAttribute("r",r*.9),c.style.display=s.v==="land"||l.lv===s.v?"":"none"}}let t=!fn&&ds(_i/2,xi/2).hit,e=t&&t.t<5.5&&(t.p.d.title||t.p.d.sub||!t.p.d.img)?t.p:null;e!==$c&&($c=e,et("cap").hidden=!e,e&&(et("capT").textContent=e.d.title||(e.d.img?"":"Пустая рама"),et("capS").textContent=e.d.sub,et("hang").hidden=e.d.img||!Zn));let i=Qe?null:nh();if(i!==Ff||zf!==Qe){Ff=i,zf=Qe;let s=et("sit");s.hidden=!(i||Qe),s.textContent=Qe?"Встать":"Сесть"}et("drawer").hidden=!Bn||fn||n!=="oval"||Math.hypot(dt.x-kc.x,dt.z-kc.z)>1.35}et("hang").onclick=()=>{let n=$c;n&&(xs(!0),zn(n),oh(n))};var lr=!1;Bn&&(window.Site||(window.Site={toast:n=>De(n)}));function Jc(n){n!==lr&&(lr=n,et("gate").hidden=!n,document.body.classList.toggle("gated",n),n?(gs.clear(),yi.x=yi.y=0,et("note").hidden=!0,Wa()):(no=0,ge()))}et("gIn").onclick=()=>window.Auth?Auth.openLogin("login"):location.reload();et("gNew").onclick=()=>window.Auth?Auth.openLogin("register"):location.reload();var un=new Map,m1=(n,t)=>{let e=je(n.x,n.z,n.lv);return e==="yard"||e==="balcony"?t.includes("front")||t.includes("rear"):t.includes(Bc(e))},g1=n=>{for(let t of un.values())if(t.p===1&&t.lv===n.lv&&Math.hypot(t.tx-n.x,t.tz-n.z)<.3)return!0;return!1},no=0,La=!1,ld=Date.now(),or="",Wf=0;for(let n of["pointerdown","keydown","pointermove"])addEventListener(n,()=>{ld=Date.now()},{passive:!0});function Kc(n){let t=un.get(n);t&&(kn.remove(t.g),t.dispose(),un.delete(n),ge())}function Wa(){for(let n of[...un.keys()])Kc(n);if(cd(),!!or){or="";try{fetch(Auth.SUPABASE_URL+"/rest/v1/rpc/dom_leave",{method:"POST",keepalive:!0,headers:{apikey:Auth.SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_token:Auth.token})}).catch(()=>{})}catch{}}}function cd(){let n=un.size;et("who").hidden=!n,et("who").textContent="Рядом: "+n}async function hd(){if(La||!Bn||lr||!window.Auth?.me||document.hidden)return;La=!0;let n=Qe?1:0,t=[dt.x.toFixed(1),dt.z.toFixed(1),dt.yaw.toFixed(1),dt.lv,n].join(),e=t!==or;or=t;let i=Date.now();try{let s=await Auth.rpc("dom_tick",{p_token:Auth.token,p_x:+dt.x.toFixed(2),p_z:+dt.z.toFixed(2),p_yaw:+(dt.yaw%(2*Math.PI)).toFixed(2),p_lv:dt.lv,p_pose:n});if(Wf=0,lr||document.hidden){La=!1;return}let r=new Set,o=e;for(let a of Array.isArray(s)?s.slice(0,24):[]){if(typeof a.n!="string"||![a.x,a.z,a.r].every(Number.isFinite))continue;let l=a.n.slice(0,24),c=a.l===1?1:0;r.add(l);let h=un.get(l);h||(h=Pf(l),Object.assign(h,{x:a.x,z:a.z,yaw:a.r,tx:a.x,tz:a.z,tr:a.r,lv:c,k:1,walk:0}),un.set(l,h),kn.add(h.g),h.dt=1);let u=Math.hypot(a.x-h.x,a.z-h.z);Math.hypot(a.x-h.tx,a.z-h.tz)>.15&&(o=!0),(u>14||h.lv!==c&&u>7)&&(h.x=a.x,h.z=a.z),Object.assign(h,{fx:h.x,fz:h.z,fr:h.yaw,tx:a.x,tz:a.z,tr:a.r,p:a.p===1?1:0,lv:c,k:0}),h.dt=us((i-(h.at||i-1e3))/1e3,.6,3)*1.1,h.at=i}for(let a of[...un.keys()])r.has(a)||Kc(a);cd(),ge(),no=Date.now()+(un.size?o?1e3:2500:e?4e3:6e3)}catch(s){if(/Войдите/.test(s.message||"")){for(let r of[...un.keys()])Kc(r);or="",Jc(!0)}no=Date.now()+Math.min(6e4,5e3*2**Wf++)}La=!1}setInterval(()=>{if(Date.now()-ld>6e5){or&&Wa();return}Date.now()>=no&&hd()},250);addEventListener("pagehide",()=>{Bn&&Wa()});document.addEventListener("visibilitychange",()=>{Bn&&(document.hidden?Wa():no=0)});function _1(n){let t=!1;for(let e of un.values()){if(e.k>=1&&e.done)continue;e.k=Math.min(1,e.k+n/e.dt);let i=e.x,s=e.z;e.x=e.fx+(e.tx-e.fx)*e.k,e.z=e.fz+(e.tz-e.fz)*e.k,e.yaw=e.fr+th(e.fr,e.tr)*Math.min(1,e.k*2);let r=Math.hypot(e.x-i,e.z-s),o=e.p&&e.k>=1,a=o&&Zr.find(l=>l.lv===e.lv&&Math.hypot(l.x-e.x,l.z-e.z)<.3);e.walk=r>.002?e.walk+r*3.4:0,e.done=e.k>=1,e.g.position.set(e.x,as(e.x,e.z,e.lv),e.z),e.g.rotation.y=e.yaw,Vc(e,o?a?a.h:.5:0,e.walk),t=!0}return t}var ar=0,jc=0,io="",so=null,x1=jr.drawer.position.z;function y1(n){let t=jr.drawer,e=x1-ar*.3,i=e-t.position.z;return Math.abs(i)<.001?!1:(t.position.z+=Kr?i:i*Math.min(1,n*7),ar===.08&&Math.abs(i)<.006&&(ar=0),!0)}async function hh(){if(!window.Auth?.isAdmin)return ar=.08,ge(),De("Ящик заперт. Ключ есть только у администраторов сайта.");fs()&&document.exitPointerLock();let n;try{n=await Auth.rpc("dom_note_get",{p_token:Auth.token})}catch(t){return De(String(t.message||t).slice(0,120))}ar=1,ge(),jc=n.rev||0,io=n.body||"",et("noteT").value=so??io,et("noteBy").textContent=n.by?`Последним писал ${n.by}, ${new Date(n.at).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}`:"Записка пустая",ud(),et("note").hidden=!1,gs.clear(),ni||et("noteT").focus()}var ud=()=>{et("noteN").textContent=et("noteT").value.length+" из 4000",et("noteOk").disabled=et("noteT").value===io};function uh(){let n=et("noteT").value;so=n!==io?n:null,et("note").hidden=!0,ar=0,ge(),so!==null&&De("Записка не сохранена. Текст останется в ящике, пока открыта страница.")}et("noteT").oninput=ud;et("noteX").onclick=uh;et("drawer").onclick=hh;et("note").addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),uh())});et("noteOk").onclick=async()=>{let n=et("noteOk"),t=et("noteT").value;n.disabled=!0;try{let e=await Auth.rpc("dom_note_save",{p_token:Auth.token,p_body:t,p_rev:jc});if(e.conflict){De("Записку уже переписал другой администратор. Скопируйте свой текст, закройте ящик и откройте его снова.",9e3),so=null,n.disabled=!1;return}jc=e.rev,io=t,so=null,uh(),De("Записка лежит в ящике.")}catch(e){De("Не сохранилось: "+String(e.message||e).slice(0,120),7e3),n.disabled=!1}};addEventListener("resize",eo);Ze.addEventListener("webglcontextlost",n=>n.preventDefault());Ze.addEventListener("webglcontextrestored",()=>{Fn.shadowMap.needsUpdate=!0,ge()});et("hint").querySelector("p").textContent=ni?"Джойстик слева: идти. Палец по экрану: смотреть. На стулья можно сесть.":"W A S D: идти. Мышь: смотреть. F: сесть или встать. M: карта. Нажмите на портрет, чтобы подойти.";(async()=>{if(Bn){if(eo(),requestAnimationFrame(Zc),!window.Auth)return Jc(!0);await Auth.ready,Vf();let t=null;Auth.onChange(e=>{Vf();let i=e?e.username+e.role:"";Jc(!e),t!==i&&(t=i,e?Ha():(cr(),ro=!1,et("pubBtn").hidden=!0))});return}let n=null;try{n=await Qr.get("layout")}catch{}if(Array.isArray(n))for(let t of n){if(!Nn(t.wall))continue;let e=Oi(t);ms(e),t.img&&Qr.get("img:"+t.id).then(async i=>{if(!i)throw 0;oo.set(t.id,i),e.setImage(ao(await za(i),1280)),e.refresh(),ge()}).catch(()=>{t.img=!1,ge()})}else await sd();eo(),requestAnimationFrame(Zc)})();location.hash==="#test"&&(window.DOM3D={me:dt,list:Ae,scene:kn,cam:Ue,renderer:Fn,teleport:ka,setEdit:xs,select:zn,focus:to,useFiles:Ba,pick:ds,fit:cs,walls:ei,dirty:ge,get sel(){return Vt},load:ch,layout:Xf,keys:gs,joy:yi,seats:Zr,near:nh,sit:Jf,stand:Ga,look:On,zones:jr,lamps:qc,get seat(){return Qe},get eye(){return $r},siteLoad:Ha,publish:rd,get canEdit(){return Zn},collide:nr,others:un,net:hd,openDrawer:hh,bigMap:hr,mini:Na,bigP:Jr,groundAt:as,roomAt:je,get gated(){return lr},get noteText(){return et("noteT").value}});})();
