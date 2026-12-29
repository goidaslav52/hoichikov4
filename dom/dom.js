/* Собрано из dom/src. three.js: MIT, threejs.org */
(()=>{var of=0,gc=1,af=2;var Co=1,lf=2,Bn=3,oi=0,Fe=1,Ge=2,si=0,fs=1,_c=2,xc=3,vc=4,cf=5,Si=100,hf=101,uf=102,yc=103,Mc=104,ff=200,df=201,pf=202,mf=203,Va=204,Ga=205,gf=206,_f=207,xf=208,vf=209,yf=210,Mf=211,bf=212,Sf=213,wf=214,Tf=0,Ef=1,Af=2,Yr=3,Rf=4,Cf=5,Pf=6,If=7,Nl=0,Lf=1,Uf=2,An=0,Df=1,Nf=2,Of=3,Ff=4,zf=5,Bf=6,kf=7;var Kh=300,ms=301,gs=302,Ha=303,Wa=304,Po=306,Xs=1e3,He=1001,Xa=1002,Re=1003,bc=1004;var Ls=1005;var $e=1006,ia=1007;var Ti=1008;var ri=1009,Vf=1010,Gf=1011,Ol=1012,jh=1013,ii=1014,En=1015,qs=1016,Qh=1017,tu=1018,Ei=1020,Hf=1021,xn=1023,Wf=1024,Xf=1025,Ai=1026,_s=1027,eu=1028,nu=1029,qf=1030,iu=1031,su=1033,sa=33776,ra=33777,oa=33778,aa=33779,Sc=35840,wc=35841,Tc=35842,Ec=35843,ru=36196,Ac=37492,Rc=37496,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Uc=37812,Dc=37813,Nc=37814,Oc=37815,Fc=37816,zc=37817,Bc=37818,kc=37819,Vc=37820,Gc=37821,la=36492,Hc=36494,Wc=36495,Yf=36283,Xc=36284,qc=36285,Yc=36286;var Zr=2300,$r=2301,ca=2302,Zc=2400,$c=2401,Jc=2402;var Zf=3200,$f=3201,Fl=0,Jf=1,ni="",we="srgb",ci="srgb-linear",zl="display-p3",Io="display-p3-linear",Jr="linear",se="srgb",Kr="rec709",jr="p3";var Xi=7680;var Kc=519,Kf=512,jf=513,Qf=514,ou=515,td=516,ed=517,nd=518,id=519,jc=35044;var Qc="300 es",qa=1035,Vn=2e3,Qr=2001,ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ha=Math.PI/180,Ya=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function sd(n,t){return(n%t+t)%t}function ua(n,t,e){return(1-e)*n+e*t}function th(n){return(n&n-1)===0&&n!==0}function Za(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Us(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],g=i[5],x=i[8],y=s[0],_=s[3],m=s[6],w=s[1],v=s[4],S=s[7],L=s[2],R=s[5],C=s[8];return r[0]=o*y+a*w+l*L,r[3]=o*_+a*v+l*R,r[6]=o*m+a*S+l*C,r[1]=c*y+h*w+u*L,r[4]=c*_+h*v+u*R,r[7]=c*m+h*S+u*C,r[2]=d*y+g*w+x*L,r[5]=d*_+g*v+x*R,r[8]=d*m+g*S+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,g=c*r-o*l,x=e*u+i*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=g*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new $t;function au(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rd(){let n=to("canvas");return n.style.display="block",n}var eh={};function od(n){n in eh||(eh[n]=!0,console.warn(n))}var nh=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ih=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mr={[ci]:{transfer:Jr,primaries:Kr,toReference:n=>n,fromReference:n=>n},[we]:{transfer:se,primaries:Kr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Io]:{transfer:Jr,primaries:jr,toReference:n=>n.applyMatrix3(ih),fromReference:n=>n.applyMatrix3(nh)},[zl]:{transfer:se,primaries:jr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ih),fromReference:n=>n.applyMatrix3(nh).convertLinearToSRGB()}},ad=new Set([ci,Io]),ne={enabled:!0,_workingColorSpace:ci,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ad.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Mr[t].toReference,s=Mr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Mr[n].primaries},getTransfer:function(n){return n===ni?Jr:Mr[n].transfer}};function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qi,eo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=to("canvas")),qi.width=t.width,qi.height=t.height;let i=qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ds(e[i]/255)*255):e[i]=ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ld=0,no=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pa(s[o].image)):r.push(pa(s[o]))}else r=pa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,Je=class n extends ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=He,s=He,r=$e,o=Ti,a=xn,l=ri,c=n.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ws(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case He:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case He:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Kh;Je.DEFAULT_ANISOTROPY=1;var ae=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],g=l[5],x=l[9],y=l[2],_=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+_)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,S=(g+1)/2,L=(m+1)/2,R=(h+d)/4,C=(u+y)/4,z=(x+_)/4;return v>S&&v>L?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=R/i,r=C/i):S>L?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=R/s,r=z/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=z/r),this.set(i,s,r,e),this}let w=Math.sqrt((_-x)*(_-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(_-x)/w,this.y=(u-y)/w,this.z=(d-h)/w,this.w=Math.acos((c+g+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends ai{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Je(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new no(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends $a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},io=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=He,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ja=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=He,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],g=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=g,t[e+2]=x,t[e+3]=y;return}if(u!==y||l!==d||c!==g||h!==x){let _=1-a,m=l*d+c*g+h*x+u*y,w=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let L=Math.sqrt(v),R=Math.atan2(L,m*w);_=Math.sin(_*R)/L,a=Math.sin(a*R)/L}let S=a*w;if(l=l*_+d*S,c=c*_+g*S,h=h*_+x*S,u=u*_+y*S,_===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],g=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*g-c*d,t[e+1]=l*x+h*d+c*u-a*g,t[e+2]=c*x+h*g+a*d-l*u,t[e+3]=h*x-a*u-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u-d*g*x;break;case"YXZ":this._x=d*h*u+c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u+d*g*x;break;case"ZXY":this._x=d*h*u-c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u-d*g*x;break;case"ZYX":this._x=d*h*u-c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u+d*g*x;break;case"YZX":this._x=d*h*u+c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u-d*g*x;break;case"XZY":this._x=d*h*u-c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u+d*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(i>a&&i>u){let g=2*Math.sqrt(1+i-a-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>u){let g=2*Math.sqrt(1+a-i-u);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-i-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-e;return this._w=g*o+e*this._w,this._x=g*i+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new D,sh=new cn,Hn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Sr.subVectors(this.max,Ds),Yi.subVectors(t.a,Ds),Zi.subVectors(t.b,Ds),$i.subVectors(t.c,Ds),Jn.subVectors(Zi,Yi),Kn.subVectors($i,Zi),gi.subVectors(Yi,$i);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-gi.z,gi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,gi.z,0,-gi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-gi.y,gi.x,0];return!ga(e,Yi,Zi,$i,Sr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,Yi,Zi,$i,Sr))?!1:(wr.crossVectors(Jn,Kn),e=[wr.x,wr.y,wr.z],ga(e,Yi,Zi,$i,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new D,new D,new D,new D,new D,new D,new D,new D],mn=new D,br=new Hn,Yi=new D,Zi=new D,$i=new D,Jn=new D,Kn=new D,gi=new D,Ds=new D,Sr=new D,wr=new D,_i=new D;function ga(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_i.fromArray(n,r);let a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=i.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hd=new Hn,Ns=new D,_a=new D,Ri=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(_a)),this.expandByPoint(Ns.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new D,xa=new D,Tr=new D,jn=new D,va=new D,Er=new D,ya=new D,so=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xa.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(xa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=jn.dot(this.direction),l=-jn.dot(Tr),c=jn.lengthSq(),h=Math.abs(1-o*o),u,d,g,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,g=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),g=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xa).addScaledVector(Tr,d),g}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){va.subVectors(e,t),Er.subVectors(i,t),ya.crossVectors(va,Er);let o=this.direction.dot(ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let l=a*this.direction.dot(Er.crossVectors(jn,Er));if(l<0)return null;let c=a*this.direction.dot(va.cross(jn));if(c<0||l+c>o)return null;let h=-a*jn.dot(ya);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,g,x,y,_){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,g,x,y,_)}set(t,e,i,s,r,o,a,l,c,h,u,d,g,x,y,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=g,m[7]=x,m[11]=y,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,g=o*u,x=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+x*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=x+g*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,g=l*u,x=c*h,y=c*u;e[0]=d+y*a,e[4]=x*a-g,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,g=l*u,x=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,g=o*u,x=a*h,y=a*u;e[0]=l*h,e[4]=x*c-g,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=g*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,g=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=x*u+g,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*u+x,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,g=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=g*u-x,e[2]=x*u-g,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,i){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Qn.crossVectors(i,en),Qn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Qn.crossVectors(i,en)),Qn.normalize(),Ar.crossVectors(en,Qn),s[0]=Qn.x,s[4]=Ar.x,s[8]=en.x,s[1]=Qn.y,s[5]=Ar.y,s[9]=en.y,s[2]=Qn.z,s[6]=Ar.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],g=i[13],x=i[2],y=i[6],_=i[10],m=i[14],w=i[3],v=i[7],S=i[11],L=i[15],R=s[0],C=s[4],z=s[8],q=s[12],M=s[1],P=s[5],ot=s[9],lt=s[13],N=s[2],Y=s[6],Z=s[10],it=s[14],tt=s[3],Q=s[7],ct=s[11],ut=s[15];return r[0]=o*R+a*M+l*N+c*tt,r[4]=o*C+a*P+l*Y+c*Q,r[8]=o*z+a*ot+l*Z+c*ct,r[12]=o*q+a*lt+l*it+c*ut,r[1]=h*R+u*M+d*N+g*tt,r[5]=h*C+u*P+d*Y+g*Q,r[9]=h*z+u*ot+d*Z+g*ct,r[13]=h*q+u*lt+d*it+g*ut,r[2]=x*R+y*M+_*N+m*tt,r[6]=x*C+y*P+_*Y+m*Q,r[10]=x*z+y*ot+_*Z+m*ct,r[14]=x*q+y*lt+_*it+m*ut,r[3]=w*R+v*M+S*N+L*tt,r[7]=w*C+v*P+S*Y+L*Q,r[11]=w*z+v*ot+S*Z+L*ct,r[15]=w*q+v*lt+S*it+L*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],g=t[14],x=t[3],y=t[7],_=t[11],m=t[15];return x*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*g-i*l*g)+y*(+e*l*g-e*c*d+r*o*d-s*o*g+s*c*h-r*l*h)+_*(+e*c*u-e*a*g-r*o*u+i*o*g+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],g=t[11],x=t[12],y=t[13],_=t[14],m=t[15],w=u*_*c-y*d*c+y*l*g-a*_*g-u*l*m+a*d*m,v=x*d*c-h*_*c-x*l*g+o*_*g+h*l*m-o*d*m,S=h*y*c-x*u*c+x*a*g-o*y*g-h*a*m+o*u*m,L=x*u*l-h*y*l-x*a*d+o*y*d+h*a*_-o*u*_,R=e*w+i*v+s*S+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=w*C,t[1]=(y*d*r-u*_*r-y*s*g+i*_*g+u*s*m-i*d*m)*C,t[2]=(a*_*r-y*l*r+y*s*c-i*_*c-a*s*m+i*l*m)*C,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*g-i*l*g)*C,t[4]=v*C,t[5]=(h*_*r-x*d*r+x*s*g-e*_*g-h*s*m+e*d*m)*C,t[6]=(x*l*r-o*_*r-x*s*c+e*_*c+o*s*m-e*l*m)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*g+e*l*g)*C,t[8]=S*C,t[9]=(x*u*r-h*y*r-x*i*g+e*y*g+h*i*m-e*u*m)*C,t[10]=(o*y*r-x*a*r+x*i*c-e*y*c-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*g-e*a*g)*C,t[12]=L*C,t[13]=(h*y*s-x*u*s+x*i*d-e*y*d-h*i*_+e*u*_)*C,t[14]=(x*a*s-o*y*s-x*i*l+e*y*l+o*i*_-e*a*_)*C,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,g=r*h,x=r*u,y=o*h,_=o*u,m=a*u,w=l*c,v=l*h,S=l*u,L=i.x,R=i.y,C=i.z;return s[0]=(1-(y+m))*L,s[1]=(g+S)*L,s[2]=(x-v)*L,s[3]=0,s[4]=(g-S)*R,s[5]=(1-(d+m))*R,s[6]=(_+w)*R,s[7]=0,s[8]=(x+v)*C,s[9]=(_-w)*C,s[10]=(1-(d+y))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gn.copy(this);let c=1/r,h=1/o,u=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Vn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(a===Vn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Vn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,g=(i+s)*h,x,y;if(a===Vn)x=(o+r)*u,y=-2*u;else if(a===Qr)x=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ji=new D,gn=new ee,ud=new D(0,0,0),fd=new D(1,1,1),Qn=new D,Ar=new D,en=new D,rh=new ee,oh=new cn,Ke=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dd=0,ah=new D,Ki=new cn,On=new ee,Rr=new D,Os=new D,pd=new D,md=new cn,lh=new D(1,0,0),ch=new D(0,1,0),hh=new D(0,0,1),gd={type:"added"},_d={type:"removed"},Ma={type:"childadded",child:null},ba={type:"childremoved",child:null},Xe=class n extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Ke,i=new cn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new $t}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rr.copy(t):Rr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Os,Rr,this.up):On.lookAt(Rr,Os,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(On),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(gd),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new D(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new D,Fn=new D,Sa=new D,zn=new D,ji=new D,Qi=new D,uh=new D,wa=new D,Ta=new D,Ea=new D,ls=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Fn.subVectors(i,e),Sa.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Fn),l=_n.dot(Sa),c=Fn.dot(Fn),h=Fn.dot(Sa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-g-x,x,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(o,zn.y),l.addScaledVector(a,zn.z),l)}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Fn.subVectors(t,e),_n.cross(Fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),_n.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ji.subVectors(s,i),Qi.subVectors(r,i),wa.subVectors(t,i);let l=ji.dot(wa),c=Qi.dot(wa);if(l<=0&&c<=0)return e.copy(i);Ta.subVectors(t,s);let h=ji.dot(Ta),u=Qi.dot(Ta);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ji,o);Ea.subVectors(t,r);let g=ji.dot(Ea),x=Qi.dot(Ea);if(x>=0&&g<=x)return e.copy(r);let y=g*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Qi,a);let _=h*x-g*u;if(_<=0&&u-h>=0&&g-x>=0)return uh.subVectors(r,s),a=(u-h)/(u-h+(g-x)),e.copy(s).addScaledVector(uh,a);let m=1/(_+y+d);return o=y*m,a=d*m,e.copy(i).addScaledVector(ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Aa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=sd(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Aa(o,r,t+1/3),this.g=Aa(o,r,t),this.b=Aa(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let i=lu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ne.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ce(Ne.r*255,0,255))*65536+Math.round(Ce(Ne.g*255,0,255))*256+Math.round(Ce(Ne.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ne.copy(this),e);let i=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=we){ne.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,i=Ne.g,s=Ne.b;return t!==we?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Cr);let i=ua(ti.h,Cr.h,e),s=ua(ti.s,Cr.s,e),r=ua(ti.l,Cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new jt;jt.NAMES=lu;var xd=0,li=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=fs,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(i.blending=this.blending),this.side!==oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pe=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new D,Pr=new mt,We=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return od("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Us(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}};var ro=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oo=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},vd=0,ln=new ee,Ra=new Xe,ts=new D,nn=new Hn,Fs=new Hn,Se=new D,de=class n extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?oo:ro)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,i){return ln.makeTranslation(t,e,i),this.applyMatrix4(ln),this}scale(t,e,i){return ln.makeScale(t,e,i),this.applyMatrix4(ln),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(nn.min,Fs.min),nn.expandByPoint(Se),Se.addVectors(nn.max,Fs.max),nn.expandByPoint(Se)):(nn.expandByPoint(Fs.min),nn.expandByPoint(Fs.max))}nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Se));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Se.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(t,c),Se.add(ts)),s=Math.max(s,i.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let z=0;z<i.count;z++)a[z]=new D,l[z]=new D;let c=new D,h=new D,u=new D,d=new mt,g=new mt,x=new mt,y=new D,_=new D;function m(z,q,M){c.fromBufferAttribute(i,z),h.fromBufferAttribute(i,q),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,z),g.fromBufferAttribute(r,q),x.fromBufferAttribute(r,M),h.sub(c),u.sub(c),g.sub(d),x.sub(d);let P=1/(g.x*x.y-x.x*g.y);isFinite(P)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(P),_.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(P),a[z].add(y),a[q].add(y),a[M].add(y),l[z].add(_),l[q].add(_),l[M].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,q=w.length;z<q;++z){let M=w[z],P=M.start,ot=M.count;for(let lt=P,N=P+ot;lt<N;lt+=3)m(t.getX(lt+0),t.getX(lt+1),t.getX(lt+2))}let v=new D,S=new D,L=new D,R=new D;function C(z){L.fromBufferAttribute(s,z),R.copy(L);let q=a[z];v.copy(q),v.sub(L.multiplyScalar(L.dot(q))).normalize(),S.crossVectors(R,q);let P=S.dot(l[z])<0?-1:1;o.setXYZW(z,v.x,v.y,v.z,P)}for(let z=0,q=w.length;z<q;++z){let M=w[z],P=M.start,ot=M.count;for(let lt=P,N=P+ot;lt<N;lt+=3)C(t.getX(lt+0)),C(t.getX(lt+1)),C(t.getX(lt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,g=t.count;d<g;d+=3){let x=t.getX(d+0),y=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,_),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,_),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),g=0,x=0;for(let y=0,_=l.length;y<_;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*h;for(let m=0;m<h;m++)d[x++]=c[g++]}return new We(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],g=t(d,i);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=new ee,xi=new so,Ir=new Ri,dh=new D,es=new D,ns=new D,is=new D,Ca=new D,Lr=new D,Ur=new mt,Dr=new mt,Nr=new mt,ph=new D,mh=new D,gh=new D,Or=new D,Fr=new D,le=class extends Xe{constructor(t=new de,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ca.fromBufferAttribute(u,t),o?Lr.addScaledVector(Ca,h):Lr.addScaledVector(Ca.sub(e),h))}e.add(Lr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(Ir.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Ir,dh)===null||xi.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(fh.copy(r).invert(),xi.copy(t.ray).applyMatrix4(fh),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let _=d[x],m=o[_.materialIndex],w=Math.max(_.start,g.start),v=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let S=w,L=v;S<L;S+=3){let R=a.getX(S),C=a.getX(S+1),z=a.getX(S+2);s=zr(this,m,t,i,c,h,u,R,C,z),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let _=x,m=y;_<m;_+=3){let w=a.getX(_),v=a.getX(_+1),S=a.getX(_+2);s=zr(this,o,t,i,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let _=d[x],m=o[_.materialIndex],w=Math.max(_.start,g.start),v=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let S=w,L=v;S<L;S+=3){let R=S,C=S+1,z=S+2;s=zr(this,m,t,i,c,h,u,R,C,z),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let _=x,m=y;_<m;_+=3){let w=_,v=_+1,S=_+2;s=zr(this,o,t,i,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function yd(n,t,e,i,s,r,o,a){let l;if(t.side===Fe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===oi,a),l===null)return null;Fr.copy(a),Fr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fr);return c<e.near||c>e.far?null:{distance:c,point:Fr.clone(),object:n}}function zr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,es),n.getVertexPosition(l,ns),n.getVertexPosition(c,is);let h=yd(n,t,e,i,es,ns,is,Or);if(h){s&&(Ur.fromBufferAttribute(s,a),Dr.fromBufferAttribute(s,l),Nr.fromBufferAttribute(s,c),h.uv=ls.getInterpolation(Or,es,ns,is,Ur,Dr,Nr,new mt)),r&&(Ur.fromBufferAttribute(r,a),Dr.fromBufferAttribute(r,l),Nr.fromBufferAttribute(r,c),h.uv1=ls.getInterpolation(Or,es,ns,is,Ur,Dr,Nr,new mt)),o&&(ph.fromBufferAttribute(o,a),mh.fromBufferAttribute(o,l),gh.fromBufferAttribute(o,c),h.normal=ls.getInterpolation(Or,es,ns,is,ph,mh,gh,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};ls.getNormal(es,ns,is,u.normal),h.face=u}return h}var sn=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,g=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function x(y,_,m,w,v,S,L,R,C,z,q){let M=S/C,P=L/z,ot=S/2,lt=L/2,N=R/2,Y=C+1,Z=z+1,it=0,tt=0,Q=new D;for(let ct=0;ct<Z;ct++){let ut=ct*P-lt;for(let Mt=0;Mt<Y;Mt++){let zt=Mt*M-ot;Q[y]=zt*w,Q[_]=ut*v,Q[m]=N,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[_]=0,Q[m]=R>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Mt/C),u.push(1-ct/z),it+=1}}for(let ct=0;ct<z;ct++)for(let ut=0;ut<C;ut++){let Mt=d+ut+Y*ct,zt=d+ut+Y*(ct+1),K=d+(ut+1)+Y*(ct+1),ht=d+(ut+1)+Y*ct;l.push(Mt,zt,ht),l.push(zt,K,ht),tt+=6}a.addGroup(g,tt,q),g+=tt,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ve(n){let t={};for(let e=0;e<n.length;e++){let i=xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Md(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cu(n){return n.getRenderTarget()===null?n.outputColorSpace:ne.workingColorSpace}var bd={clone:xs,merge:Ve},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ao=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new D,_h=new mt,xh=new mt,Oe=class extends ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,_h,xh),e.subVectors(xh,_h)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,Ka=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new Oe(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new Oe(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new Oe(ss,rs,t,e);a.layers=this.layers,this.add(a);let l=new Oe(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new Oe(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,g),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},lo=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ja=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:si});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=$e),new Ka(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Pa=new D,Td=new D,Ed=new $t,kn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Pa.subVectors(i,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Pa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ed.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new Ri,Br=new D,Zs=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],g=s[8],x=s[9],y=s[10],_=s[11],m=s[12],w=s[13],v=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,_-g,S-m).normalize(),i[1].setComponents(l+r,d+c,_+g,S+m).normalize(),i[2].setComponents(l+o,d+h,_+x,S+w).normalize(),i[3].setComponents(l-o,d-h,_-x,S-w).normalize(),i[4].setComponents(l-a,d-u,_-y,S-v).normalize(),e===Vn)i[5].setComponents(l+a,d+u,_+y,S+v).normalize();else if(e===Qr)i[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ad(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,g=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,d),c.onUploadCallback();let y;if(u instanceof Float32Array)y=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=n.SHORT;else if(u instanceof Uint32Array)y=n.UNSIGNED_INT;else if(u instanceof Int32Array)y=n.INT;else if(u instanceof Int8Array)y=n.BYTE;else if(u instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,h,u){let d=h.array,g=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,c),g.count===-1&&x.length===0&&n.bufferSubData(u,0,d),x.length!==0){for(let y=0,_=x.length;y<_;y++){let m=x[y];e?n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}g.count!==-1&&(e?n.bufferSubData(u,g.offset*d.BYTES_PER_ELEMENT,d,g.offset,g.count):n.bufferSubData(u,g.offset*d.BYTES_PER_ELEMENT,d.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var rn=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,g=[],x=[],y=[],_=[];for(let m=0;m<h;m++){let w=m*d-o;for(let v=0;v<c;v++){let S=v*u-r;x.push(S,-w,0),y.push(0,0,1),_.push(v/a),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let v=w+c*m,S=w+c*(m+1),L=w+1+c*(m+1),R=w+1+c*m;g.push(v,S,R),g.push(S,L,R)}this.setIndex(g),this.setAttribute("position",new Qt(x,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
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
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qd=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`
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
}`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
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
}`,Rp=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,tg=`#define TOON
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
}`,eg=`#define TOON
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
}`,ng=`uniform float size;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,ag=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Rd,alphahash_pars_fragment:Cd,alphamap_fragment:Pd,alphamap_pars_fragment:Id,alphatest_fragment:Ld,alphatest_pars_fragment:Ud,aomap_fragment:Dd,aomap_pars_fragment:Nd,batching_pars_vertex:Od,batching_vertex:Fd,begin_vertex:zd,beginnormal_vertex:Bd,bsdfs:kd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:qd,color_fragment:Yd,color_pars_fragment:Zd,color_pars_vertex:$d,color_vertex:Jd,common:Kd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:Qd,displacementmap_pars_vertex:tp,displacementmap_vertex:ep,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:op,envmap_common_pars_fragment:ap,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:Mp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:fp,fog_fragment:dp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_fragment:gp,lightmap_pars_fragment:_p,lights_lambert_fragment:xp,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Sp,lights_phong_fragment:wp,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Pp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:Dp,map_fragment:Np,map_pars_fragment:Op,map_particle_fragment:Fp,map_particle_pars_fragment:zp,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Vp,morphcolor_vertex:Gp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:$p,normal_vertex:Jp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:tm,iridescence_pars_fragment:em,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:om,dithering_pars_fragment:am,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:fm,shadowmask_pars_fragment:dm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:_m,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:bm,transmission_pars_fragment:Sm,uv_pars_fragment:wm,uv_pars_vertex:Tm,uv_vertex:Em,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Pm,backgroundCube_frag:Im,cube_vert:Lm,cube_frag:Um,depth_vert:Dm,depth_frag:Nm,distanceRGBA_vert:Om,distanceRGBA_frag:Fm,equirect_vert:zm,equirect_frag:Bm,linedashed_vert:km,linedashed_frag:Vm,meshbasic_vert:Gm,meshbasic_frag:Hm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:$m,meshphong_vert:Jm,meshphong_frag:Km,meshphysical_vert:jm,meshphysical_frag:Qm,meshtoon_vert:tg,meshtoon_frag:eg,points_vert:ng,points_frag:ig,shadow_vert:sg,shadow_frag:rg,sprite_vert:og,sprite_frag:ag},bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Tn={basic:{uniforms:Ve([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ve([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ve([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ve([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ve([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ve([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ve([bt.points,bt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ve([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ve([bt.common,bt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ve([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ve([bt.sprite,bt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ve([bt.common,bt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ve([bt.lights,bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Tn.physical={uniforms:Ve([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var kr={r:0,b:0,g:0},yi=new Ke,lg=new ee;function cg(n,t,e,i,s,r,o){let a=new jt(0),l=r===!0?0:1,c,h,u=null,d=0,g=null;function x(_,m){let w=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?y(a,l):v&&v.isColor&&(y(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Po)?(h===void 0&&(h=new le(new sn(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:xs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(m.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(yi)),h.material.toneMapped=ne.getTransfer(v.colorSpace)!==se,(u!==v||d!==v.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,g=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new le(new rn(2,2),new Rn({name:"BackgroundMaterial",uniforms:xs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,g=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function y(_,m){_.getRGB(kr,cu(n)),i.buffers.color.setClear(kr.r,kr.g,kr.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(_,m=1){a.set(_),l=m,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,y(a,l)},render:x}}function hg(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=_(null),c=l,h=!1;function u(N,Y,Z,it,tt){let Q=!1;if(o){let ct=y(it,Z,Y);c!==ct&&(c=ct,g(c.object)),Q=m(N,it,Z,tt),Q&&w(N,it,Z,tt)}else{let ct=Y.wireframe===!0;(c.geometry!==it.id||c.program!==Z.id||c.wireframe!==ct)&&(c.geometry=it.id,c.program=Z.id,c.wireframe=ct,Q=!0)}tt!==null&&e.update(tt,n.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,z(N,Y,Z,it),tt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(tt).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function g(N){return i.isWebGL2?n.bindVertexArray(N):r.bindVertexArrayOES(N)}function x(N){return i.isWebGL2?n.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function y(N,Y,Z){let it=Z.wireframe===!0,tt=a[N.id];tt===void 0&&(tt={},a[N.id]=tt);let Q=tt[Y.id];Q===void 0&&(Q={},tt[Y.id]=Q);let ct=Q[it];return ct===void 0&&(ct=_(d()),Q[it]=ct),ct}function _(N){let Y=[],Z=[],it=[];for(let tt=0;tt<s;tt++)Y[tt]=0,Z[tt]=0,it[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:Z,attributeDivisors:it,object:N,attributes:{},index:null}}function m(N,Y,Z,it){let tt=c.attributes,Q=Y.attributes,ct=0,ut=Z.getAttributes();for(let Mt in ut)if(ut[Mt].location>=0){let K=tt[Mt],ht=Q[Mt];if(ht===void 0&&(Mt==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),Mt==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor)),K===void 0||K.attribute!==ht||ht&&K.data!==ht.data)return!0;ct++}return c.attributesNum!==ct||c.index!==it}function w(N,Y,Z,it){let tt={},Q=Y.attributes,ct=0,ut=Z.getAttributes();for(let Mt in ut)if(ut[Mt].location>=0){let K=Q[Mt];K===void 0&&(Mt==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),Mt==="instanceColor"&&N.instanceColor&&(K=N.instanceColor));let ht={};ht.attribute=K,K&&K.data&&(ht.data=K.data),tt[Mt]=ht,ct++}c.attributes=tt,c.attributesNum=ct,c.index=it}function v(){let N=c.newAttributes;for(let Y=0,Z=N.length;Y<Z;Y++)N[Y]=0}function S(N){L(N,0)}function L(N,Y){let Z=c.newAttributes,it=c.enabledAttributes,tt=c.attributeDivisors;Z[N]=1,it[N]===0&&(n.enableVertexAttribArray(N),it[N]=1),tt[N]!==Y&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,Y),tt[N]=Y)}function R(){let N=c.newAttributes,Y=c.enabledAttributes;for(let Z=0,it=Y.length;Z<it;Z++)Y[Z]!==N[Z]&&(n.disableVertexAttribArray(Z),Y[Z]=0)}function C(N,Y,Z,it,tt,Q,ct){ct===!0?n.vertexAttribIPointer(N,Y,Z,tt,Q):n.vertexAttribPointer(N,Y,Z,it,tt,Q)}function z(N,Y,Z,it){if(i.isWebGL2===!1&&(N.isInstancedMesh||it.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let tt=it.attributes,Q=Z.getAttributes(),ct=Y.defaultAttributeValues;for(let ut in Q){let Mt=Q[ut];if(Mt.location>=0){let zt=tt[ut];if(zt===void 0&&(ut==="instanceMatrix"&&N.instanceMatrix&&(zt=N.instanceMatrix),ut==="instanceColor"&&N.instanceColor&&(zt=N.instanceColor)),zt!==void 0){let K=zt.normalized,ht=zt.itemSize,Rt=e.get(zt);if(Rt===void 0)continue;let yt=Rt.buffer,vt=Rt.type,ft=Rt.bytesPerElement,kt=i.isWebGL2===!0&&(vt===n.INT||vt===n.UNSIGNED_INT||zt.gpuType===jh);if(zt.isInterleavedBufferAttribute){let It=zt.data,I=It.stride,dt=zt.offset;if(It.isInstancedInterleavedBuffer){for(let st=0;st<Mt.locationSize;st++)L(Mt.location+st,It.meshPerAttribute);N.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let st=0;st<Mt.locationSize;st++)S(Mt.location+st);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let st=0;st<Mt.locationSize;st++)C(Mt.location+st,ht/Mt.locationSize,vt,K,I*ft,(dt+ht/Mt.locationSize*st)*ft,kt)}else{if(zt.isInstancedBufferAttribute){for(let It=0;It<Mt.locationSize;It++)L(Mt.location+It,zt.meshPerAttribute);N.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let It=0;It<Mt.locationSize;It++)S(Mt.location+It);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let It=0;It<Mt.locationSize;It++)C(Mt.location+It,ht/Mt.locationSize,vt,K,ht*ft,ht/Mt.locationSize*It*ft,kt)}}else if(ct!==void 0){let K=ct[ut];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(Mt.location,K);break;case 3:n.vertexAttrib3fv(Mt.location,K);break;case 4:n.vertexAttrib4fv(Mt.location,K);break;default:n.vertexAttrib1fv(Mt.location,K)}}}}R()}function q(){ot();for(let N in a){let Y=a[N];for(let Z in Y){let it=Y[Z];for(let tt in it)x(it[tt].object),delete it[tt];delete Y[Z]}delete a[N]}}function M(N){if(a[N.id]===void 0)return;let Y=a[N.id];for(let Z in Y){let it=Y[Z];for(let tt in it)x(it[tt].object),delete it[tt];delete Y[Z]}delete a[N.id]}function P(N){for(let Y in a){let Z=a[Y];if(Z[N.id]===void 0)continue;let it=Z[N.id];for(let tt in it)x(it[tt].object),delete it[tt];delete Z[N.id]}}function ot(){lt(),h=!0,c!==l&&(c=l,g(c.object))}function lt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:ot,resetDefaultState:lt,dispose:q,releaseStatesOfGeometry:M,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:S,disableUnusedAttributes:R}}function ug(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let g,x;if(s)g=n,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{g.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let y=0;y<d;y++)x+=u[y];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function fg(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,S=o||t.has("OES_texture_float"),L=v&&S,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:_,maxVaryings:m,maxFragmentUniforms:w,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:L,maxSamples:R}}function dg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,g){let x=u.clippingPlanes,y=u.clipIntersection,_=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!_)r?h(null):c();else{let w=r?0:i,v=w*4,S=m.clippingState||null;l.value=S,S=h(x,d,v,g);for(let L=0;L!==v;++L)S[L]=e[L];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,g,x){let y=u!==null?u.length:0,_=null;if(y!==0){if(_=l.value,x!==!0||_===null){let m=g+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(_===null||_.length<m)&&(_=new Float32Array(m));for(let v=0,S=g;v!==y;++v,S+=4)o.copy(u[v]).applyMatrix4(w,a),o.normal.toArray(_,S),_[S+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}function pg(n){let t=new WeakMap;function e(o,a){return a===Ha?o.mapping=ms:a===Wa&&(o.mapping=gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ha||a===Wa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ja(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var co=class extends ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,vh=[.125,.215,.35,.446,.526,.582],wi=20,Ia=new co,yh=new jt,La=null,Ua=0,Da=0,bi=(1+Math.sqrt(5))/2,os=1/bi,Mh=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,bi,os),new D(0,bi,-os),new D(os,0,bi),new D(-os,0,bi),new D(bi,os,0),new D(-bi,os,0)],ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){La=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Ua,Da),t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:qs,format:xn,colorSpace:ci,depthBuffer:!1},s=bh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(r)),this._blurMaterial=gg(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,i,s){let a=new Oe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(yh),h.toneMapping=An,h.autoClear=!1;let g=new Pe({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),x=new le(new sn,g),y=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,y=!0):(g.color.copy(yh),y=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;Vr(s,w*v,m>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Vr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ia)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Mh[(s-1)%Mh.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],c),d=c.uniforms,g=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*wi-1),y=r/x,_=isFinite(r)?1+Math.floor(h*y):wi;_>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${wi}`);let m=[],w=0;for(let C=0;C<wi;++C){let z=C/y,q=Math.exp(-z*z/2);m.push(q),C===0?w+=q:C<_&&(w+=2*q)}for(let C=0;C<m.length;C++)m[C]=m[C]/w;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let S=this._sizeLods[s],L=3*S*(s>v-cs?s-v+cs:0),R=4*(this._cubeSize-S);Vr(e,L,R,3*S,2*S),l.setRenderTarget(e),l.render(u,Ia)}};function mg(n){let t=[],e=[],i=[],s=n,r=n-cs+1+vh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-cs?l=vh[o-n+cs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,x=6,y=3,_=2,m=1,w=new Float32Array(y*x*g),v=new Float32Array(_*x*g),S=new Float32Array(m*x*g);for(let R=0;R<g;R++){let C=R%3*2/3-1,z=R>2?0:-1,q=[C,z,0,C+2/3,z,0,C+2/3,z+1,0,C,z,0,C+2/3,z+1,0,C,z+1,0];w.set(q,y*x*R),v.set(d,_*x*R);let M=[R,R,R,R,R,R];S.set(M,m*x*R)}let L=new de;L.setAttribute("position",new We(w,y)),L.setAttribute("uv",new We(v,_)),L.setAttribute("faceIndex",new We(S,m)),t.push(L),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bh(n,t,e){let i=new Gn(n,t,e);return i.texture.mapping=Po,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function gg(n,t,e){let i=new Float32Array(wi),s=new D(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Sh(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function wh(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function _g(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ha||l===Wa,h=l===ms||l===gs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new ho(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ho(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function xg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vg(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let y=d.morphAttributes[x];for(let _=0,m=y.length;_<m;_++)t.remove(y[_])}d.removeEventListener("dispose",o),delete s[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let g=u.morphAttributes;for(let x in g){let y=g[x];for(let _=0,m=y.length;_<m;_++)t.update(y[_],n.ARRAY_BUFFER)}}function c(u){let d=[],g=u.index,x=u.attributes.position,y=0;if(g!==null){let w=g.array;y=g.version;for(let v=0,S=w.length;v<S;v+=3){let L=w[v+0],R=w[v+1],C=w[v+2];d.push(L,R,R,C,C,L)}}else if(x!==void 0){let w=x.array;y=x.version;for(let v=0,S=w.length/3-1;v<S;v+=3){let L=v+0,R=v+1,C=v+2;d.push(L,R,R,C,C,L)}}else return;let _=new(au(d)?oo:ro)(d,1);_.version=y;let m=r.get(u);m&&t.remove(m),r.set(u,_)}function h(u){let d=r.get(u);if(d){let g=u.index;g!==null&&d.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function yg(n,t,e,i){let s=i.isWebGL2,r;function o(g){r=g}let a,l;function c(g){a=g.type,l=g.bytesPerElement}function h(g,x){n.drawElements(r,x,a,g*l),e.update(x,r,1)}function u(g,x,y){if(y===0)return;let _,m;if(s)_=n,m="drawElementsInstanced";else if(_=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",_===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[m](r,x,a,g*l,y),e.update(x,r,y)}function d(g,x,y){if(y===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<y;m++)this.render(g[m]/l,x[m]);else{_.multiDrawElementsWEBGL(r,x,0,a,g,0,y);let m=0;for(let w=0;w<y;w++)m+=x[w];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Mg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bg(n,t){return n[0]-t[0]}function Sg(n,t){return Math.abs(t[1])-Math.abs(n[1])}function wg(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new ae,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,y=r.get(h);if(y===void 0||y.count!==x){let ot=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",ot)};y!==void 0&&y.texture.dispose();let _=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],R=0;_===!0&&(R=1),m===!0&&(R=2),w===!0&&(R=3);let C=h.attributes.position.count*R,z=1;C>t.maxTextureSize&&(z=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let q=new Float32Array(C*z*4*x),M=new io(q,C,z,x);M.type=En,M.needsUpdate=!0;let P=R*4;for(let lt=0;lt<x;lt++){let N=v[lt],Y=S[lt],Z=L[lt],it=C*z*4*lt;for(let tt=0;tt<N.count;tt++){let Q=tt*P;_===!0&&(o.fromBufferAttribute(N,tt),q[it+Q+0]=o.x,q[it+Q+1]=o.y,q[it+Q+2]=o.z,q[it+Q+3]=0),m===!0&&(o.fromBufferAttribute(Y,tt),q[it+Q+4]=o.x,q[it+Q+5]=o.y,q[it+Q+6]=o.z,q[it+Q+7]=0),w===!0&&(o.fromBufferAttribute(Z,tt),q[it+Q+8]=o.x,q[it+Q+9]=o.y,q[it+Q+10]=o.z,q[it+Q+11]=Z.itemSize===4?o.w:1)}}y={count:x,texture:M,size:new mt(C,z)},r.set(h,y),h.addEventListener("dispose",ot)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let _=0;for(let w=0;w<d.length;w++)_+=d[w];let m=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let g=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==g){x=[];for(let v=0;v<g;v++)x[v]=[v,0];i[h.id]=x}for(let v=0;v<g;v++){let S=x[v];S[0]=v,S[1]=d[v]}x.sort(Sg);for(let v=0;v<8;v++)v<g&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(bg);let y=h.morphAttributes.position,_=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let S=a[v],L=S[0],R=S[1];L!==Number.MAX_SAFE_INTEGER&&R?(y&&h.getAttribute("morphTarget"+v)!==y[L]&&h.setAttribute("morphTarget"+v,y[L]),_&&h.getAttribute("morphNormal"+v)!==_[L]&&h.setAttribute("morphNormal"+v,_[L]),s[v]=R,m+=R):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),_&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let w=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",w),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Tg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var uo=class extends Je{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ai,h!==Ai&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ai&&(i=ii),i===void 0&&h===_s&&(i=Ei),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Re,this.minFilter=l!==void 0?l:Re,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},uu=new Je,fu=new uo(1,1);fu.compareFunction=ou;var du=new io,pu=new Ja,mu=new lo,Th=[],Eh=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Ts(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Me(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lo(n,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Eg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2fv(this.addr,t),Me(e,t)}}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;n.uniform3fv(this.addr,t),Me(e,t)}}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4fv(this.addr,t),Me(e,t)}}function Pg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;Ch.set(i),n.uniformMatrix2fv(this.addr,!1,Ch),Me(e,i)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;Rh.set(i),n.uniformMatrix3fv(this.addr,!1,Rh),Me(e,i)}}function Lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,i))return;Ah.set(i),n.uniformMatrix4fv(this.addr,!1,Ah),Me(e,i)}}function Ug(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2iv(this.addr,t),Me(e,t)}}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3iv(this.addr,t),Me(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4iv(this.addr,t),Me(e,t)}}function Fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;n.uniform2uiv(this.addr,t),Me(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;n.uniform3uiv(this.addr,t),Me(e,t)}}function kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;n.uniform4uiv(this.addr,t),Me(e,t)}}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?fu:uu;e.setTexture2D(t||r,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pu,s)}function Hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mu,s)}function Wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||du,s)}function Xg(n){switch(n){case 5126:return Eg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Ug;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return Fg;case 36294:return zg;case 36295:return Bg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(n,t){n.uniform1fv(this.addr,t)}function Yg(n,t){let e=Ts(t,this.size,2);n.uniform2fv(this.addr,e)}function Zg(n,t){let e=Ts(t,this.size,3);n.uniform3fv(this.addr,e)}function $g(n,t){let e=Ts(t,this.size,4);n.uniform4fv(this.addr,e)}function Jg(n,t){let e=Ts(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Kg(n,t){let e=Ts(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jg(n,t){let e=Ts(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qg(n,t){n.uniform1iv(this.addr,t)}function t0(n,t){n.uniform2iv(this.addr,t)}function e0(n,t){n.uniform3iv(this.addr,t)}function n0(n,t){n.uniform4iv(this.addr,t)}function i0(n,t){n.uniform1uiv(this.addr,t)}function s0(n,t){n.uniform2uiv(this.addr,t)}function r0(n,t){n.uniform3uiv(this.addr,t)}function o0(n,t){n.uniform4uiv(this.addr,t)}function a0(n,t,e){let i=this.cache,s=t.length,r=Lo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||uu,r[o])}function l0(n,t,e){let i=this.cache,s=t.length,r=Lo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pu,r[o])}function c0(n,t,e){let i=this.cache,s=t.length,r=Lo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mu,r[o])}function h0(n,t,e){let i=this.cache,s=t.length,r=Lo(e,s);ye(i,r)||(n.uniform1iv(this.addr,r),Me(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||du,r[o])}function u0(n){switch(n){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return $g;case 35674:return Jg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}var Qa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},tl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Na=/(\w+)(\])?(\[|\.)?/g;function Ph(n,t){n.seq.push(t),n.map[t.id]=t}function f0(n,t,e){let i=n.name,s=i.length;for(Na.lastIndex=0;;){let r=Na.exec(i),o=Na.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ph(e,c===void 0?new Qa(a,n,t):new tl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new el(a),Ph(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ih(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var d0=37297,p0=0;function m0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function g0(n){let t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(n),i;switch(t===e?i="":t===jr&&e===Kr?i="LinearDisplayP3ToLinearSRGB":t===Kr&&e===jr&&(i="LinearSRGBToLinearDisplayP3"),n){case ci:case Io:return[i,"LinearTransferOETF"];case we:case zl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Lh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m0(n.getShaderSource(t),o)}else return s}function _0(n,t){let e=g0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function x0(n,t){let e;switch(t){case Df:e="Linear";break;case Nf:e="Reinhard";break;case Of:e="OptimizedCineon";break;case Ff:e="ACESFilmic";break;case Bf:e="AgX";break;case kf:e="Neutral";break;case zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function v0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hs).join(`
`)}function y0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function M0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function hs(n){return n!==""}function Uh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(S0,T0)}var w0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function T0(n,t){let e=Zt[t];if(e===void 0){let i=w0.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(n){return n.replace(E0,A0)}function A0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function R0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Co?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===lf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function C0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function I0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Lf:t="ENVMAP_BLENDING_MIX";break;case Uf:t="ENVMAP_BLENDING_ADD";break}return t}function L0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function U0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=R0(e),c=C0(e),h=P0(e),u=I0(e),d=L0(e),g=e.isWebGL2?"":v0(e),x=y0(e),y=M0(r),_=s.createProgram(),m,w,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(hs).join(`
`),m.length>0&&(m+=`
`),w=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(hs).join(`
`),w.length>0&&(w+=`
`)):(m=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),w=[g,Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Zt.tonemapping_pars_fragment:"",e.toneMapping!==An?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=nl(o),o=Uh(o,e),o=Dh(o,e),a=nl(a),a=Uh(a,e),a=Dh(a,e),o=Nh(o),a=Nh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let S=v+m+o,L=v+w+a,R=Ih(s,s.VERTEX_SHADER,S),C=Ih(s,s.FRAGMENT_SHADER,L);s.attachShader(_,R),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(ot){if(n.debug.checkShaderErrors){let lt=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(R).trim(),Y=s.getShaderInfoLog(C).trim(),Z=!0,it=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,C);else{let tt=Lh(s,R,"vertex"),Q=Lh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+ot.name+`
Material Type: `+ot.type+`

Program Info Log: `+lt+`
`+tt+`
`+Q)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(N===""||Y==="")&&(it=!1);it&&(ot.diagnostics={runnable:Z,programLog:lt,vertexShader:{log:N,prefix:m},fragmentShader:{log:Y,prefix:w}})}s.deleteShader(R),s.deleteShader(C),q=new ps(s,_),M=b0(s,_)}let q;this.getUniforms=function(){return q===void 0&&z(this),q};let M;this.getAttributes=function(){return M===void 0&&z(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,d0)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}var D0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sl(t),e.set(t,i)),i}},sl=class{constructor(t){this.id=D0++,this.code=t,this.usedTimes=0}};function N0(n,t,e,i,s,r,o){let a=new Ys,l=new il,c=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,g=s.vertexTextures,x=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,P,ot,lt,N){let Y=lt.fog,Z=N.geometry,it=M.isMeshStandardMaterial?lt.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||it),Q=tt&&tt.mapping===Po?tt.image.height:null,ct=y[M.type];M.precision!==null&&(x=s.getMaxPrecision(M.precision),x!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",x,"instead."));let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=ut!==void 0?ut.length:0,zt=0;Z.morphAttributes.position!==void 0&&(zt=1),Z.morphAttributes.normal!==void 0&&(zt=2),Z.morphAttributes.color!==void 0&&(zt=3);let K,ht,Rt,yt;if(ct){let Jt=Tn[ct];K=Jt.vertexShader,ht=Jt.fragmentShader}else K=M.vertexShader,ht=M.fragmentShader,l.update(M),Rt=l.getVertexShaderID(M),yt=l.getFragmentShaderID(M);let vt=n.getRenderTarget(),ft=N.isInstancedMesh===!0,kt=N.isBatchedMesh===!0,It=!!M.map,I=!!M.matcap,dt=!!tt,st=!!M.aoMap,pt=!!M.lightMap,et=!!M.bumpMap,Ct=!!M.normalMap,At=!!M.displacementMap,Dt=!!M.emissiveMap,Gt=!!M.metalnessMap,f=!!M.roughnessMap,p=M.anisotropy>0,b=M.clearcoat>0,T=M.iridescence>0,A=M.sheen>0,U=M.transmission>0,j=p&&!!M.anisotropyMap,H=b&&!!M.clearcoatMap,k=b&&!!M.clearcoatNormalMap,B=b&&!!M.clearcoatRoughnessMap,nt=T&&!!M.iridescenceMap,G=T&&!!M.iridescenceThicknessMap,St=A&&!!M.sheenColorMap,_t=A&&!!M.sheenRoughnessMap,at=!!M.specularMap,rt=!!M.specularColorMap,Et=!!M.specularIntensityMap,Ft=U&&!!M.transmissionMap,Ot=U&&!!M.thicknessMap,te=!!M.gradientMap,F=!!M.alphaMap,wt=M.alphaTest>0,W=!!M.alphaHash,xt=!!M.extensions,Tt=An;M.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Tt=n.toneMapping);let Ht={isWebGL2:u,shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:ht,defines:M.defines,customVertexShaderID:Rt,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:x,batching:kt,instancing:ft,instancingColor:ft&&N.instanceColor!==null,instancingMorph:ft&&N.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:ci,alphaToCoverage:!!M.alphaToCoverage,map:It,matcap:I,envMap:dt,envMapMode:dt&&tt.mapping,envMapCubeUVHeight:Q,aoMap:st,lightMap:pt,bumpMap:et,normalMap:Ct,displacementMap:g&&At,emissiveMap:Dt,normalMapObjectSpace:Ct&&M.normalMapType===Jf,normalMapTangentSpace:Ct&&M.normalMapType===Fl,metalnessMap:Gt,roughnessMap:f,anisotropy:p,anisotropyMap:j,clearcoat:b,clearcoatMap:H,clearcoatNormalMap:k,clearcoatRoughnessMap:B,iridescence:T,iridescenceMap:nt,iridescenceThicknessMap:G,sheen:A,sheenColorMap:St,sheenRoughnessMap:_t,specularMap:at,specularColorMap:rt,specularIntensityMap:Et,transmission:U,transmissionMap:Ft,thicknessMap:Ot,gradientMap:te,opaque:M.transparent===!1&&M.blending===fs&&M.alphaToCoverage===!1,alphaMap:F,alphaTest:wt,alphaHash:W,combine:M.combine,mapUv:It&&_(M.map.channel),aoMapUv:st&&_(M.aoMap.channel),lightMapUv:pt&&_(M.lightMap.channel),bumpMapUv:et&&_(M.bumpMap.channel),normalMapUv:Ct&&_(M.normalMap.channel),displacementMapUv:At&&_(M.displacementMap.channel),emissiveMapUv:Dt&&_(M.emissiveMap.channel),metalnessMapUv:Gt&&_(M.metalnessMap.channel),roughnessMapUv:f&&_(M.roughnessMap.channel),anisotropyMapUv:j&&_(M.anisotropyMap.channel),clearcoatMapUv:H&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:k&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:G&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(M.sheenRoughnessMap.channel),specularMapUv:at&&_(M.specularMap.channel),specularColorMapUv:rt&&_(M.specularColorMap.channel),specularIntensityMapUv:Et&&_(M.specularIntensityMap.channel),transmissionMapUv:Ft&&_(M.transmissionMap.channel),thicknessMapUv:Ot&&_(M.thicknessMap.channel),alphaMapUv:F&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ct||p),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(It||F),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:zt,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&ot.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:It&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ge,flipSided:M.side===Fe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:xt&&M.extensions.derivatives===!0,extensionFragDepth:xt&&M.extensions.fragDepth===!0,extensionDrawBuffers:xt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:xt&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function w(M){let P=[];if(M.shaderID?P.push(M.shaderID):(P.push(M.customVertexShaderID),P.push(M.customFragmentShaderID)),M.defines!==void 0)for(let ot in M.defines)P.push(ot),P.push(M.defines[ot]);return M.isRawShaderMaterial===!1&&(v(P,M),S(P,M),P.push(n.outputColorSpace)),P.push(M.customProgramCacheKey),P.join()}function v(M,P){M.push(P.precision),M.push(P.outputColorSpace),M.push(P.envMapMode),M.push(P.envMapCubeUVHeight),M.push(P.mapUv),M.push(P.alphaMapUv),M.push(P.lightMapUv),M.push(P.aoMapUv),M.push(P.bumpMapUv),M.push(P.normalMapUv),M.push(P.displacementMapUv),M.push(P.emissiveMapUv),M.push(P.metalnessMapUv),M.push(P.roughnessMapUv),M.push(P.anisotropyMapUv),M.push(P.clearcoatMapUv),M.push(P.clearcoatNormalMapUv),M.push(P.clearcoatRoughnessMapUv),M.push(P.iridescenceMapUv),M.push(P.iridescenceThicknessMapUv),M.push(P.sheenColorMapUv),M.push(P.sheenRoughnessMapUv),M.push(P.specularMapUv),M.push(P.specularColorMapUv),M.push(P.specularIntensityMapUv),M.push(P.transmissionMapUv),M.push(P.thicknessMapUv),M.push(P.combine),M.push(P.fogExp2),M.push(P.sizeAttenuation),M.push(P.morphTargetsCount),M.push(P.morphAttributeCount),M.push(P.numDirLights),M.push(P.numPointLights),M.push(P.numSpotLights),M.push(P.numSpotLightMaps),M.push(P.numHemiLights),M.push(P.numRectAreaLights),M.push(P.numDirLightShadows),M.push(P.numPointLightShadows),M.push(P.numSpotLightShadows),M.push(P.numSpotLightShadowsWithMaps),M.push(P.numLightProbes),M.push(P.shadowMapType),M.push(P.toneMapping),M.push(P.numClippingPlanes),M.push(P.numClipIntersection),M.push(P.depthPacking)}function S(M,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.instancingMorph&&a.enable(4),P.matcap&&a.enable(5),P.envMap&&a.enable(6),P.normalMapObjectSpace&&a.enable(7),P.normalMapTangentSpace&&a.enable(8),P.clearcoat&&a.enable(9),P.iridescence&&a.enable(10),P.alphaTest&&a.enable(11),P.vertexColors&&a.enable(12),P.vertexAlphas&&a.enable(13),P.vertexUv1s&&a.enable(14),P.vertexUv2s&&a.enable(15),P.vertexUv3s&&a.enable(16),P.vertexTangents&&a.enable(17),P.anisotropy&&a.enable(18),P.alphaHash&&a.enable(19),P.batching&&a.enable(20),M.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.alphaToCoverage&&a.enable(20),M.push(a.mask)}function L(M){let P=y[M.type],ot;if(P){let lt=Tn[P];ot=bd.clone(lt.uniforms)}else ot=M.uniforms;return ot}function R(M,P){let ot;for(let lt=0,N=h.length;lt<N;lt++){let Y=h[lt];if(Y.cacheKey===P){ot=Y,++ot.usedTimes;break}}return ot===void 0&&(ot=new U0(n,P,M,r),h.push(ot)),ot}function C(M){if(--M.usedTimes===0){let P=h.indexOf(M);h[P]=h[h.length-1],h.pop(),M.destroy()}}function z(M){l.remove(M)}function q(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:L,acquireProgram:R,releaseProgram:C,releaseShaderCache:z,programs:h,dispose:q}}function O0(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function F0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,g,x,y,_){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:g,groupOrder:x,renderOrder:u.renderOrder,z:y,group:_},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=g,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=y,m.group=_),t++,m}function a(u,d,g,x,y,_){let m=o(u,d,g,x,y,_);g.transmission>0?i.push(m):g.transparent===!0?s.push(m):e.push(m)}function l(u,d,g,x,y,_){let m=o(u,d,g,x,y,_);g.transmission>0?i.unshift(m):g.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||F0),i.length>1&&i.sort(d||Fh),s.length>1&&s.sort(d||Fh)}function h(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function z0(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new zh,n.set(i,[o])):s>=r.length?(o=new zh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function B0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new jt};break;case"SpotLight":e={position:new D,direction:new D,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function k0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var V0=0;function G0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function H0(n,t){let e=new B0,i=k0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);let r=new D,o=new ee,a=new ee;function l(h,u){let d=0,g=0,x=0;for(let ot=0;ot<9;ot++)s.probe[ot].set(0,0,0);let y=0,_=0,m=0,w=0,v=0,S=0,L=0,R=0,C=0,z=0,q=0;h.sort(G0);let M=u===!0?Math.PI:1;for(let ot=0,lt=h.length;ot<lt;ot++){let N=h[ot],Y=N.color,Z=N.intensity,it=N.distance,tt=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=Y.r*Z*M,g+=Y.g*Z*M,x+=Y.b*Z*M;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(N.sh.coefficients[Q],Z);q++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity*M),N.castShadow){let ct=N.shadow,ut=i.get(N);ut.shadowBias=ct.bias,ut.shadowNormalBias=ct.normalBias,ut.shadowRadius=ct.radius,ut.shadowMapSize=ct.mapSize,s.directionalShadow[y]=ut,s.directionalShadowMap[y]=tt,s.directionalShadowMatrix[y]=N.shadow.matrix,S++}s.directional[y]=Q,y++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(Y).multiplyScalar(Z*M),Q.distance=it,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,s.spot[m]=Q;let ct=N.shadow;if(N.map&&(s.spotLightMap[C]=N.map,C++,ct.updateMatrices(N),N.castShadow&&z++),s.spotLightMatrix[m]=ct.matrix,N.castShadow){let ut=i.get(N);ut.shadowBias=ct.bias,ut.shadowNormalBias=ct.normalBias,ut.shadowRadius=ct.radius,ut.shadowMapSize=ct.mapSize,s.spotShadow[m]=ut,s.spotShadowMap[m]=tt,R++}m++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(Y).multiplyScalar(Z),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),s.rectArea[w]=Q,w++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity*M),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let ct=N.shadow,ut=i.get(N);ut.shadowBias=ct.bias,ut.shadowNormalBias=ct.normalBias,ut.shadowRadius=ct.radius,ut.shadowMapSize=ct.mapSize,ut.shadowCameraNear=ct.camera.near,ut.shadowCameraFar=ct.camera.far,s.pointShadow[_]=ut,s.pointShadowMap[_]=tt,s.pointShadowMatrix[_]=N.shadow.matrix,L++}s.point[_]=Q,_++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(Z*M),Q.groundColor.copy(N.groundColor).multiplyScalar(Z*M),s.hemi[v]=Q,v++}}w>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_FLOAT_1,s.rectAreaLTC2=bt.LTC_FLOAT_2):(s.rectAreaLTC1=bt.LTC_HALF_1,s.rectAreaLTC2=bt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_FLOAT_1,s.rectAreaLTC2=bt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=bt.LTC_HALF_1,s.rectAreaLTC2=bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=g,s.ambient[2]=x;let P=s.hash;(P.directionalLength!==y||P.pointLength!==_||P.spotLength!==m||P.rectAreaLength!==w||P.hemiLength!==v||P.numDirectionalShadows!==S||P.numPointShadows!==L||P.numSpotShadows!==R||P.numSpotMaps!==C||P.numLightProbes!==q)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=w,s.point.length=_,s.hemi.length=v,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=R+C-z,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=q,P.directionalLength=y,P.pointLength=_,P.spotLength=m,P.rectAreaLength=w,P.hemiLength=v,P.numDirectionalShadows=S,P.numPointShadows=L,P.numSpotShadows=R,P.numSpotMaps=C,P.numLightProbes=q,s.version=V0++)}function c(h,u){let d=0,g=0,x=0,y=0,_=0,m=u.matrixWorldInverse;for(let w=0,v=h.length;w<v;w++){let S=h[w];if(S.isDirectionalLight){let L=s.directional[d];L.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(m),d++}else if(S.isSpotLight){let L=s.spot[x];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let L=s.rectArea[y];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(m),a.identity(),o.copy(S.matrixWorld),o.premultiply(m),a.extractRotation(o),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let L=s.point[g];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let L=s.hemi[_];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:s}}function Bh(n,t){let e=new H0(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function W0(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Bh(n,t),e.set(r,[l])):o>=a.length?(l=new Bh(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var rl=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function Y0(n,t,e){let i=new Zs,s=new mt,r=new mt,o=new ae,a=new rl({depthPacking:$f}),l=new ol,c={},h=e.maxTextureSize,u={[oi]:Fe,[Fe]:oi,[Ge]:Ge},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new de;x.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new le(x,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let m=this.type;this.render=function(R,C,z){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;let q=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),ot=n.state;ot.setBlending(si),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);let lt=m!==Bn&&this.type===Bn,N=m===Bn&&this.type!==Bn;for(let Y=0,Z=R.length;Y<Z;Y++){let it=R[Y],tt=it.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let Q=tt.getFrameExtents();if(s.multiply(Q),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,tt.mapSize.y=r.y)),tt.map===null||lt===!0||N===!0){let ut=this.type!==Bn?{minFilter:Re,magFilter:Re}:{};tt.map!==null&&tt.map.dispose(),tt.map=new Gn(s.x,s.y,ut),tt.map.texture.name=it.name+".shadowMap",tt.camera.updateProjectionMatrix()}n.setRenderTarget(tt.map),n.clear();let ct=tt.getViewportCount();for(let ut=0;ut<ct;ut++){let Mt=tt.getViewport(ut);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),ot.viewport(o),tt.updateMatrices(it,ut),i=tt.getFrustum(),S(C,z,tt.camera,it,this.type)}tt.isPointLightShadow!==!0&&this.type===Bn&&w(tt,z),tt.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(q,M,P)};function w(R,C){let z=t.update(y);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,z,d,y,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,z,g,y,null)}function v(R,C,z,q){let M=null,P=z.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)M=P;else if(M=z.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let ot=M.uuid,lt=C.uuid,N=c[ot];N===void 0&&(N={},c[ot]=N);let Y=N[lt];Y===void 0&&(Y=M.clone(),N[lt]=Y,C.addEventListener("dispose",L)),M=Y}if(M.visible=C.visible,M.wireframe=C.wireframe,q===Bn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let ot=n.properties.get(M);ot.light=z}return M}function S(R,C,z,q,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Bn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld);let lt=t.update(R),N=R.material;if(Array.isArray(N)){let Y=lt.groups;for(let Z=0,it=Y.length;Z<it;Z++){let tt=Y[Z],Q=N[tt.materialIndex];if(Q&&Q.visible){let ct=v(R,Q,q,M);R.onBeforeShadow(n,R,C,z,lt,ct,tt),n.renderBufferDirect(z,null,lt,ct,R,tt),R.onAfterShadow(n,R,C,z,lt,ct,tt)}}}else if(N.visible){let Y=v(R,N,q,M);R.onBeforeShadow(n,R,C,z,lt,Y,null),n.renderBufferDirect(z,null,lt,Y,R,null),R.onAfterShadow(n,R,C,z,lt,Y,null)}}let ot=R.children;for(let lt=0,N=ot.length;lt<N;lt++)S(ot[lt],C,z,q,M)}function L(R){R.target.removeEventListener("dispose",L);for(let z in c){let q=c[z],M=R.target.uuid;M in q&&(q[M].dispose(),delete q[M])}}}function Z0(n,t,e){let i=e.isWebGL2;function s(){let F=!1,wt=new ae,W=null,xt=new ae(0,0,0,0);return{setMask:function(Tt){W!==Tt&&!F&&(n.colorMask(Tt,Tt,Tt,Tt),W=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,Ht,Jt,ve,on){on===!0&&(Tt*=ve,Ht*=ve,Jt*=ve),wt.set(Tt,Ht,Jt,ve),xt.equals(wt)===!1&&(n.clearColor(Tt,Ht,Jt,ve),xt.copy(wt))},reset:function(){F=!1,W=null,xt.set(-1,0,0,0)}}}function r(){let F=!1,wt=null,W=null,xt=null;return{setTest:function(Tt){Tt?ft(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Tt){wt!==Tt&&!F&&(n.depthMask(Tt),wt=Tt)},setFunc:function(Tt){if(W!==Tt){switch(Tt){case Tf:n.depthFunc(n.NEVER);break;case Ef:n.depthFunc(n.ALWAYS);break;case Af:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case Rf:n.depthFunc(n.EQUAL);break;case Cf:n.depthFunc(n.GEQUAL);break;case Pf:n.depthFunc(n.GREATER);break;case If:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){xt!==Tt&&(n.clearDepth(Tt),xt=Tt)},reset:function(){F=!1,wt=null,W=null,xt=null}}}function o(){let F=!1,wt=null,W=null,xt=null,Tt=null,Ht=null,Jt=null,ve=null,on=null;return{setTest:function(ie){F||(ie?ft(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(ie){wt!==ie&&!F&&(n.stencilMask(ie),wt=ie)},setFunc:function(ie,ke,wn){(W!==ie||xt!==ke||Tt!==wn)&&(n.stencilFunc(ie,ke,wn),W=ie,xt=ke,Tt=wn)},setOp:function(ie,ke,wn){(Ht!==ie||Jt!==ke||ve!==wn)&&(n.stencilOp(ie,ke,wn),Ht=ie,Jt=ke,ve=wn)},setLocked:function(ie){F=ie},setClear:function(ie){on!==ie&&(n.clearStencil(ie),on=ie)},reset:function(){F=!1,wt=null,W=null,xt=null,Tt=null,Ht=null,Jt=null,ve=null,on=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},g={},x=new WeakMap,y=[],_=null,m=!1,w=null,v=null,S=null,L=null,R=null,C=null,z=null,q=new jt(0,0,0),M=0,P=!1,ot=null,lt=null,N=null,Y=null,Z=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,Q=0,ct=n.getParameter(n.VERSION);ct.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ct)[1]),tt=Q>=1):ct.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),tt=Q>=2);let ut=null,Mt={},zt=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),ht=new ae().fromArray(zt),Rt=new ae().fromArray(K);function yt(F,wt,W,xt){let Tt=new Uint8Array(4),Ht=n.createTexture();n.bindTexture(F,Ht),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<W;Jt++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(wt,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(wt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Ht}let vt={};vt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(vt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ft(n.DEPTH_TEST),l.setFunc(Yr),At(!1),Dt(gc),ft(n.CULL_FACE),et(si);function ft(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function kt(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function It(F,wt){return g[F]!==wt?(n.bindFramebuffer(F,wt),g[F]=wt,i&&(F===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=wt),F===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=wt)),!0):!1}function I(F,wt){let W=y,xt=!1;if(F){W=x.get(wt),W===void 0&&(W=[],x.set(wt,W));let Tt=F.textures;if(W.length!==Tt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let Ht=0,Jt=Tt.length;Ht<Jt;Ht++)W[Ht]=n.COLOR_ATTACHMENT0+Ht;W.length=Tt.length,xt=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,xt=!0);if(xt)if(e.isWebGL2)n.drawBuffers(W);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(W);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function dt(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let st={[Si]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};if(i)st[yc]=n.MIN,st[Mc]=n.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(st[yc]=F.MIN_EXT,st[Mc]=F.MAX_EXT)}let pt={[ff]:n.ZERO,[df]:n.ONE,[pf]:n.SRC_COLOR,[Va]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[xf]:n.DST_COLOR,[gf]:n.DST_ALPHA,[mf]:n.ONE_MINUS_SRC_COLOR,[Ga]:n.ONE_MINUS_SRC_ALPHA,[vf]:n.ONE_MINUS_DST_COLOR,[_f]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[bf]:n.ONE_MINUS_CONSTANT_COLOR,[Sf]:n.CONSTANT_ALPHA,[wf]:n.ONE_MINUS_CONSTANT_ALPHA};function et(F,wt,W,xt,Tt,Ht,Jt,ve,on,ie){if(F===si){m===!0&&(kt(n.BLEND),m=!1);return}if(m===!1&&(ft(n.BLEND),m=!0),F!==cf){if(F!==w||ie!==P){if((v!==Si||R!==Si)&&(n.blendEquation(n.FUNC_ADD),v=Si,R=Si),ie)switch(F){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,L=null,C=null,z=null,q.set(0,0,0),M=0,w=F,P=ie}return}Tt=Tt||wt,Ht=Ht||W,Jt=Jt||xt,(wt!==v||Tt!==R)&&(n.blendEquationSeparate(st[wt],st[Tt]),v=wt,R=Tt),(W!==S||xt!==L||Ht!==C||Jt!==z)&&(n.blendFuncSeparate(pt[W],pt[xt],pt[Ht],pt[Jt]),S=W,L=xt,C=Ht,z=Jt),(ve.equals(q)===!1||on!==M)&&(n.blendColor(ve.r,ve.g,ve.b,on),q.copy(ve),M=on),w=F,P=!1}function Ct(F,wt){F.side===Ge?kt(n.CULL_FACE):ft(n.CULL_FACE);let W=F.side===Fe;wt&&(W=!W),At(W),F.blending===fs&&F.transparent===!1?et(si):et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),a.setMask(F.colorWrite);let xt=F.stencilWrite;c.setTest(xt),xt&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),f(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(F){ot!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),ot=F)}function Dt(F){F!==of?(ft(n.CULL_FACE),F!==lt&&(F===gc?n.cullFace(n.BACK):F===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),lt=F}function Gt(F){F!==N&&(tt&&n.lineWidth(F),N=F)}function f(F,wt,W){F?(ft(n.POLYGON_OFFSET_FILL),(Y!==wt||Z!==W)&&(n.polygonOffset(wt,W),Y=wt,Z=W)):kt(n.POLYGON_OFFSET_FILL)}function p(F){F?ft(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function b(F){F===void 0&&(F=n.TEXTURE0+it-1),ut!==F&&(n.activeTexture(F),ut=F)}function T(F,wt,W){W===void 0&&(ut===null?W=n.TEXTURE0+it-1:W=ut);let xt=Mt[W];xt===void 0&&(xt={type:void 0,texture:void 0},Mt[W]=xt),(xt.type!==F||xt.texture!==wt)&&(ut!==W&&(n.activeTexture(W),ut=W),n.bindTexture(F,wt||vt[F]),xt.type=F,xt.texture=wt)}function A(){let F=Mt[ut];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function U(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(F){ht.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ht.copy(F))}function Et(F){Rt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Rt.copy(F))}function Ft(F,wt){let W=u.get(wt);W===void 0&&(W=new WeakMap,u.set(wt,W));let xt=W.get(F);xt===void 0&&(xt=n.getUniformBlockIndex(wt,F.name),W.set(F,xt))}function Ot(F,wt){let xt=u.get(wt).get(F);h.get(wt)!==xt&&(n.uniformBlockBinding(wt,xt,F.__bindingPointIndex),h.set(wt,xt))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ut=null,Mt={},g={},x=new WeakMap,y=[],_=null,m=!1,w=null,v=null,S=null,L=null,R=null,C=null,z=null,q=new jt(0,0,0),M=0,P=!1,ot=null,lt=null,N=null,Y=null,Z=null,ht.set(0,0,n.canvas.width,n.canvas.height),Rt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ft,disable:kt,bindFramebuffer:It,drawBuffers:I,useProgram:dt,setBlending:et,setMaterial:Ct,setFlipSided:At,setCullFace:Dt,setLineWidth:Gt,setPolygonOffset:f,setScissorTest:p,activeTexture:b,bindTexture:T,unbindTexture:A,compressedTexImage2D:U,compressedTexImage3D:j,texImage2D:_t,texImage3D:at,updateUBOMapping:Ft,uniformBlockBinding:Ot,texStorage2D:G,texStorage3D:St,texSubImage2D:H,texSubImage3D:k,compressedTexSubImage2D:B,compressedTexSubImage3D:nt,scissor:rt,viewport:Et,reset:te}}function $0(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,u=new WeakMap,d,g=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(f,p){return x?new OffscreenCanvas(f,p):to("canvas")}function _(f,p,b,T){let A=1,U=Gt(f);if((U.width>T||U.height>T)&&(A=T/Math.max(U.width,U.height)),A<1||p===!0)if(typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap||typeof VideoFrame<"u"&&f instanceof VideoFrame){let j=p?Za:Math.floor,H=j(A*U.width),k=j(A*U.height);d===void 0&&(d=y(H,k));let B=b?y(H,k):d;return B.width=H,B.height=k,B.getContext("2d").drawImage(f,0,0,H,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+H+"x"+k+")."),B}else return"data"in f&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),f;return f}function m(f){let p=Gt(f);return th(p.width)&&th(p.height)}function w(f){return a?!1:f.wrapS!==He||f.wrapT!==He||f.minFilter!==Re&&f.minFilter!==$e}function v(f,p){return f.generateMipmaps&&p&&f.minFilter!==Re&&f.minFilter!==$e}function S(f){n.generateMipmap(f)}function L(f,p,b,T,A=!1){if(a===!1)return p;if(f!==null){if(n[f]!==void 0)return n[f];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+f+"'")}let U=p;if(p===n.RED&&(b===n.FLOAT&&(U=n.R32F),b===n.HALF_FLOAT&&(U=n.R16F),b===n.UNSIGNED_BYTE&&(U=n.R8)),p===n.RED_INTEGER&&(b===n.UNSIGNED_BYTE&&(U=n.R8UI),b===n.UNSIGNED_SHORT&&(U=n.R16UI),b===n.UNSIGNED_INT&&(U=n.R32UI),b===n.BYTE&&(U=n.R8I),b===n.SHORT&&(U=n.R16I),b===n.INT&&(U=n.R32I)),p===n.RG&&(b===n.FLOAT&&(U=n.RG32F),b===n.HALF_FLOAT&&(U=n.RG16F),b===n.UNSIGNED_BYTE&&(U=n.RG8)),p===n.RG_INTEGER&&(b===n.UNSIGNED_BYTE&&(U=n.RG8UI),b===n.UNSIGNED_SHORT&&(U=n.RG16UI),b===n.UNSIGNED_INT&&(U=n.RG32UI),b===n.BYTE&&(U=n.RG8I),b===n.SHORT&&(U=n.RG16I),b===n.INT&&(U=n.RG32I)),p===n.RGBA){let j=A?Jr:ne.getTransfer(T);b===n.FLOAT&&(U=n.RGBA32F),b===n.HALF_FLOAT&&(U=n.RGBA16F),b===n.UNSIGNED_BYTE&&(U=j===se?n.SRGB8_ALPHA8:n.RGBA8),b===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),b===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function R(f,p,b){return v(f,b)===!0||f.isFramebufferTexture&&f.minFilter!==Re&&f.minFilter!==$e?Math.log2(Math.max(p.width,p.height))+1:f.mipmaps!==void 0&&f.mipmaps.length>0?f.mipmaps.length:f.isCompressedTexture&&Array.isArray(f.image)?p.mipmaps.length:1}function C(f){return f===Re||f===bc||f===Ls?n.NEAREST:n.LINEAR}function z(f){let p=f.target;p.removeEventListener("dispose",z),M(p),p.isVideoTexture&&u.delete(p)}function q(f){let p=f.target;p.removeEventListener("dispose",q),ot(p)}function M(f){let p=i.get(f);if(p.__webglInit===void 0)return;let b=f.source,T=g.get(b);if(T){let A=T[p.__cacheKey];A.usedTimes--,A.usedTimes===0&&P(f),Object.keys(T).length===0&&g.delete(b)}i.remove(f)}function P(f){let p=i.get(f);n.deleteTexture(p.__webglTexture);let b=f.source,T=g.get(b);delete T[p.__cacheKey],o.memory.textures--}function ot(f){let p=i.get(f);if(f.depthTexture&&f.depthTexture.dispose(),f.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(p.__webglFramebuffer[T]))for(let A=0;A<p.__webglFramebuffer[T].length;A++)n.deleteFramebuffer(p.__webglFramebuffer[T][A]);else n.deleteFramebuffer(p.__webglFramebuffer[T]);p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer[T])}else{if(Array.isArray(p.__webglFramebuffer))for(let T=0;T<p.__webglFramebuffer.length;T++)n.deleteFramebuffer(p.__webglFramebuffer[T]);else n.deleteFramebuffer(p.__webglFramebuffer);if(p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer),p.__webglMultisampledFramebuffer&&n.deleteFramebuffer(p.__webglMultisampledFramebuffer),p.__webglColorRenderbuffer)for(let T=0;T<p.__webglColorRenderbuffer.length;T++)p.__webglColorRenderbuffer[T]&&n.deleteRenderbuffer(p.__webglColorRenderbuffer[T]);p.__webglDepthRenderbuffer&&n.deleteRenderbuffer(p.__webglDepthRenderbuffer)}let b=f.textures;for(let T=0,A=b.length;T<A;T++){let U=i.get(b[T]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),o.memory.textures--),i.remove(b[T])}i.remove(f)}let lt=0;function N(){lt=0}function Y(){let f=lt;return f>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+f+" texture units while this GPU supports only "+s.maxTextures),lt+=1,f}function Z(f){let p=[];return p.push(f.wrapS),p.push(f.wrapT),p.push(f.wrapR||0),p.push(f.magFilter),p.push(f.minFilter),p.push(f.anisotropy),p.push(f.internalFormat),p.push(f.format),p.push(f.type),p.push(f.generateMipmaps),p.push(f.premultiplyAlpha),p.push(f.flipY),p.push(f.unpackAlignment),p.push(f.colorSpace),p.join()}function it(f,p){let b=i.get(f);if(f.isVideoTexture&&At(f),f.isRenderTargetTexture===!1&&f.version>0&&b.__version!==f.version){let T=f.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(b,f,p);return}}e.bindTexture(n.TEXTURE_2D,b.__webglTexture,n.TEXTURE0+p)}function tt(f,p){let b=i.get(f);if(f.version>0&&b.__version!==f.version){Rt(b,f,p);return}e.bindTexture(n.TEXTURE_2D_ARRAY,b.__webglTexture,n.TEXTURE0+p)}function Q(f,p){let b=i.get(f);if(f.version>0&&b.__version!==f.version){Rt(b,f,p);return}e.bindTexture(n.TEXTURE_3D,b.__webglTexture,n.TEXTURE0+p)}function ct(f,p){let b=i.get(f);if(f.version>0&&b.__version!==f.version){yt(b,f,p);return}e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+p)}let ut={[Xs]:n.REPEAT,[He]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},Mt={[Re]:n.NEAREST,[bc]:n.NEAREST_MIPMAP_NEAREST,[Ls]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},zt={[Kf]:n.NEVER,[id]:n.ALWAYS,[jf]:n.LESS,[ou]:n.LEQUAL,[Qf]:n.EQUAL,[nd]:n.GEQUAL,[td]:n.GREATER,[ed]:n.NOTEQUAL};function K(f,p,b){if(p.type===En&&t.has("OES_texture_float_linear")===!1&&(p.magFilter===$e||p.magFilter===ia||p.magFilter===Ls||p.magFilter===Ti||p.minFilter===$e||p.minFilter===ia||p.minFilter===Ls||p.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),b?(n.texParameteri(f,n.TEXTURE_WRAP_S,ut[p.wrapS]),n.texParameteri(f,n.TEXTURE_WRAP_T,ut[p.wrapT]),(f===n.TEXTURE_3D||f===n.TEXTURE_2D_ARRAY)&&n.texParameteri(f,n.TEXTURE_WRAP_R,ut[p.wrapR]),n.texParameteri(f,n.TEXTURE_MAG_FILTER,Mt[p.magFilter]),n.texParameteri(f,n.TEXTURE_MIN_FILTER,Mt[p.minFilter])):(n.texParameteri(f,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(f,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(f===n.TEXTURE_3D||f===n.TEXTURE_2D_ARRAY)&&n.texParameteri(f,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(p.wrapS!==He||p.wrapT!==He)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(f,n.TEXTURE_MAG_FILTER,C(p.magFilter)),n.texParameteri(f,n.TEXTURE_MIN_FILTER,C(p.minFilter)),p.minFilter!==Re&&p.minFilter!==$e&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),p.compareFunction&&(n.texParameteri(f,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(f,n.TEXTURE_COMPARE_FUNC,zt[p.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(p.magFilter===Re||p.minFilter!==Ls&&p.minFilter!==Ti||p.type===En&&t.has("OES_texture_float_linear")===!1||a===!1&&p.type===qs&&t.has("OES_texture_half_float_linear")===!1)return;if(p.anisotropy>1||i.get(p).__currentAnisotropy){let T=t.get("EXT_texture_filter_anisotropic");n.texParameterf(f,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(p.anisotropy,s.getMaxAnisotropy())),i.get(p).__currentAnisotropy=p.anisotropy}}}function ht(f,p){let b=!1;f.__webglInit===void 0&&(f.__webglInit=!0,p.addEventListener("dispose",z));let T=p.source,A=g.get(T);A===void 0&&(A={},g.set(T,A));let U=Z(p);if(U!==f.__cacheKey){A[U]===void 0&&(A[U]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,b=!0),A[U].usedTimes++;let j=A[f.__cacheKey];j!==void 0&&(A[f.__cacheKey].usedTimes--,j.usedTimes===0&&P(p)),f.__cacheKey=U,f.__webglTexture=A[U].texture}return b}function Rt(f,p,b){let T=n.TEXTURE_2D;(p.isDataArrayTexture||p.isCompressedArrayTexture)&&(T=n.TEXTURE_2D_ARRAY),p.isData3DTexture&&(T=n.TEXTURE_3D);let A=ht(f,p),U=p.source;e.bindTexture(T,f.__webglTexture,n.TEXTURE0+b);let j=i.get(U);if(U.version!==j.__version||A===!0){e.activeTexture(n.TEXTURE0+b);let H=ne.getPrimaries(ne.workingColorSpace),k=p.colorSpace===ni?null:ne.getPrimaries(p.colorSpace),B=p.colorSpace===ni||H===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let nt=w(p)&&m(p.image)===!1,G=_(p.image,nt,!1,s.maxTextureSize);G=Dt(p,G);let St=m(G)||a,_t=r.convert(p.format,p.colorSpace),at=r.convert(p.type),rt=L(p.internalFormat,_t,at,p.colorSpace,p.isVideoTexture);K(T,p,St);let Et,Ft=p.mipmaps,Ot=a&&p.isVideoTexture!==!0&&rt!==ru,te=j.__version===void 0||A===!0,F=U.dataReady,wt=R(p,G,St);if(p.isDepthTexture)rt=n.DEPTH_COMPONENT,a?p.type===En?rt=n.DEPTH_COMPONENT32F:p.type===ii?rt=n.DEPTH_COMPONENT24:p.type===Ei?rt=n.DEPTH24_STENCIL8:rt=n.DEPTH_COMPONENT16:p.type===En&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),p.format===Ai&&rt===n.DEPTH_COMPONENT&&p.type!==Ol&&p.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),p.type=ii,at=r.convert(p.type)),p.format===_s&&rt===n.DEPTH_COMPONENT&&(rt=n.DEPTH_STENCIL,p.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),p.type=Ei,at=r.convert(p.type))),te&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,rt,G.width,G.height):e.texImage2D(n.TEXTURE_2D,0,rt,G.width,G.height,0,_t,at,null));else if(p.isDataTexture)if(Ft.length>0&&St){Ot&&te&&e.texStorage2D(n.TEXTURE_2D,wt,rt,Ft[0].width,Ft[0].height);for(let W=0,xt=Ft.length;W<xt;W++)Et=Ft[W],Ot?F&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Et.width,Et.height,_t,at,Et.data):e.texImage2D(n.TEXTURE_2D,W,rt,Et.width,Et.height,0,_t,at,Et.data);p.generateMipmaps=!1}else Ot?(te&&e.texStorage2D(n.TEXTURE_2D,wt,rt,G.width,G.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,_t,at,G.data)):e.texImage2D(n.TEXTURE_2D,0,rt,G.width,G.height,0,_t,at,G.data);else if(p.isCompressedTexture)if(p.isCompressedArrayTexture){Ot&&te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,rt,Ft[0].width,Ft[0].height,G.depth);for(let W=0,xt=Ft.length;W<xt;W++)Et=Ft[W],p.format!==xn?_t!==null?Ot?F&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,G.depth,_t,Et.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,rt,Et.width,Et.height,G.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,G.depth,_t,at,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,rt,Et.width,Et.height,G.depth,0,_t,at,Et.data)}else{Ot&&te&&e.texStorage2D(n.TEXTURE_2D,wt,rt,Ft[0].width,Ft[0].height);for(let W=0,xt=Ft.length;W<xt;W++)Et=Ft[W],p.format!==xn?_t!==null?Ot?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,Et.width,Et.height,_t,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,W,rt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?F&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Et.width,Et.height,_t,at,Et.data):e.texImage2D(n.TEXTURE_2D,W,rt,Et.width,Et.height,0,_t,at,Et.data)}else if(p.isDataArrayTexture)Ot?(te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,rt,G.width,G.height,G.depth),F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,_t,at,G.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,rt,G.width,G.height,G.depth,0,_t,at,G.data);else if(p.isData3DTexture)Ot?(te&&e.texStorage3D(n.TEXTURE_3D,wt,rt,G.width,G.height,G.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,_t,at,G.data)):e.texImage3D(n.TEXTURE_3D,0,rt,G.width,G.height,G.depth,0,_t,at,G.data);else if(p.isFramebufferTexture){if(te)if(Ot)e.texStorage2D(n.TEXTURE_2D,wt,rt,G.width,G.height);else{let W=G.width,xt=G.height;for(let Tt=0;Tt<wt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,rt,W,xt,0,_t,at,null),W>>=1,xt>>=1}}else if(Ft.length>0&&St){if(Ot&&te){let W=Gt(Ft[0]);e.texStorage2D(n.TEXTURE_2D,wt,rt,W.width,W.height)}for(let W=0,xt=Ft.length;W<xt;W++)Et=Ft[W],Ot?F&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,_t,at,Et):e.texImage2D(n.TEXTURE_2D,W,rt,_t,at,Et);p.generateMipmaps=!1}else if(Ot){if(te){let W=Gt(G);e.texStorage2D(n.TEXTURE_2D,wt,rt,W.width,W.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,at,G)}else e.texImage2D(n.TEXTURE_2D,0,rt,_t,at,G);v(p,St)&&S(T),j.__version=U.version,p.onUpdate&&p.onUpdate(p)}f.__version=p.version}function yt(f,p,b){if(p.image.length!==6)return;let T=ht(f,p),A=p.source;e.bindTexture(n.TEXTURE_CUBE_MAP,f.__webglTexture,n.TEXTURE0+b);let U=i.get(A);if(A.version!==U.__version||T===!0){e.activeTexture(n.TEXTURE0+b);let j=ne.getPrimaries(ne.workingColorSpace),H=p.colorSpace===ni?null:ne.getPrimaries(p.colorSpace),k=p.colorSpace===ni||j===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let B=p.isCompressedTexture||p.image[0].isCompressedTexture,nt=p.image[0]&&p.image[0].isDataTexture,G=[];for(let W=0;W<6;W++)!B&&!nt?G[W]=_(p.image[W],!1,!0,s.maxCubemapSize):G[W]=nt?p.image[W].image:p.image[W],G[W]=Dt(p,G[W]);let St=G[0],_t=m(St)||a,at=r.convert(p.format,p.colorSpace),rt=r.convert(p.type),Et=L(p.internalFormat,at,rt,p.colorSpace),Ft=a&&p.isVideoTexture!==!0,Ot=U.__version===void 0||T===!0,te=A.dataReady,F=R(p,St,_t);K(n.TEXTURE_CUBE_MAP,p,_t);let wt;if(B){Ft&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,F,Et,St.width,St.height);for(let W=0;W<6;W++){wt=G[W].mipmaps;for(let xt=0;xt<wt.length;xt++){let Tt=wt[xt];p.format!==xn?at!==null?Ft?te&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt,0,0,Tt.width,Tt.height,at,Tt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt,Et,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?te&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt,0,0,Tt.width,Tt.height,at,rt,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt,Et,Tt.width,Tt.height,0,at,rt,Tt.data)}}}else{if(wt=p.mipmaps,Ft&&Ot){wt.length>0&&F++;let W=Gt(G[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,F,Et,W.width,W.height)}for(let W=0;W<6;W++)if(nt){Ft?te&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,G[W].width,G[W].height,at,rt,G[W].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Et,G[W].width,G[W].height,0,at,rt,G[W].data);for(let xt=0;xt<wt.length;xt++){let Ht=wt[xt].image[W].image;Ft?te&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt+1,0,0,Ht.width,Ht.height,at,rt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt+1,Et,Ht.width,Ht.height,0,at,rt,Ht.data)}}else{Ft?te&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,at,rt,G[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Et,at,rt,G[W]);for(let xt=0;xt<wt.length;xt++){let Tt=wt[xt];Ft?te&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt+1,0,0,at,rt,Tt.image[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,xt+1,Et,at,rt,Tt.image[W])}}}v(p,_t)&&S(n.TEXTURE_CUBE_MAP),U.__version=A.version,p.onUpdate&&p.onUpdate(p)}f.__version=p.version}function vt(f,p,b,T,A,U){let j=r.convert(b.format,b.colorSpace),H=r.convert(b.type),k=L(b.internalFormat,j,H,b.colorSpace);if(!i.get(p).__hasExternalTextures){let nt=Math.max(1,p.width>>U),G=Math.max(1,p.height>>U);A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?e.texImage3D(A,U,k,nt,G,p.depth,0,j,H,null):e.texImage2D(A,U,k,nt,G,0,j,H,null)}e.bindFramebuffer(n.FRAMEBUFFER,f),Ct(p)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,A,i.get(b).__webglTexture,0,et(p)):(A===n.TEXTURE_2D||A>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,T,A,i.get(b).__webglTexture,U),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(f,p,b){if(n.bindRenderbuffer(n.RENDERBUFFER,f),p.depthBuffer&&!p.stencilBuffer){let T=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(b||Ct(p)){let A=p.depthTexture;A&&A.isDepthTexture&&(A.type===En?T=n.DEPTH_COMPONENT32F:A.type===ii&&(T=n.DEPTH_COMPONENT24));let U=et(p);Ct(p)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,T,p.width,p.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,U,T,p.width,p.height)}else n.renderbufferStorage(n.RENDERBUFFER,T,p.width,p.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,f)}else if(p.depthBuffer&&p.stencilBuffer){let T=et(p);b&&Ct(p)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,T,n.DEPTH24_STENCIL8,p.width,p.height):Ct(p)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,T,n.DEPTH24_STENCIL8,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,p.width,p.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,f)}else{let T=p.textures;for(let A=0;A<T.length;A++){let U=T[A],j=r.convert(U.format,U.colorSpace),H=r.convert(U.type),k=L(U.internalFormat,j,H,U.colorSpace),B=et(p);b&&Ct(p)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,k,p.width,p.height):Ct(p)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,k,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,k,p.width,p.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(f,p){if(p&&p.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,f),!(p.depthTexture&&p.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(p.depthTexture).__webglTexture||p.depthTexture.image.width!==p.width||p.depthTexture.image.height!==p.height)&&(p.depthTexture.image.width=p.width,p.depthTexture.image.height=p.height,p.depthTexture.needsUpdate=!0),it(p.depthTexture,0);let T=i.get(p.depthTexture).__webglTexture,A=et(p);if(p.depthTexture.format===Ai)Ct(p)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0,A):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,T,0);else if(p.depthTexture.format===_s)Ct(p)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0,A):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,T,0);else throw new Error("Unknown depthTexture format")}function It(f){let p=i.get(f),b=f.isWebGLCubeRenderTarget===!0;if(f.depthTexture&&!p.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");kt(p.__webglFramebuffer,f)}else if(b){p.__webglDepthbuffer=[];for(let T=0;T<6;T++)e.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer[T]),p.__webglDepthbuffer[T]=n.createRenderbuffer(),ft(p.__webglDepthbuffer[T],f,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer),p.__webglDepthbuffer=n.createRenderbuffer(),ft(p.__webglDepthbuffer,f,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function I(f,p,b){let T=i.get(f);p!==void 0&&vt(T.__webglFramebuffer,f,f.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),b!==void 0&&It(f)}function dt(f){let p=f.texture,b=i.get(f),T=i.get(p);f.addEventListener("dispose",q);let A=f.textures,U=f.isWebGLCubeRenderTarget===!0,j=A.length>1,H=m(f)||a;if(j||(T.__webglTexture===void 0&&(T.__webglTexture=n.createTexture()),T.__version=p.version,o.memory.textures++),U){b.__webglFramebuffer=[];for(let k=0;k<6;k++)if(a&&p.mipmaps&&p.mipmaps.length>0){b.__webglFramebuffer[k]=[];for(let B=0;B<p.mipmaps.length;B++)b.__webglFramebuffer[k][B]=n.createFramebuffer()}else b.__webglFramebuffer[k]=n.createFramebuffer()}else{if(a&&p.mipmaps&&p.mipmaps.length>0){b.__webglFramebuffer=[];for(let k=0;k<p.mipmaps.length;k++)b.__webglFramebuffer[k]=n.createFramebuffer()}else b.__webglFramebuffer=n.createFramebuffer();if(j)if(s.drawBuffers)for(let k=0,B=A.length;k<B;k++){let nt=i.get(A[k]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&f.samples>0&&Ct(f)===!1){b.__webglMultisampledFramebuffer=n.createFramebuffer(),b.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let k=0;k<A.length;k++){let B=A[k];b.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,b.__webglColorRenderbuffer[k]);let nt=r.convert(B.format,B.colorSpace),G=r.convert(B.type),St=L(B.internalFormat,nt,G,B.colorSpace,f.isXRRenderTarget===!0),_t=et(f);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,St,f.width,f.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,b.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),f.depthBuffer&&(b.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(b.__webglDepthRenderbuffer,f,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture),K(n.TEXTURE_CUBE_MAP,p,H);for(let k=0;k<6;k++)if(a&&p.mipmaps&&p.mipmaps.length>0)for(let B=0;B<p.mipmaps.length;B++)vt(b.__webglFramebuffer[k][B],f,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,B);else vt(b.__webglFramebuffer[k],f,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);v(p,H)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(j){for(let k=0,B=A.length;k<B;k++){let nt=A[k],G=i.get(nt);e.bindTexture(n.TEXTURE_2D,G.__webglTexture),K(n.TEXTURE_2D,nt,H),vt(b.__webglFramebuffer,f,nt,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,0),v(nt,H)&&S(n.TEXTURE_2D)}e.unbindTexture()}else{let k=n.TEXTURE_2D;if((f.isWebGL3DRenderTarget||f.isWebGLArrayRenderTarget)&&(a?k=f.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(k,T.__webglTexture),K(k,p,H),a&&p.mipmaps&&p.mipmaps.length>0)for(let B=0;B<p.mipmaps.length;B++)vt(b.__webglFramebuffer[B],f,p,n.COLOR_ATTACHMENT0,k,B);else vt(b.__webglFramebuffer,f,p,n.COLOR_ATTACHMENT0,k,0);v(p,H)&&S(k),e.unbindTexture()}f.depthBuffer&&It(f)}function st(f){let p=m(f)||a,b=f.textures;for(let T=0,A=b.length;T<A;T++){let U=b[T];if(v(U,p)){let j=f.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,H=i.get(U).__webglTexture;e.bindTexture(j,H),S(j),e.unbindTexture()}}}function pt(f){if(a&&f.samples>0&&Ct(f)===!1){let p=f.textures,b=f.width,T=f.height,A=n.COLOR_BUFFER_BIT,U=[],j=f.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=i.get(f),k=p.length>1;if(k)for(let B=0;B<p.length;B++)e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let B=0;B<p.length;B++){U.push(n.COLOR_ATTACHMENT0+B),f.depthBuffer&&U.push(j);let nt=H.__ignoreDepthValues!==void 0?H.__ignoreDepthValues:!1;if(nt===!1&&(f.depthBuffer&&(A|=n.DEPTH_BUFFER_BIT),f.stencilBuffer&&(A|=n.STENCIL_BUFFER_BIT)),k&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,H.__webglColorRenderbuffer[B]),nt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[j]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[j])),k){let G=i.get(p[B]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,b,T,0,0,b,T,A,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let B=0;B<p.length;B++){e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,H.__webglColorRenderbuffer[B]);let nt=i.get(p[B]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}}function et(f){return Math.min(s.maxSamples,f.samples)}function Ct(f){let p=i.get(f);return a&&f.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&p.__useRenderToTexture!==!1}function At(f){let p=o.render.frame;u.get(f)!==p&&(u.set(f,p),f.update())}function Dt(f,p){let b=f.colorSpace,T=f.format,A=f.type;return f.isCompressedTexture===!0||f.isVideoTexture===!0||f.format===qa||b!==ci&&b!==ni&&(ne.getTransfer(b)===se?a===!1?t.has("EXT_sRGB")===!0&&T===xn?(f.format=qa,f.minFilter=$e,f.generateMipmaps=!1):p=eo.sRGBToLinear(p):(T!==xn||A!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",b)),p}function Gt(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement?(h.width=f.naturalWidth||f.width,h.height=f.naturalHeight||f.height):typeof VideoFrame<"u"&&f instanceof VideoFrame?(h.width=f.displayWidth,h.height=f.displayHeight):(h.width=f.width,h.height=f.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=N,this.setTexture2D=it,this.setTexture2DArray=tt,this.setTexture3D=Q,this.setTextureCube=ct,this.rebindTextures=I,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ct}function J0(n,t,e){let i=e.isWebGL2;function s(r,o=ni){let a,l=ne.getTransfer(o);if(r===ri)return n.UNSIGNED_BYTE;if(r===Qh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Vf)return n.BYTE;if(r===Gf)return n.SHORT;if(r===Ol)return n.UNSIGNED_SHORT;if(r===jh)return n.INT;if(r===ii)return n.UNSIGNED_INT;if(r===En)return n.FLOAT;if(r===qs)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Hf)return n.ALPHA;if(r===xn)return n.RGBA;if(r===Wf)return n.LUMINANCE;if(r===Xf)return n.LUMINANCE_ALPHA;if(r===Ai)return n.DEPTH_COMPONENT;if(r===_s)return n.DEPTH_STENCIL;if(r===qa)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===eu)return n.RED;if(r===nu)return n.RED_INTEGER;if(r===qf)return n.RG;if(r===iu)return n.RG_INTEGER;if(r===su)return n.RGBA_INTEGER;if(r===sa||r===ra||r===oa||r===aa)if(l===se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===sa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===sa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ra)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sc||r===wc||r===Tc||r===Ec)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Sc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===wc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Tc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ec)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ru)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ac||r===Rc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ac)return l===se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Rc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cc||r===Pc||r===Ic||r===Lc||r===Uc||r===Dc||r===Nc||r===Oc||r===Fc||r===zc||r===Bc||r===kc||r===Vc||r===Gc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Cc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ic)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Nc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Oc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Bc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Gc)return l===se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===la||r===Hc||r===Wc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===la)return l===se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yf||r===Xc||r===qc||r===Yc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===la)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Xc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ei?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var al=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},vn=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let _=e.getJointPose(y,i),m=this._getHandJoint(c,y);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,x=.005;c.inputState.pinching&&d>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new Rn({extensions:{fragDepth:!0},vertexShader:j0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new le(new rn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},cl=class extends ai{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,g=null,x=null,y=new ll,_=e.getContextAttributes(),m=null,w=null,v=[],S=[],L=new mt,R=null,C=new Oe;C.layers.enable(1),C.viewport=new ae;let z=new Oe;z.layers.enable(2),z.viewport=new ae;let q=[C,z],M=new al;M.layers.enable(1),M.layers.enable(2);let P=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=v[K];return ht===void 0&&(ht=new Vs,v[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=v[K];return ht===void 0&&(ht=new Vs,v[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=v[K];return ht===void 0&&(ht=new Vs,v[K]=ht),ht.getHandSpace()};function lt(K){let ht=S.indexOf(K.inputSource);if(ht===-1)return;let Rt=v[ht];Rt!==void 0&&(Rt.update(K.inputSource,K.frame,c||o),Rt.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<v.length;K++){let ht=S[K];ht!==null&&(S[K]=null,v[K].disconnect(ht))}P=null,ot=null,y.reset(),t.setRenderTarget(m),g=null,d=null,u=null,s=null,w=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ht={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Gn(g.framebufferWidth,g.framebufferHeight,{format:xn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let ht=null,Rt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=_.stencil?_s:Ai,Rt=_.stencil?Ei:ii);let vt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Gn(d.textureWidth,d.textureHeight,{format:xn,type:ri,depthTexture:new uo(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let ft=t.properties.get(w);ft.__ignoreDepthValues=d.ignoreDepthValues}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Y(K){for(let ht=0;ht<K.removed.length;ht++){let Rt=K.removed[ht],yt=S.indexOf(Rt);yt>=0&&(S[yt]=null,v[yt].disconnect(Rt))}for(let ht=0;ht<K.added.length;ht++){let Rt=K.added[ht],yt=S.indexOf(Rt);if(yt===-1){for(let ft=0;ft<v.length;ft++)if(ft>=S.length){S.push(Rt),yt=ft;break}else if(S[ft]===null){S[ft]=Rt,yt=ft;break}if(yt===-1)break}let vt=v[yt];vt&&vt.connect(Rt)}}let Z=new D,it=new D;function tt(K,ht,Rt){Z.setFromMatrixPosition(ht.matrixWorld),it.setFromMatrixPosition(Rt.matrixWorld);let yt=Z.distanceTo(it),vt=ht.projectionMatrix.elements,ft=Rt.projectionMatrix.elements,kt=vt[14]/(vt[10]-1),It=vt[14]/(vt[10]+1),I=(vt[9]+1)/vt[5],dt=(vt[9]-1)/vt[5],st=(vt[8]-1)/vt[0],pt=(ft[8]+1)/ft[0],et=kt*st,Ct=kt*pt,At=yt/(-st+pt),Dt=At*-st;ht.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Dt),K.translateZ(At),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let Gt=kt+At,f=It+At,p=et-Dt,b=Ct+(yt-Dt),T=I*It/f*Gt,A=dt*It/f*Gt;K.projectionMatrix.makePerspective(p,b,T,A,Gt,f),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function Q(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;y.texture!==null&&(K.near=y.depthNear,K.far=y.depthFar),M.near=z.near=C.near=K.near,M.far=z.far=C.far=K.far,(P!==M.near||ot!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,ot=M.far,C.near=P,C.far=ot,z.near=P,z.far=ot,C.updateProjectionMatrix(),z.updateProjectionMatrix(),K.updateProjectionMatrix());let ht=K.parent,Rt=M.cameras;Q(M,ht);for(let yt=0;yt<Rt.length;yt++)Q(Rt[yt],ht);Rt.length===2?tt(M,C,z):M.projectionMatrix.copy(C.projectionMatrix),ct(K,M,ht)};function ct(K,ht,Rt){Rt===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(Rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ya*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null};let ut=null;function Mt(K,ht){if(h=ht.getViewerPose(c||o),x=ht,h!==null){let Rt=h.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let yt=!1;Rt.length!==M.cameras.length&&(M.cameras.length=0,yt=!0);for(let ft=0;ft<Rt.length;ft++){let kt=Rt[ft],It=null;if(g!==null)It=g.getViewport(kt);else{let dt=u.getViewSubImage(d,kt);It=dt.viewport,ft===0&&(t.setRenderTargetTextures(w,dt.colorTexture,d.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(w))}let I=q[ft];I===void 0&&(I=new Oe,I.layers.enable(ft),I.viewport=new ae,q[ft]=I),I.matrix.fromArray(kt.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(kt.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(It.x,It.y,It.width,It.height),ft===0&&(M.matrix.copy(I.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),yt===!0&&M.cameras.push(I)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let ft=u.getDepthInformation(Rt[0]);ft&&ft.isValid&&ft.texture&&y.init(t,ft,s.renderState)}}for(let Rt=0;Rt<v.length;Rt++){let yt=S[Rt],vt=v[Rt];yt!==null&&vt!==void 0&&vt.update(yt,ht,c||o)}y.render(t,M),ut&&ut(K,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),x=null}let zt=new hu;zt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){ut=K},this.dispose=function(){}}},Mi=new Ke,t_=new ee;function e_(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,cu(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,w,v,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(_,m):m.isMeshToonMaterial?(r(_,m),u(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m)):m.isMeshStandardMaterial?(r(_,m),d(_,m),m.isMeshPhysicalMaterial&&g(_,m,S)):m.isMeshMatcapMaterial?(r(_,m),x(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),y(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&a(_,m)):m.isPointsMaterial?l(_,m,w,v):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Fe&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Fe&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let w=t.get(m),v=w.envMap,S=w.envMapRotation;if(v&&(_.envMap.value=v,Mi.copy(S),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),_.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Mi)),_.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap){_.lightMap.value=m.lightMap;let L=n._useLegacyLights===!0?Math.PI:1;_.lightMapIntensity.value=m.lightMapIntensity*L,e(m.lightMap,_.lightMapTransform)}m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function a(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,w,v){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*w,_.scale.value=v*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),t.get(m).envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function g(_,m,w){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fe&&_.clearcoatNormalScale.value.negate())),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,m){m.matcap&&(_.matcap.value=m.matcap)}function y(_,m){let w=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n_(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,v){let S=v.program;i.uniformBlockBinding(w,S)}function c(w,v){let S=s[w.id];S===void 0&&(x(w),S=h(w),s[w.id]=S,w.addEventListener("dispose",_));let L=v.program;i.updateUBOMapping(w,L);let R=t.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function h(w){let v=u();w.__bindingPointIndex=v;let S=n.createBuffer(),L=w.__size,R=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=s[w.id],S=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let R=0,C=S.length;R<C;R++){let z=Array.isArray(S[R])?S[R]:[S[R]];for(let q=0,M=z.length;q<M;q++){let P=z[q];if(g(P,R,q,L)===!0){let ot=P.__offset,lt=Array.isArray(P.value)?P.value:[P.value],N=0;for(let Y=0;Y<lt.length;Y++){let Z=lt[Y],it=y(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,ot+N,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,N),N+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ot,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(w,v,S,L){let R=w.value,C=v+"_"+S;if(L[C]===void 0)return typeof R=="number"||typeof R=="boolean"?L[C]=R:L[C]=R.clone(),!0;{let z=L[C];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return L[C]=R,!0}else if(z.equals(R)===!1)return z.copy(R),!0}return!1}function x(w){let v=w.uniforms,S=0,L=16;for(let C=0,z=v.length;C<z;C++){let q=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,P=q.length;M<P;M++){let ot=q[M],lt=Array.isArray(ot.value)?ot.value:[ot.value];for(let N=0,Y=lt.length;N<Y;N++){let Z=lt[N],it=y(Z),tt=S%L;tt!==0&&L-tt<it.boundary&&(S+=L-tt),ot.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=S,S+=it.storage}}}let R=S%L;return R>0&&(S+=L-R),w.__size=S,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function _(w){let v=w.target;v.removeEventListener("dispose",_);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var $s=class{constructor(t={}){let{canvas:e=rd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let g=new Uint32Array(4),x=new Int32Array(4),y=null,_=null,m=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this._useLegacyLights=!1,this.toneMapping=An,this.toneMappingExposure=1;let v=this,S=!1,L=0,R=0,C=null,z=-1,q=null,M=new ae,P=new ae,ot=null,lt=new jt(0),N=0,Y=e.width,Z=e.height,it=1,tt=null,Q=null,ct=new ae(0,0,Y,Z),ut=new ae(0,0,Y,Z),Mt=!1,zt=new Zs,K=!1,ht=!1,Rt=null,yt=new ee,vt=new mt,ft=new D,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return C===null?it:1}let I=i;function dt(E,V){for(let $=0;$<E.length;$++){let J=E[$],X=e.getContext(J,V);if(X!==null)return X}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",wt,!1),I===null){let V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),I=dt(V,E),I===null)throw dt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,pt,et,Ct,At,Dt,Gt,f,p,b,T,A,U,j,H,k,B,nt,G,St,_t,at,rt,Et;function Ft(){st=new xg(I),pt=new fg(I,st,t),st.init(pt),at=new J0(I,st,pt),et=new Z0(I,st,pt),Ct=new Mg(I),At=new O0,Dt=new $0(I,st,et,At,pt,at,Ct),Gt=new pg(v),f=new _g(v),p=new Ad(I,pt),rt=new hg(I,st,p,pt),b=new vg(I,p,Ct,rt),T=new Tg(I,b,p,Ct),G=new wg(I,pt,Dt),k=new dg(At),A=new N0(v,Gt,f,st,pt,rt,k),U=new e_(v,At),j=new z0,H=new W0(st,pt),nt=new cg(v,Gt,f,et,T,d,l),B=new Y0(v,T,pt),Et=new n_(I,Ct,pt,et),St=new ug(I,st,Ct,pt),_t=new yg(I,st,Ct,pt),Ct.programs=A.programs,v.capabilities=pt,v.extensions=st,v.properties=At,v.renderLists=j,v.shadowMap=B,v.state=et,v.info=Ct}Ft();let Ot=new cl(v,I);this.xr=Ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(E){E!==void 0&&(it=E,this.setSize(Y,Z,!1))},this.getSize=function(E){return E.set(Y,Z)},this.setSize=function(E,V,$=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,Z=V,e.width=Math.floor(E*it),e.height=Math.floor(V*it),$===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(Y*it,Z*it).floor()},this.setDrawingBufferSize=function(E,V,$){Y=E,Z=V,it=$,e.width=Math.floor(E*$),e.height=Math.floor(V*$),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(M)},this.getViewport=function(E){return E.copy(ct)},this.setViewport=function(E,V,$,J){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,V,$,J),et.viewport(M.copy(ct).multiplyScalar(it).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,V,$,J){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,V,$,J),et.scissor(P.copy(ut).multiplyScalar(it).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(E){et.setScissorTest(Mt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(E=!0,V=!0,$=!0){let J=0;if(E){let X=!1;if(C!==null){let Pt=C.texture.format;X=Pt===su||Pt===iu||Pt===nu}if(X){let Pt=C.texture.type,Nt=Pt===ri||Pt===ii||Pt===Ol||Pt===Ei||Pt===Qh||Pt===tu,Bt=nt.getClearColor(),Vt=nt.getClearAlpha(),Kt=Bt.r,Xt=Bt.g,qt=Bt.b;Nt?(g[0]=Kt,g[1]=Xt,g[2]=qt,g[3]=Vt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Kt,x[1]=Xt,x[2]=qt,x[3]=Vt,I.clearBufferiv(I.COLOR,0,x))}else J|=I.COLOR_BUFFER_BIT}V&&(J|=I.DEPTH_BUFFER_BIT),$&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),j.dispose(),H.dispose(),At.dispose(),Gt.dispose(),f.dispose(),T.dispose(),rt.dispose(),Et.dispose(),A.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",on),Ot.removeEventListener("sessionend",ie),Rt&&(Rt.dispose(),Rt=null),ke.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Ct.autoReset,V=B.enabled,$=B.autoUpdate,J=B.needsUpdate,X=B.type;Ft(),Ct.autoReset=E,B.enabled=V,B.autoUpdate=$,B.needsUpdate=J,B.type=X}function wt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function W(E){let V=E.target;V.removeEventListener("dispose",W),xt(V)}function xt(E){Tt(E),At.remove(E)}function Tt(E){let V=At.get(E).programs;V!==void 0&&(V.forEach(function($){A.releaseProgram($)}),E.isShaderMaterial&&A.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,$,J,X,Pt){V===null&&(V=kt);let Nt=X.isMesh&&X.matrixWorld.determinant()<0,Bt=ef(E,V,$,J,X);et.setMaterial(J,Nt);let Vt=$.index,Kt=1;if(J.wireframe===!0){if(Vt=b.getWireframeAttribute($),Vt===void 0)return;Kt=2}let Xt=$.drawRange,qt=$.attributes.position,ge=Xt.start*Kt,tn=(Xt.start+Xt.count)*Kt;Pt!==null&&(ge=Math.max(ge,Pt.start*Kt),tn=Math.min(tn,(Pt.start+Pt.count)*Kt)),Vt!==null?(ge=Math.max(ge,0),tn=Math.min(tn,Vt.count)):qt!=null&&(ge=Math.max(ge,0),tn=Math.min(tn,qt.count));let be=tn-ge;if(be<0||be===1/0)return;rt.setup(X,J,Bt,$,Vt);let Un,he=St;if(Vt!==null&&(Un=p.get(Vt),he=_t,he.setIndex(Un)),X.isMesh)J.wireframe===!0?(et.setLineWidth(J.wireframeLinewidth*It()),he.setMode(I.LINES)):he.setMode(I.TRIANGLES);else if(X.isLine){let Yt=J.linewidth;Yt===void 0&&(Yt=1),et.setLineWidth(Yt*It()),X.isLineSegments?he.setMode(I.LINES):X.isLineLoop?he.setMode(I.LINE_LOOP):he.setMode(I.LINE_STRIP)}else X.isPoints?he.setMode(I.POINTS):X.isSprite&&he.setMode(I.TRIANGLES);if(X.isBatchedMesh)he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)he.renderInstances(ge,be,X.count);else if($.isInstancedBufferGeometry){let Yt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Qo=Math.min($.instanceCount,Yt);he.renderInstances(ge,be,Qo)}else he.render(ge,be)};function Ht(E,V,$){E.transparent===!0&&E.side===Ge&&E.forceSinglePass===!1?(E.side=Fe,E.needsUpdate=!0,yr(E,V,$),E.side=oi,E.needsUpdate=!0,yr(E,V,$),E.side=Ge):yr(E,V,$)}this.compile=function(E,V,$=null){$===null&&($=E),_=H.get($),_.init(),w.push(_),$.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),E!==$&&E.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(v._useLegacyLights);let J=new Set;return E.traverse(function(X){let Pt=X.material;if(Pt)if(Array.isArray(Pt))for(let Nt=0;Nt<Pt.length;Nt++){let Bt=Pt[Nt];Ht(Bt,$,X),J.add(Bt)}else Ht(Pt,$,X),J.add(Pt)}),w.pop(),_=null,J},this.compileAsync=function(E,V,$=null){let J=this.compile(E,V,$);return new Promise(X=>{function Pt(){if(J.forEach(function(Nt){At.get(Nt).currentProgram.isReady()&&J.delete(Nt)}),J.size===0){X(E);return}setTimeout(Pt,10)}st.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Jt=null;function ve(E){Jt&&Jt(E)}function on(){ke.stop()}function ie(){ke.start()}let ke=new hu;ke.setAnimationLoop(ve),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(E){Jt=E,Ot.setAnimationLoop(E),E===null?ke.stop():ke.start()},Ot.addEventListener("sessionstart",on),Ot.addEventListener("sessionend",ie),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(V),V=Ot.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,V,C),_=H.get(E,w.length),_.init(),w.push(_),yt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),zt.setFromProjectionMatrix(yt),ht=this.localClippingEnabled,K=k.init(this.clippingPlanes,ht),y=j.get(E,m.length),y.init(),m.push(y),wn(E,V,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(tt,Q),this.info.render.frame++,K===!0&&k.beginShadows();let $=_.state.shadowsArray;if(B.render($,E,V),K===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1)&&nt.render(y,E),_.setupLights(v._useLegacyLights),V.isArrayCamera){let J=V.cameras;for(let X=0,Pt=J.length;X<Pt;X++){let Nt=J[X];hc(y,E,Nt,Nt.viewport)}}else hc(y,E,V);C!==null&&(Dt.updateMultisampleRenderTarget(C),Dt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,V),rt.resetDefaultState(),z=-1,q=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function wn(E,V,$,J){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||zt.intersectsSprite(E)){J&&ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(yt);let Nt=T.update(E),Bt=E.material;Bt.visible&&y.push(E,Nt,Bt,$,ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||zt.intersectsObject(E))){let Nt=T.update(E),Bt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ft.copy(E.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),ft.copy(Nt.boundingSphere.center)),ft.applyMatrix4(E.matrixWorld).applyMatrix4(yt)),Array.isArray(Bt)){let Vt=Nt.groups;for(let Kt=0,Xt=Vt.length;Kt<Xt;Kt++){let qt=Vt[Kt],ge=Bt[qt.materialIndex];ge&&ge.visible&&y.push(E,Nt,ge,$,ft.z,qt)}}else Bt.visible&&y.push(E,Nt,Bt,$,ft.z,null)}}let Pt=E.children;for(let Nt=0,Bt=Pt.length;Nt<Bt;Nt++)wn(Pt[Nt],V,$,J)}function hc(E,V,$,J){let X=E.opaque,Pt=E.transmissive,Nt=E.transparent;_.setupLightsView($),K===!0&&k.setGlobalState(v.clippingPlanes,$),Pt.length>0&&tf(X,Pt,V,$),J&&et.viewport(M.copy(J)),X.length>0&&vr(X,V,$),Pt.length>0&&vr(Pt,V,$),Nt.length>0&&vr(Nt,V,$),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function tf(E,V,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Pt=pt.isWebGL2;Rt===null&&(Rt=new Gn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")?qs:ri,minFilter:Ti,samples:Pt?4:0})),v.getDrawingBufferSize(vt),Pt?Rt.setSize(vt.x,vt.y):Rt.setSize(Za(vt.x),Za(vt.y));let Nt=v.getRenderTarget();v.setRenderTarget(Rt),v.getClearColor(lt),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear();let Bt=v.toneMapping;v.toneMapping=An,vr(E,$,J),Dt.updateMultisampleRenderTarget(Rt),Dt.updateRenderTargetMipmap(Rt);let Vt=!1;for(let Kt=0,Xt=V.length;Kt<Xt;Kt++){let qt=V[Kt],ge=qt.object,tn=qt.geometry,be=qt.material,Un=qt.group;if(be.side===Ge&&ge.layers.test(J.layers)){let he=be.side;be.side=Fe,be.needsUpdate=!0,uc(ge,$,J,tn,be,Un),be.side=he,be.needsUpdate=!0,Vt=!0}}Vt===!0&&(Dt.updateMultisampleRenderTarget(Rt),Dt.updateRenderTargetMipmap(Rt)),v.setRenderTarget(Nt),v.setClearColor(lt,N),v.toneMapping=Bt}function vr(E,V,$){let J=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Pt=E.length;X<Pt;X++){let Nt=E[X],Bt=Nt.object,Vt=Nt.geometry,Kt=J===null?Nt.material:J,Xt=Nt.group;Bt.layers.test($.layers)&&uc(Bt,V,$,Vt,Kt,Xt)}}function uc(E,V,$,J,X,Pt){E.onBeforeRender(v,V,$,J,X,Pt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(v,V,$,J,E,Pt),X.transparent===!0&&X.side===Ge&&X.forceSinglePass===!1?(X.side=Fe,X.needsUpdate=!0,v.renderBufferDirect($,V,J,X,E,Pt),X.side=oi,X.needsUpdate=!0,v.renderBufferDirect($,V,J,X,E,Pt),X.side=Ge):v.renderBufferDirect($,V,J,X,E,Pt),E.onAfterRender(v,V,$,J,X,Pt)}function yr(E,V,$){V.isScene!==!0&&(V=kt);let J=At.get(E),X=_.state.lights,Pt=_.state.shadowsArray,Nt=X.state.version,Bt=A.getParameters(E,X.state,Pt,V,$),Vt=A.getProgramCacheKey(Bt),Kt=J.programs;J.environment=E.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(E.isMeshStandardMaterial?f:Gt).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",W),Kt=new Map,J.programs=Kt);let Xt=Kt.get(Vt);if(Xt!==void 0){if(J.currentProgram===Xt&&J.lightsStateVersion===Nt)return dc(E,Bt),Xt}else Bt.uniforms=A.getUniforms(E),E.onBuild($,Bt,v),E.onBeforeCompile(Bt,v),Xt=A.acquireProgram(Bt,Vt),Kt.set(Vt,Xt),J.uniforms=Bt.uniforms;let qt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=k.uniform),dc(E,Bt),J.needsLights=sf(E),J.lightsStateVersion=Nt,J.needsLights&&(qt.ambientLightColor.value=X.state.ambient,qt.lightProbe.value=X.state.probe,qt.directionalLights.value=X.state.directional,qt.directionalLightShadows.value=X.state.directionalShadow,qt.spotLights.value=X.state.spot,qt.spotLightShadows.value=X.state.spotShadow,qt.rectAreaLights.value=X.state.rectArea,qt.ltc_1.value=X.state.rectAreaLTC1,qt.ltc_2.value=X.state.rectAreaLTC2,qt.pointLights.value=X.state.point,qt.pointLightShadows.value=X.state.pointShadow,qt.hemisphereLights.value=X.state.hemi,qt.directionalShadowMap.value=X.state.directionalShadowMap,qt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qt.spotShadowMap.value=X.state.spotShadowMap,qt.spotLightMatrix.value=X.state.spotLightMatrix,qt.spotLightMap.value=X.state.spotLightMap,qt.pointShadowMap.value=X.state.pointShadowMap,qt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Xt,J.uniformsList=null,Xt}function fc(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=ps.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function dc(E,V){let $=At.get(E);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function ef(E,V,$,J,X){V.isScene!==!0&&(V=kt),Dt.resetTextureUnits();let Pt=V.fog,Nt=J.isMeshStandardMaterial?V.environment:null,Bt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ci,Vt=(J.isMeshStandardMaterial?f:Gt).get(J.envMap||Nt),Kt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!$.morphAttributes.position,ge=!!$.morphAttributes.normal,tn=!!$.morphAttributes.color,be=An;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=v.toneMapping);let Un=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=Un!==void 0?Un.length:0,Yt=At.get(J),Qo=_.state.lights;if(K===!0&&(ht===!0||E!==q)){let an=E===q&&J.id===z;k.setState(J,E,an)}let re=!1;J.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Qo.state.version||Yt.outputColorSpace!==Bt||X.isBatchedMesh&&Yt.batching===!1||!X.isBatchedMesh&&Yt.batching===!0||X.isInstancedMesh&&Yt.instancing===!1||!X.isInstancedMesh&&Yt.instancing===!0||X.isSkinnedMesh&&Yt.skinning===!1||!X.isSkinnedMesh&&Yt.skinning===!0||X.isInstancedMesh&&Yt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Yt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Yt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Yt.instancingMorph===!1&&X.morphTexture!==null||Yt.envMap!==Vt||J.fog===!0&&Yt.fog!==Pt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==k.numPlanes||Yt.numIntersection!==k.numIntersection)||Yt.vertexAlphas!==Kt||Yt.vertexTangents!==Xt||Yt.morphTargets!==qt||Yt.morphNormals!==ge||Yt.morphColors!==tn||Yt.toneMapping!==be||pt.isWebGL2===!0&&Yt.morphTargetsCount!==he)&&(re=!0):(re=!0,Yt.__version=J.version);let pi=Yt.currentProgram;re===!0&&(pi=yr(J,V,X));let pc=!1,Is=!1,ta=!1,Ue=pi.getUniforms(),mi=Yt.uniforms;if(et.useProgram(pi.program)&&(pc=!0,Is=!0,ta=!0),J.id!==z&&(z=J.id,Is=!0),pc||q!==E){Ue.setValue(I,"projectionMatrix",E.projectionMatrix),Ue.setValue(I,"viewMatrix",E.matrixWorldInverse);let an=Ue.map.cameraPosition;an!==void 0&&an.setValue(I,ft.setFromMatrixPosition(E.matrixWorld)),pt.logarithmicDepthBuffer&&Ue.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ue.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Is=!0,ta=!0)}if(X.isSkinnedMesh){Ue.setOptional(I,X,"bindMatrix"),Ue.setOptional(I,X,"bindMatrixInverse");let an=X.skeleton;an&&(pt.floatVertexTextures?(an.boneTexture===null&&an.computeBoneTexture(),Ue.setValue(I,"boneTexture",an.boneTexture,Dt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(Ue.setOptional(I,X,"batchingTexture"),Ue.setValue(I,"batchingTexture",X._matricesTexture,Dt));let ea=$.morphAttributes;if((ea.position!==void 0||ea.normal!==void 0||ea.color!==void 0&&pt.isWebGL2===!0)&&G.update(X,$,pi),(Is||Yt.receiveShadow!==X.receiveShadow)&&(Yt.receiveShadow=X.receiveShadow,Ue.setValue(I,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(mi.envMap.value=Vt,mi.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),Is&&(Ue.setValue(I,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&nf(mi,ta),Pt&&J.fog===!0&&U.refreshFogUniforms(mi,Pt),U.refreshMaterialUniforms(mi,J,it,Z,Rt),ps.upload(I,fc(Yt),mi,Dt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ps.upload(I,fc(Yt),mi,Dt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ue.setValue(I,"center",X.center),Ue.setValue(I,"modelViewMatrix",X.modelViewMatrix),Ue.setValue(I,"normalMatrix",X.normalMatrix),Ue.setValue(I,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let an=J.uniformsGroups;for(let na=0,rf=an.length;na<rf;na++)if(pt.isWebGL2){let mc=an[na];Et.update(mc,pi),Et.bind(mc,pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pi}function nf(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function sf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,V,$){At.get(E.texture).__webglTexture=V,At.get(E.depthTexture).__webglTexture=$;let J=At.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){let $=At.get(E);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,$=0){C=E,L=V,R=$;let J=!0,X=null,Pt=!1,Nt=!1;if(E){let Vt=At.get(E);Vt.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(I.FRAMEBUFFER,null),J=!1):Vt.__webglFramebuffer===void 0?Dt.setupRenderTarget(E):Vt.__hasExternalTextures&&Dt.rebindTextures(E,At.get(E.texture).__webglTexture,At.get(E.depthTexture).__webglTexture);let Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Nt=!0);let Xt=At.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?X=Xt[V][$]:X=Xt[V],Pt=!0):pt.isWebGL2&&E.samples>0&&Dt.useMultisampledRTT(E)===!1?X=At.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[$]:X=Xt,M.copy(E.viewport),P.copy(E.scissor),ot=E.scissorTest}else M.copy(ct).multiplyScalar(it).floor(),P.copy(ut).multiplyScalar(it).floor(),ot=Mt;if(et.bindFramebuffer(I.FRAMEBUFFER,X)&&pt.drawBuffers&&J&&et.drawBuffers(E,X),et.viewport(M),et.scissor(P),et.setScissorTest(ot),Pt){let Vt=At.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Vt.__webglTexture,$)}else if(Nt){let Vt=At.get(E.texture),Kt=V||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,$||0,Kt)}z=-1},this.readRenderTargetPixels=function(E,V,$,J,X,Pt,Nt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=At.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Bt=Bt[Nt]),Bt){et.bindFramebuffer(I.FRAMEBUFFER,Bt);try{let Vt=E.texture,Kt=Vt.format,Xt=Vt.type;if(Kt!==xn&&at.convert(Kt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qt=Xt===qs&&(st.has("EXT_color_buffer_half_float")||pt.isWebGL2&&st.has("EXT_color_buffer_float"));if(Xt!==ri&&at.convert(Xt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xt===En&&(pt.isWebGL2||st.has("OES_texture_float")||st.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-J&&$>=0&&$<=E.height-X&&I.readPixels(V,$,J,X,at.convert(Kt),at.convert(Xt),Pt)}finally{let Vt=C!==null?At.get(C).__webglFramebuffer:null;et.bindFramebuffer(I.FRAMEBUFFER,Vt)}}},this.copyFramebufferToTexture=function(E,V,$=0){let J=Math.pow(2,-$),X=Math.floor(V.image.width*J),Pt=Math.floor(V.image.height*J);Dt.setTexture2D(V,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,E.x,E.y,X,Pt),et.unbindTexture()},this.copyTextureToTexture=function(E,V,$,J=0){let X=V.image.width,Pt=V.image.height,Nt=at.convert($.format),Bt=at.convert($.type);Dt.setTexture2D($,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment),V.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,J,E.x,E.y,X,Pt,Nt,Bt,V.image.data):V.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,J,E.x,E.y,V.mipmaps[0].width,V.mipmaps[0].height,Nt,V.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,J,E.x,E.y,Nt,Bt,V.image),J===0&&$.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(E,V,$,J,X=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pt=Math.round(E.max.x-E.min.x),Nt=Math.round(E.max.y-E.min.y),Bt=E.max.z-E.min.z+1,Vt=at.convert(J.format),Kt=at.convert(J.type),Xt;if(J.isData3DTexture)Dt.setTexture3D(J,0),Xt=I.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)Dt.setTexture2DArray(J,0),Xt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,J.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,J.unpackAlignment);let qt=I.getParameter(I.UNPACK_ROW_LENGTH),ge=I.getParameter(I.UNPACK_IMAGE_HEIGHT),tn=I.getParameter(I.UNPACK_SKIP_PIXELS),be=I.getParameter(I.UNPACK_SKIP_ROWS),Un=I.getParameter(I.UNPACK_SKIP_IMAGES),he=$.isCompressedTexture?$.mipmaps[X]:$.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,E.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,E.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,E.min.z),$.isDataTexture||$.isData3DTexture?I.texSubImage3D(Xt,X,V.x,V.y,V.z,Pt,Nt,Bt,Vt,Kt,he.data):J.isCompressedArrayTexture?I.compressedTexSubImage3D(Xt,X,V.x,V.y,V.z,Pt,Nt,Bt,Vt,he.data):I.texSubImage3D(Xt,X,V.x,V.y,V.z,Pt,Nt,Bt,Vt,Kt,he),I.pixelStorei(I.UNPACK_ROW_LENGTH,qt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge),I.pixelStorei(I.UNPACK_SKIP_PIXELS,tn),I.pixelStorei(I.UNPACK_SKIP_ROWS,be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Un),X===0&&J.generateMipmaps&&I.generateMipmap(Xt),et.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?Dt.setTextureCube(E,0):E.isData3DTexture?Dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Dt.setTexture2DArray(E,0):Dt.setTexture2D(E,0),et.unbindTexture()},this.resetState=function(){L=0,R=0,C=null,et.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===zl?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===Io?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},hl=class extends $s{};hl.prototype.isWebGL1Renderer=!0;var fo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},po=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ul=class extends Je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Re,h=Re,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new ee,kh=new ee,Gr=[],Vh=new Hn,i_=new ee,zs=new le,Bs=new Ri,mo=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,i_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Vh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Bs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(i),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),kh.multiplyMatrices(i,as),zs.matrixWorld=kh,zs.raycast(t,Gr);for(let o=0,a=Gr.length;o<a;o++){let l=Gr[o];l.instanceId=r,l.object=this,e.push(l)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(s*this.count),s,this.count,eu,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Cn=class extends Je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,g=(o-h)/d;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new ee;for(let g=0;g<=t;g++){let x=g/t;s[g]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ce(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Ce(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ks=class extends hn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,g=c-this.aY;l=d*h-g*u+this.aX,c=d*u+g*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends Ks{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,g*=h,s(o,a,d,g)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Hr=new D,Oa=new kl,Fa=new kl,za=new kl,dl=class extends hn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),g),y=Math.pow(u.distanceToSquared(d),g),_=Math.pow(d.distanceToSquared(h),g);y<1e-4&&(y=1),x<1e-4&&(x=y),_<1e-4&&(_=y),Oa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,y,_),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,y,_),za.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,y,_)}else this.curveType==="catmullrom"&&(Oa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),za.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Oa.calc(l),Fa.calc(l),za.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function s_(n,t){let e=1-n;return e*e*t}function r_(n,t){return 2*(1-n)*n*t}function o_(n,t){return n*n*t}function Gs(n,t,e,i){return s_(n,t)+r_(n,e)+o_(n,i)}function a_(n,t){let e=1-n;return e*e*e*t}function l_(n,t){let e=1-n;return 3*e*e*n*t}function c_(n,t){return 3*(1-n)*n*n*t}function h_(n,t){return n*n*n*t}function Hs(n,t,e,i,s){return a_(n,t)+l_(n,e)+c_(n,i)+h_(n,s)}var go=class extends hn{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends hn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y),Hs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends hn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends hn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends hn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends hn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Gs(t,s.x,r.x,o.x),Gs(t,s.y,r.y,o.y),Gs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Gh(a,l.x,c.x,h.x,u.x),Gh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},_l=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:dl,CubicBezierCurve:go,CubicBezierCurve3:pl,EllipseCurve:Ks,LineCurve:_o,LineCurve3:ml,QuadraticBezierCurve:xo,QuadraticBezierCurve3:gl,SplineCurve:vo}),xl=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _l[s.type]().fromJSON(s))}return this}},yo=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _o(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new xo(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new go(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ks(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mo=class n extends de{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,d=new mt,g=new D,x=new D,y=new D,_=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:_=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,g.x=m*1,g.y=-_,g.z=m*0,y.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:_=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,g.x=m*1,g.y=-_,g.z=m*0,x.copy(g),g.x+=y.x,g.y+=y.y,g.z+=y.z,g.normalize(),l.push(g.x,g.y,g.z),y.copy(x)}for(let w=0;w<=e;w++){let v=i+w*h*s,S=Math.sin(v),L=Math.cos(v);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*S,u.y=t[R].y,u.z=t[R].x*L,o.push(u.x,u.y,u.z),d.x=w/e,d.y=R/(t.length-1),a.push(d.x,d.y);let C=l[3*R+0]*S,z=l[3*R+1],q=l[3*R+0]*L;c.push(C,z,q)}}for(let w=0;w<e;w++)for(let v=0;v<t.length-1;v++){let S=v+w*t.length,L=S,R=S+t.length,C=S+t.length+1,z=S+1;r.push(L,R,z),r.push(C,z,R)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var vs=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let g=i+u/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},je=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],g=[],x=0,y=[],_=i/2,m=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(g,2));function w(){let S=new D,L=new D,R=0,C=(e-t)/i;for(let z=0;z<=r;z++){let q=[],M=z/r,P=M*(e-t)+t;for(let ot=0;ot<=s;ot++){let lt=ot/s,N=lt*l+a,Y=Math.sin(N),Z=Math.cos(N);L.x=P*Y,L.y=-M*i+_,L.z=P*Z,u.push(L.x,L.y,L.z),S.set(Y,C,Z).normalize(),d.push(S.x,S.y,S.z),g.push(lt,1-M),q.push(x++)}y.push(q)}for(let z=0;z<s;z++)for(let q=0;q<r;q++){let M=y[q][z],P=y[q+1][z],ot=y[q+1][z+1],lt=y[q][z+1];h.push(M,P,lt),h.push(P,ot,lt),R+=6}c.addGroup(m,R,0),m+=R}function v(S){let L=x,R=new mt,C=new D,z=0,q=S===!0?t:e,M=S===!0?1:-1;for(let ot=1;ot<=s;ot++)u.push(0,_*M,0),d.push(0,M,0),g.push(.5,.5),x++;let P=x;for(let ot=0;ot<=s;ot++){let N=ot/s*l+a,Y=Math.cos(N),Z=Math.sin(N);C.x=q*Z,C.y=_*M,C.z=q*Y,u.push(C.x,C.y,C.z),d.push(0,M,0),R.x=Y*.5+.5,R.y=Z*.5*M+.5,g.push(R.x,R.y),x++}for(let ot=0;ot<s;ot++){let lt=L+ot,N=P+ot;S===!0?h.push(N,N+1,lt):h.push(N+1,N,lt),z+=3}c.addGroup(m,z,S===!0?1:2),m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class n extends je{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vl=class n extends de{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let v=new D,S=new D,L=new D;for(let R=0;R<e.length;R+=3)g(e[R+0],v),g(e[R+1],S),g(e[R+2],L),l(v,S,L,w)}function l(w,v,S,L){let R=L+1,C=[];for(let z=0;z<=R;z++){C[z]=[];let q=w.clone().lerp(S,z/R),M=v.clone().lerp(S,z/R),P=R-z;for(let ot=0;ot<=P;ot++)ot===0&&z===R?C[z][ot]=q:C[z][ot]=q.clone().lerp(M,ot/P)}for(let z=0;z<R;z++)for(let q=0;q<2*(R-z)-1;q++){let M=Math.floor(q/2);q%2===0?(d(C[z][M+1]),d(C[z+1][M]),d(C[z][M])):(d(C[z][M+1]),d(C[z+1][M+1]),d(C[z+1][M]))}}function c(w){let v=new D;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(w),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function h(){let w=new D;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let S=_(w)/2/Math.PI+.5,L=m(w)/Math.PI+.5;o.push(S,1-L)}x(),u()}function u(){for(let w=0;w<o.length;w+=6){let v=o[w+0],S=o[w+2],L=o[w+4],R=Math.max(v,S,L),C=Math.min(v,S,L);R>.9&&C<.1&&(v<.2&&(o[w+0]+=1),S<.2&&(o[w+2]+=1),L<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function g(w,v){let S=w*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function x(){let w=new D,v=new D,S=new D,L=new D,R=new mt,C=new mt,z=new mt;for(let q=0,M=0;q<r.length;q+=9,M+=6){w.set(r[q+0],r[q+1],r[q+2]),v.set(r[q+3],r[q+4],r[q+5]),S.set(r[q+6],r[q+7],r[q+8]),R.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),z.set(o[M+4],o[M+5]),L.copy(w).add(v).add(S).divideScalar(3);let P=_(L);y(R,M+0,w,P),y(C,M+2,v,P),y(z,M+4,S,P)}}function y(w,v,S,L){L<0&&w.x===1&&(o[v]=w.x-1),S.x===0&&S.z===0&&(o[v]=L/2/Math.PI+.5)}function _(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ys=class extends yo{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new yo().fromJSON(s))}return this}},u_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=gu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,g;if(i&&(r=g_(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let x=e;x<s;x+=e)u=n[x],d=n[x+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);g=Math.max(c-a,h-l),g=g!==0?32767/g:0}return js(r,o,e,a,l,g,0),o}};function gu(n,t,e,i,s){let r,o;if(s===A_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Hh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Hh(r,n[r],n[r+1],o);return o&&Uo(o,o.next)&&(tr(o),o=o.next),o}function Ci(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Uo(e,e.next)||ue(e.prev,e,e.next)===0)){if(tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function js(n,t,e,i,s,r,o){if(!n)return;!o&&r&&M_(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?d_(n,i,s,r):f_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),tr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=p_(Ci(n),t,e),js(n,t,e,i,s,r,2)):o===2&&m_(n,t,e,i,s,r):js(Ci(n),t,e,i,s,r,1);break}}}function f_(n){let t=n.prev,e=n,i=n.next;if(ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,g=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=g&&us(s,a,r,l,o,c,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function d_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,g=a<l?a<c?a:c:l<c?l:c,x=h<u?h<d?h:d:u<d?u:d,y=a>l?a>c?a:c:l>c?l:c,_=h>u?h>d?h:d:u>d?u:d,m=yl(g,x,t,e,i),w=yl(y,_,t,e,i),v=n.prevZ,S=n.nextZ;for(;v&&v.z>=m&&S&&S.z<=w;){if(v.x>=g&&v.x<=y&&v.y>=x&&v.y<=_&&v!==s&&v!==o&&us(a,h,l,u,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=g&&S.x<=y&&S.y>=x&&S.y<=_&&S!==s&&S!==o&&us(a,h,l,u,c,d,S.x,S.y)&&ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=m;){if(v.x>=g&&v.x<=y&&v.y>=x&&v.y<=_&&v!==s&&v!==o&&us(a,h,l,u,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=w;){if(S.x>=g&&S.x<=y&&S.y>=x&&S.y<=_&&S!==s&&S!==o&&us(a,h,l,u,c,d,S.x,S.y)&&ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function p_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Uo(s,r)&&_u(s,i,i.next,r)&&Qs(s,r)&&Qs(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),tr(i),tr(i.next),i=n=r),i=i.next}while(i!==n);return Ci(i)}function m_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&w_(o,a)){let l=xu(o,a);o=Ci(o,o.next),l=Ci(l,l.next),js(o,t,e,i,s,r,0),js(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function g_(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=gu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(S_(c));for(s.sort(__),r=0;r<s.length;r++)e=x_(s[r],e);return e}function __(n,t){return n.x-t.x}function x_(n,t){let e=v_(n,t);if(!e)return t;let i=xu(e,n);return Ci(i,i.next),Ci(e,e.next)}function v_(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&us(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Qs(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&y_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function y_(n,t){return ue(n.prev,n,t.prev)<0&&ue(t.next,n,n.next)<0}function M_(n,t,e,i){let s=n;do s.z===0&&(s.z=yl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,b_(s)}function b_(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function yl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function S_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function us(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function w_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!T_(n,t)&&(Qs(n,t)&&Qs(t,n)&&E_(n,t)&&(ue(n.prev,n,t.prev)||ue(n,t.prev,t))||Uo(n,t)&&ue(n.prev,n,n.next)>0&&ue(t.prev,t,t.next)>0)}function ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Uo(n,t){return n.x===t.x&&n.y===t.y}function _u(n,t,e,i){let s=Xr(ue(n,t,e)),r=Xr(ue(n,t,i)),o=Xr(ue(e,i,n)),a=Xr(ue(e,i,t));return!!(s!==r&&o!==a||s===0&&Wr(n,e,t)||r===0&&Wr(n,i,t)||o===0&&Wr(e,n,i)||a===0&&Wr(e,t,i))}function Wr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Xr(n){return n>0?1:n<0?-1:0}function T_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&_u(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qs(n,t){return ue(n.prev,n,n.next)<0?ue(n,t,n.next)>=0&&ue(n,n.prev,t)>=0:ue(n,t,n.prev)<0||ue(n,n.next,t)<0}function E_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xu(n,t){let e=new Ml(n.i,n.x,n.y),i=new Ml(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hh(n,t,e,i){let s=new Ml(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ml(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function A_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ws=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wh(t),Xh(i,t);let o=t.length;e.forEach(Wh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xh(i,e[l]);let a=u_.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var er=class n extends de{constructor(t=new ys([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:R_,v,S=!1,L,R,C,z;m&&(v=m.getSpacedPoints(h),S=!0,d=!1,L=m.computeFrenetFrames(h,!1),R=new D,C=new D,z=new D),d||(_=0,g=0,x=0,y=0);let q=a.extractPoints(c),M=q.shape,P=q.holes;if(!Ws.isClockWise(M)){M=M.reverse();for(let I=0,dt=P.length;I<dt;I++){let st=P[I];Ws.isClockWise(st)&&(P[I]=st.reverse())}}let lt=Ws.triangulateShape(M,P),N=M;for(let I=0,dt=P.length;I<dt;I++){let st=P[I];M=M.concat(st)}function Y(I,dt,st){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(dt,st)}let Z=M.length,it=lt.length;function tt(I,dt,st){let pt,et,Ct,At=I.x-dt.x,Dt=I.y-dt.y,Gt=st.x-I.x,f=st.y-I.y,p=At*At+Dt*Dt,b=At*f-Dt*Gt;if(Math.abs(b)>Number.EPSILON){let T=Math.sqrt(p),A=Math.sqrt(Gt*Gt+f*f),U=dt.x-Dt/T,j=dt.y+At/T,H=st.x-f/A,k=st.y+Gt/A,B=((H-U)*f-(k-j)*Gt)/(At*f-Dt*Gt);pt=U+At*B-I.x,et=j+Dt*B-I.y;let nt=pt*pt+et*et;if(nt<=2)return new mt(pt,et);Ct=Math.sqrt(nt/2)}else{let T=!1;At>Number.EPSILON?Gt>Number.EPSILON&&(T=!0):At<-Number.EPSILON?Gt<-Number.EPSILON&&(T=!0):Math.sign(Dt)===Math.sign(f)&&(T=!0),T?(pt=-Dt,et=At,Ct=Math.sqrt(p)):(pt=At,et=Dt,Ct=Math.sqrt(p/2))}return new mt(pt/Ct,et/Ct)}let Q=[];for(let I=0,dt=N.length,st=dt-1,pt=I+1;I<dt;I++,st++,pt++)st===dt&&(st=0),pt===dt&&(pt=0),Q[I]=tt(N[I],N[st],N[pt]);let ct=[],ut,Mt=Q.concat();for(let I=0,dt=P.length;I<dt;I++){let st=P[I];ut=[];for(let pt=0,et=st.length,Ct=et-1,At=pt+1;pt<et;pt++,Ct++,At++)Ct===et&&(Ct=0),At===et&&(At=0),ut[pt]=tt(st[pt],st[Ct],st[At]);ct.push(ut),Mt=Mt.concat(ut)}for(let I=0;I<_;I++){let dt=I/_,st=g*Math.cos(dt*Math.PI/2),pt=x*Math.sin(dt*Math.PI/2)+y;for(let et=0,Ct=N.length;et<Ct;et++){let At=Y(N[et],Q[et],pt);yt(At.x,At.y,-st)}for(let et=0,Ct=P.length;et<Ct;et++){let At=P[et];ut=ct[et];for(let Dt=0,Gt=At.length;Dt<Gt;Dt++){let f=Y(At[Dt],ut[Dt],pt);yt(f.x,f.y,-st)}}}let zt=x+y;for(let I=0;I<Z;I++){let dt=d?Y(M[I],Mt[I],zt):M[I];S?(C.copy(L.normals[0]).multiplyScalar(dt.x),R.copy(L.binormals[0]).multiplyScalar(dt.y),z.copy(v[0]).add(C).add(R),yt(z.x,z.y,z.z)):yt(dt.x,dt.y,0)}for(let I=1;I<=h;I++)for(let dt=0;dt<Z;dt++){let st=d?Y(M[dt],Mt[dt],zt):M[dt];S?(C.copy(L.normals[I]).multiplyScalar(st.x),R.copy(L.binormals[I]).multiplyScalar(st.y),z.copy(v[I]).add(C).add(R),yt(z.x,z.y,z.z)):yt(st.x,st.y,u/h*I)}for(let I=_-1;I>=0;I--){let dt=I/_,st=g*Math.cos(dt*Math.PI/2),pt=x*Math.sin(dt*Math.PI/2)+y;for(let et=0,Ct=N.length;et<Ct;et++){let At=Y(N[et],Q[et],pt);yt(At.x,At.y,u+st)}for(let et=0,Ct=P.length;et<Ct;et++){let At=P[et];ut=ct[et];for(let Dt=0,Gt=At.length;Dt<Gt;Dt++){let f=Y(At[Dt],ut[Dt],pt);S?yt(f.x,f.y+v[h-1].y,v[h-1].x+st):yt(f.x,f.y,u+st)}}}K(),ht();function K(){let I=s.length/3;if(d){let dt=0,st=Z*dt;for(let pt=0;pt<it;pt++){let et=lt[pt];vt(et[2]+st,et[1]+st,et[0]+st)}dt=h+_*2,st=Z*dt;for(let pt=0;pt<it;pt++){let et=lt[pt];vt(et[0]+st,et[1]+st,et[2]+st)}}else{for(let dt=0;dt<it;dt++){let st=lt[dt];vt(st[2],st[1],st[0])}for(let dt=0;dt<it;dt++){let st=lt[dt];vt(st[0]+Z*h,st[1]+Z*h,st[2]+Z*h)}}i.addGroup(I,s.length/3-I,0)}function ht(){let I=s.length/3,dt=0;Rt(N,dt),dt+=N.length;for(let st=0,pt=P.length;st<pt;st++){let et=P[st];Rt(et,dt),dt+=et.length}i.addGroup(I,s.length/3-I,1)}function Rt(I,dt){let st=I.length;for(;--st>=0;){let pt=st,et=st-1;et<0&&(et=I.length-1);for(let Ct=0,At=h+_*2;Ct<At;Ct++){let Dt=Z*Ct,Gt=Z*(Ct+1),f=dt+pt+Dt,p=dt+et+Dt,b=dt+et+Gt,T=dt+pt+Gt;ft(f,p,b,T)}}}function yt(I,dt,st){l.push(I),l.push(dt),l.push(st)}function vt(I,dt,st){kt(I),kt(dt),kt(st);let pt=s.length/3,et=w.generateTopUV(i,s,pt-3,pt-2,pt-1);It(et[0]),It(et[1]),It(et[2])}function ft(I,dt,st,pt){kt(I),kt(dt),kt(pt),kt(dt),kt(st),kt(pt);let et=s.length/3,Ct=w.generateSideWallUV(i,s,et-6,et-3,et-2,et-1);It(Ct[0]),It(Ct[1]),It(Ct[3]),It(Ct[1]),It(Ct[2]),It(Ct[3])}function kt(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function It(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return C_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _l[s.type]().fromJSON(s)),new n(i,t.options)}},R_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],g=t[s*3+1],x=t[s*3+2],y=t[r*3],_=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-u),new mt(d,1-x),new mt(y,1-m)]:[new mt(a,1-l),new mt(h,1-u),new mt(g,1-x),new mt(_,1-m)]}};function C_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class n extends vl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ms=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,g=[],x=[],y=[],_=[];for(let m=0;m<=i;m++){let w=[],v=m/i,S=0;m===0&&o===0?S=.5/e:m===i&&l===Math.PI&&(S=-.5/e);for(let L=0;L<=e;L++){let R=L/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),_.push(R+S,1-v),w.push(c++)}h.push(w)}for(let m=0;m<i;m++)for(let w=0;w<e;w++){let v=h[m][w+1],S=h[m][w],L=h[m+1][w],R=h[m+1][w+1];(m!==0||o>0)&&g.push(v,S,R),(m!==i-1||l<Math.PI)&&g.push(S,L,R)}this.setIndex(g),this.setAttribute("position",new Qt(x,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pi=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let g=0;g<=i;g++)for(let x=0;x<=s;x++){let y=x/s*r,_=g/i*Math.PI*2;u.x=(t+e*Math.cos(_))*Math.cos(y),u.y=(t+e*Math.cos(_))*Math.sin(y),u.z=e*Math.sin(_),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(g/i)}for(let g=1;g<=i;g++)for(let x=1;x<=s;x++){let y=(s+1)*g+x-1,_=(s+1)*(g-1)+x-1,m=(s+1)*(g-1)+x,w=(s+1)*g+x;o.push(y,_,w),o.push(_,m,w)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var bs=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},So=class extends li{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new jt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function P_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ss=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends Ss{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:r=t,a=2*e-i;break;case Jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:o=t,l=2*i-e;break;case Jc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-e)/(s-e),y=x*x,_=y*x,m=-d*_+2*d*y-d*x,w=(1+d)*_+(-1.5-2*d)*y+(-.5+d)*x+1,v=(-1-g)*_+(1.5+g)*y+.5*x,S=g*_-g*y;for(let L=0;L!==a;++L)r[L]=m*o[h+L]+w*o[c+L]+v*o[l+L]+S*o[u+L];return r}},Sl=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},wl=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case $r:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&P_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,g=u+i;for(let x=0;x!==i;++x){let y=e[u+x];if(y!==e[d+x]||y!==e[g+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let g=0;g!==i;++g)e[d+g]=e[u+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=$r;var Ii=class extends yn{};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Zr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends yn{};Tl.prototype.ValueTypeName="color";var El=class extends yn{};El.prototype.ValueTypeName="number";var Al=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ir=class extends yn{InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.DefaultInterpolation=$r;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends yn{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Zr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends yn{};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let g=c[u],x=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},I_=new Cl,Pl=class{constructor(t){this.manager=t!==void 0?t:I_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},wo=class extends sr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ba=new ee,qh=new D,Yh=new D,To=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zh=new ee,ks=new D,ka=new D,Il=class extends To{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),i.position.copy(ks),ka.copy(i.position),ka.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ka),i.updateMatrixWorld(),s.makeTranslation(-ks.x,-ks.y,-ks.z),Zh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}},Eo=class extends sr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ll=class extends To{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vl="\\[\\]\\.:\\/",L_=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",U_="[^"+Vl.replace("\\.","")+"]",D_=/((?:WC+[\/:])*)/.source.replace("WC",Gl),N_=/(WCOD+)?/.source.replace("WCOD",U_),O_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),z_=new RegExp("^"+D_+N_+O_+F_+"$"),B_=["material","materials","bones","map"],Ul=class{constructor(t,e,i){let s=i||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L_,"")}static parseTrackName(t){let e=z_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Ul;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var $h=new ee,Ro=class{constructor(t,e,i=0,s=1/0){this.ray=new so(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(t,e=!0,i=[]){return Dl(t,this,i,e),i.sort(Jh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Dl(t[s],this,i,e);return i.sort(Jh),i}};function Jh(n,t){return n.distance-t.distance}function Dl(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Dl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function yu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g])}if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let x=0;x<g.count;++x)u.push(g.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=vu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let g=[];for(let y=0;y<o[h].length;++y)g.push(o[h][y][d]);let x=vu(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function vu(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new We(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,g=h.count;d<g;d++)for(let x=0;x<e;x++){let y=h.getComponent(d,x);a.setComponent(d+u,x,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function rr(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Pn(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Ie(n,t,e,i=1,s=i){let r=new Cn(Pn(n,t,e));return r.colorSpace=we,r.wrapS=r.wrapT=Xs,r.repeat.set(1/i,1/s),r.anisotropy=4,r}function No(n,t,e,i,s,r,o=!0){for(let a=0;a<i;a++){n.fillStyle=o&&r()>.5?`rgba(255,255,255,${s*r()})`:`rgba(0,0,0,${s*r()})`;let l=1+r()*3;n.fillRect(r()*t,r()*e,l,l)}}var Wt=(n,t={})=>new bs({color:n,...t});function k_(n){let t=new Cn(Pn(256,256,e=>{e.fillStyle=n[0],e.fillRect(0,0,256,256);let i=e.createLinearGradient(0,0,60,256);i.addColorStop(0,n[3]),i.addColorStop(.35,n[2]),i.addColorStop(.6,n[1]),i.addColorStop(.8,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256);let s=e.createRadialGradient(100,66,2,100,66,74);s.addColorStop(0,"rgba(255,255,245,.95)"),s.addColorStop(.3,"rgba(255,248,220,.35)"),s.addColorStop(1,"rgba(255,248,220,0)"),e.fillStyle=s,e.fillRect(0,0,256,256)}));return t.colorSpace=we,t}function Mu(){let n=rr(7),t={};t.facade=Wt("#f6f4ee"),t.trim=Wt("#fbfaf6"),t.plinth=Wt(16777215,{map:Ie(256,128,(s,r,o)=>{s.fillStyle="#dcd8cf",s.fillRect(0,0,r,o),No(s,r,o,900,.05,n),s.strokeStyle="rgba(90,84,74,.45)",s.lineWidth=2,s.strokeRect(0,0,128,64),s.strokeRect(128,0,128,64),s.strokeRect(-64,64,128,64),s.strokeRect(64,64,128,64),s.strokeRect(192,64,128,64)},2,.9)}),t.stone=Wt("#d9d5cb"),t.roof=Wt("#8d918f"),t.dark=Wt("#23211f"),t.fake=Wt("#33414d",{emissive:"#1a2732"}),t.gold=new So({matcap:k_(["#5a3f14","#a97a2a","#e0b65a","#f7e3a4"])}),t.brass=t.gold,t.grass=Wt(16777215,{map:Ie(256,256,(s,r,o)=>{s.fillStyle="#6f9150",s.fillRect(0,0,r,o),s.fillStyle="rgba(255,255,220,.07)",s.fillRect(0,0,r/2,o),No(s,r,o,6e3,.09,n)},6)}),t.gravel=Wt(16777215,{map:Ie(256,256,(s,r,o)=>{s.fillStyle="#d9cdb6",s.fillRect(0,0,r,o),No(s,r,o,5e3,.16,n)},3)}),t.leaf=Wt("#4f7a41"),t.leaf2=Wt("#6b9150"),t.hedge=Wt("#3f6a39"),t.trunk=Wt("#6b5644"),t.flower=Wt("#c84f4f"),t.flower2=Wt("#e9c651"),t.water=Wt("#7fb0c4",{emissive:"#1c3a46"}),t.marble=Wt(16777215,{map:Ie(512,512,(s,r,o)=>{for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=(a+l)%2;s.fillStyle=c?"#3d4244":"#efebe2",s.fillRect(a*256,l*256,256,256),s.save(),s.beginPath(),s.rect(a*256,l*256,256,256),s.clip();for(let h=0;h<9;h++){s.strokeStyle=c?`rgba(255,255,255,${.05+n()*.1})`:`rgba(110,104,96,${.06+n()*.12})`,s.lineWidth=1+n()*3;let u=a*256+n()*256,d=l*256;s.beginPath(),s.moveTo(u,d);for(let g=0;g<6;g++)u+=(n()-.4)*70,d+=48,s.lineTo(u,d);s.stroke()}s.restore()}},2)}),t.parquet=Wt(16777215,{map:Ie(512,512,(s,r,o)=>{s.fillStyle="#7d5532",s.fillRect(0,0,r,o);let a=64,l=128,c=["#9a6a3f","#8d5f37","#a57447","#845733","#96673d"];for(let h=0;h<8;h++)for(let u=-2;u<18;u++){let d=h%2?1:-1,g=u*32;s.beginPath(),s.moveTo(h*a,g+(d>0?64:0)),s.lineTo((h+1)*a,g+(d>0?0:64)),s.lineTo((h+1)*a,g+32+(d>0?0:64)),s.lineTo(h*a,g+32+(d>0?64:0)),s.closePath(),s.fillStyle=c[((u+16)%16*3+h*2)%5],s.fill(),s.strokeStyle="rgba(50,28,12,.45)",s.lineWidth=1.5,s.stroke()}},1.6)}),t.wood=Wt(16777215,{map:Ie(256,256,(s,r,o)=>{s.fillStyle="#6b4024",s.fillRect(0,0,r,o);for(let a=0;a<90;a++){s.strokeStyle=n()>.5?`rgba(30,12,4,${.08+n()*.16})`:`rgba(210,140,80,${.05+n()*.1})`,s.lineWidth=1+n()*2;let l=n()*o;s.beginPath(),s.moveTo(0,l),s.bezierCurveTo(80,l+6*(n()-.5),170,l+8*(n()-.5),r,l),s.stroke()}})});let e=(s,r)=>(o,a,l)=>{o.fillStyle=s,o.fillRect(0,0,a,l),o.fillStyle=r;let c=(h,u)=>{for(let d=0;d<6;d++)o.save(),o.translate(h,u),o.rotate(d*Math.PI/3),o.beginPath(),o.ellipse(0,-34,9,24,0,0,7),o.fill(),o.restore();o.beginPath(),o.arc(h,u,8,0,7),o.fill();for(let d=0;d<4;d++)o.save(),o.translate(h,u),o.rotate(d*Math.PI/2+Math.PI/4),o.beginPath(),o.arc(0,-74,5,0,7),o.fill(),o.restore()};c(128,128),c(0,0),c(256,0),c(0,256),c(256,256)};t.wallGallery=Wt(16777215,{map:Ie(256,256,e("#2f4d43","#36574c"),.9)}),t.wallLibrary=Wt(16777215,{map:Ie(256,256,e("#8b3a34","#94433b"),.9)}),t.wallBig=Wt(16777215,{map:Ie(256,256,e("#41597a","#4a6486"),.9)}),t.wallDining=Wt(16777215,{map:Ie(256,256,e("#c9a553","#d2b064"),.9)}),t.wallCab=Wt("#d9cfb9"),t.wallCinema=Wt("#4a2226"),t.carpetDark=Wt(16777215,{map:Ie(128,128,(s,r,o)=>{s.fillStyle="#3a2a2e",s.fillRect(0,0,r,o),No(s,r,o,1500,.14,n)},1.2)}),t.wallHall=Wt("#ece5d6"),t.wallOval=Wt(16777215,{map:Ie(128,16,(s,r,o)=>{s.fillStyle="#eadfc4",s.fillRect(0,0,r,o),s.fillStyle="#e2d5b6",s.fillRect(0,0,64,o)},.34,1)}),t.ceil=Wt("#f7f5ef"),t.sky=new Pe({color:"#fffdf6"}),t.bulb=new Pe({color:"#fff3cf"}),t.fire=new Pe({color:"#f08a35"}),t.red=Wt("#9c2f2c"),t.redEdge=Wt("#c9a04f"),t.leather=Wt("#5b3524"),t.sofa=Wt("#e9e1cf"),t.cushion=Wt("#54708f"),t.navy=Wt("#2c3f5a"),t.curtain=Wt("#c7a04e",{side:Ge}),t.curtainRed=Wt("#7c2a28",{side:Ge}),t.paper=Wt("#f4efe2"),t.green=Wt("#2f6b46"),t.pot=Wt("#b9b2a2"),t.glass=new Pe({color:"#dff0f8",transparent:!0,opacity:.16,depthWrite:!1,side:Ge}),t.carpetOval=Wt(16777215,{map:(()=>{let s=Ie(1024,1024,(r,o,a)=>{let l=o/2,c=(h,u)=>{r.fillStyle=u,r.beginPath(),r.arc(l,l,h,0,7),r.fill()};r.fillStyle="#31475f",r.fillRect(0,0,o,a),c(l,"#31475f"),c(480,"#c9a65a"),c(470,"#3b5470"),c(400,"#c9a65a"),c(394,"#d9d0b8");for(let h=0;h<48;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/24),r.fillStyle="#cfc4a7",r.beginPath(),r.moveTo(0,0),r.lineTo(-13,-394),r.lineTo(13,-394),r.fill(),r.restore();for(let h=0;h<32;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/16),r.fillStyle="#d9b869",r.beginPath(),r.arc(0,-435,11,0,7),r.fill(),r.restore();c(120,"#c9a65a"),c(112,"#3b5470");for(let h=0;h<16;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/8),r.fillStyle=h%2?"#d9b869":"#efe6cd",r.beginPath(),r.moveTo(-14,0),r.lineTo(0,-100),r.lineTo(14,0),r.fill(),r.restore()},1);return s.wrapS=s.wrapT=He,s})()}),t.rug=Wt(16777215,{map:Ie(512,768,(r,o,a)=>{let l=(c,h)=>{r.fillStyle=h,r.fillRect(c,c,o-2*c,a-2*c)};l(0,"#c4a76a"),l(12,"#6e2525"),l(56,"#c4a76a"),l(62,"#2d3b4d"),l(84,"#7f2f2c"),r.fillStyle="#c4a76a";for(let c=34;c<a;c+=35)r.fillRect(29,c-5,10,10),r.fillRect(o-39,c-5,10,10);for(let c=64;c<o-40;c+=35)r.fillRect(c,29,10,10),r.fillRect(c,a-39,10,10);r.save(),r.translate(o/2,a/2);for(let[c,h]of[[1,"#c4a76a"],[.92,"#2d3b4d"],[.6,"#c4a76a"],[.5,"#7f2f2c"]])r.fillStyle=h,r.beginPath(),r.moveTo(0,-250*c),r.lineTo(150*c,0),r.lineTo(0,250*c),r.lineTo(-150*c,0),r.fill();r.restore()},1)}),t.globe=Wt(16777215,{map:Ie(512,256,(s,r,o)=>{s.fillStyle="#86a9b0",s.fillRect(0,0,r,o),s.fillStyle="#cdb98a";for(let a=0;a<9;a++){let l=n()*r,c=50+n()*150;for(let h=0;h<26;h++)s.beginPath(),s.arc((l+r)%r,c,6+n()*15,0,7),s.fill(),l+=(n()-.5)*34,c+=(n()-.5)*22}s.strokeStyle="rgba(60,60,50,.25)";for(let a=0;a<12;a++)s.beginPath(),s.moveTo(a*r/12,0),s.lineTo(a*r/12,o),s.stroke()},1)});let i=Ie(8,64,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"rgba(20,14,8,0)"),a.addColorStop(.6,"rgba(20,14,8,.12)"),a.addColorStop(1,"rgba(20,14,8,.38)"),s.fillStyle=a,s.fillRect(0,0,r,o)});return i.wrapS=i.wrapT=He,t.ao=new Pe({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}),t.shade=new Pe({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let s=Ie(128,128,r=>{let o=r.createRadialGradient(64,64,8,64,64,64);o.addColorStop(0,"rgba(15,10,5,.5)"),o.addColorStop(.6,"rgba(15,10,5,.28)"),o.addColorStop(1,"rgba(15,10,5,0)"),r.fillStyle=o,r.fillRect(0,0,128,128)});return s.wrapS=s.wrapT=He,s})()}),t}var Es=class{constructor(t){this.M=t,this.bins=new Map}add(t,e,i=0,s=0,r=0,o=0,a=1,l=1,c=1){let h=e.index?e.toNonIndexed():e.clone();for(let u of Object.keys(h.attributes))["position","normal","uv"].includes(u)||h.deleteAttribute(u);h.applyMatrix4(new ee().compose(new D(i,s,r),new cn().setFromEuler(new Ke(0,o,0)),new D(a,l,c))),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(h)}box(t,e,i,s,r,o,a,l=0){this.add(t,new sn(r,o,a),e,i,s,l)}slab(t,e,i,s,r,o,a,l=0){this.box(t,e,i+o/2,s,r,o,a,l)}cyl(t,e,i,s,r,o,a,l=16){this.add(t,new je(o,r,a,l),e,i+a/2,s)}ball(t,e,i,s,r,o=14){this.add(t,new Ms(r,o,Math.max(6,o*.7|0)),e,i,s)}quad(t,e,i=[[0,0],[1,0],[1,1],[0,1]],s){let r=new de,o=[0,1,2,0,2,3],a=[],l=[],c=[];if(!s){let h=new D(...e[0]),u=new D(...e[1]).sub(h),d=new D(...e[3]).sub(h);s=u.cross(d).normalize().toArray()}for(let h of o)a.push(...e[h]),l.push(...i[h]),c.push(...Array.isArray(s[0])?s[h]:s);r.setAttribute("position",new Qt(a,3)),r.setAttribute("normal",new Qt(c,3)),r.setAttribute("uv",new Qt(l,2)),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(r)}floor(t,e,i,s,r,o,a=!0){let l=[[e,-r],[i,-r],[i,-s],[e,-s]],c=[[e,o,r],[i,o,r],[i,o,s],[e,o,s]];a?this.quad(t,c,l):this.quad(t,[c[3],c[2],c[1],c[0]],[l[3],l[2],l[1],l[0]])}build(t,e=new Set,i=new Map){for(let[s,r]of this.bins){let o=new le(yu(r),s);o.castShadow=!e.has(s),o.receiveShadow=!(s.isMeshBasicMaterial||s.isMeshMatcapMaterial),o.renderOrder=i.get(s)||0,o.matrixAutoUpdate=!1,t.add(o)}this.bins.clear()}};var or=new D;function un(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;or.copy(t),or[i]=0,or.normalize();let c=.5*o/(o+a),h=1-or.angleTo(n)/l;return Math.sign(or[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Oo=class extends sn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new D,y=.5/s;for(let _=0,m=0;_<h.length;_+=3,m+=2)switch(a.fromArray(h,_),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[_+0]=c.x*Math.sign(a.x)+l.x*r,h[_+1]=c.y*Math.sign(a.y)+l.y*r,h[_+2]=c.z*Math.sign(a.z)+l.z*r,u[_+0]=l.x,u[_+1]=l.y,u[_+2]=l.z,Math.floor(_/g)){case 0:x.set(1,0,0),d[m+0]=un(x,l,"z","y",r,i),d[m+1]=1-un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[m+0]=1-un(x,l,"z","y",r,i),d[m+1]=1-un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[m+0]=1-un(x,l,"x","z",r,t),d[m+1]=un(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[m+0]=1-un(x,l,"x","z",r,t),d[m+1]=1-un(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[m+0]=1-un(x,l,"x","y",r,t),d[m+1]=1-un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[m+0]=un(x,l,"x","y",r,t),d[m+1]=1-un(x,l,"y","x",r,e);break}}};var O=.9,Te=4.6,Ee=O+8.2,ui={hall:{name:"Парадный холл",x0:-4.75,x1:4.75,z0:0,z1:8,at:[0,6.6,0]},gallery:{name:"Галерея",x0:-15,x1:-5.25,z0:-8,z1:8,at:[-7,5.4,.95]},library:{name:"Библиотека",x0:5.25,x1:15,z0:-8,z1:8,at:[7.4,4.6,-.35]},oval:{name:"Овальный кабинет",cx:0,cz:-6.5,a:4.7,b:6,at:[0,-1.5,0]},big:{name:"Большой зал",x0:-30,x1:-16,z0:-8,z1:1,at:[-17.3,-4.8,1.45]},cab:{name:"Зал заседаний",x0:-30,x1:-16,z0:1.5,z1:8,at:[-17,6.6,1.25]},dining:{name:"Столовая",x0:16,x1:30,z0:-1.75,z1:8,at:[17.2,.3,-1.95]},cinema:{name:"Кинозал",x0:16,x1:30,z0:-8,z1:-2.25,at:[17,-5.1,-1.57]}},Hl={name:"Двор",at:[0,30,0]};function fn(n,t){let e=ui.oval;return((n-e.cx)/e.a)**2+((t-e.cz)/e.b)**2<1.04&&t<-.3?"oval":Math.abs(n)<30.3&&Math.abs(t)<8.3?n<-15.5?t<1.25?"big":"cab":n>15.5?t<-2?"cinema":"dining":n<-5?"gallery":n>5?"library":"hall":"yard"}function Fo(n,t){return fn(n,t)!=="yard"||Math.abs(n)<6&&t>=8&&t<=12.5?O:Math.abs(n)<4&&t>12.5&&t<15.3?O*(1-(t-12.5)/2.8):0}var Xn=[],Ui=class{constructor(t,e,i,s,r){this.id=t,this.room=e,this.A=i,this.H=r;let o=s[0]-i[0],a=s[1]-i[1];this.L=Math.hypot(o,a),this.d=[o/this.L,a/this.L],this.n=[-this.d[1],this.d[0]],this.open=[],this.block=[]}at(t){return{x:this.A[0]+this.d[0]*t,z:this.A[1]+this.d[1]*t,nx:this.n[0],nz:this.n[1]}}uOf(t,e){return(t-this.A[0])*this.d[0]+(e-this.A[1])*this.d[1]}hits(t,e){let i=e.x*this.n[0]+e.z*this.n[1];if(Math.abs(i)<1e-6)return[];let s=((this.A[0]-t.x)*this.n[0]+(this.A[1]-t.z)*this.n[1])/i;return s<.001?[]:[{t:s,u:this.uOf(t.x+e.x*s,t.z+e.z*s),front:i<0}]}sag(){return 0}},Di=class{constructor(t,e,i,s,r,o,a){Object.assign(this,{id:t,room:e,cx:i,cz:s,a:r,b:o,H:a,open:[],block:[]}),this.N=720,this.tab=[0];let l=this.pt(0);for(let c=1;c<=this.N;c++){let h=this.pt(c/this.N*2*Math.PI);this.tab.push(this.tab[c-1]+Math.hypot(h[0]-l[0],h[1]-l[1])),l=h}this.L=this.tab[this.N]}pt(t){return[this.cx-this.a*Math.sin(t),this.cz+this.b*Math.cos(t)]}at(t){t=Math.max(0,Math.min(this.L,t));let e=0,i=this.N;for(;i-e>1;){let h=e+i>>1;this.tab[h]<=t?e=h:i=h}let s=(t-this.tab[e])/(this.tab[i]-this.tab[e]),[r,o]=this.pt((e+s)/this.N*2*Math.PI),a=-(r-this.cx)/this.a**2,l=-(o-this.cz)/this.b**2,c=Math.hypot(a,l);return{x:r,z:o,nx:a/c,nz:l/c}}uOf(t,e){let i=Math.atan2(-(t-this.cx)/this.a,(e-this.cz)/this.b);i<0&&(i+=2*Math.PI);let s=i/(2*Math.PI)*this.N,r=Math.min(this.N-1,s|0);return this.tab[r]+(this.tab[r+1]-this.tab[r])*(s-r)}hits(t,e){let i=(t.x-this.cx)/this.a,s=(t.z-this.cz)/this.b,r=e.x/this.a,o=e.z/this.b,a=r*r+o*o,l=i*r+s*o,c=i*i+s*s-1,h=l*l-a*c;return h<0||a<1e-9?[]:[(-l-Math.sqrt(h))/a,(-l+Math.sqrt(h))/a].map((u,d)=>({t:u,u:this.uOf(t.x+e.x*u,t.z+e.z*u),front:d===1})).filter(u=>u.t>.001)}sag(t){return t*t/(8*5.2)+.012}},bn=n=>Xn.find(t=>t.id===n),bu=[],Mn=[],Wn=[],xe=(n,t,e,i)=>bu.push([n,t,e,i]);function ar(n,t=.32){for(let i=0;i<3;i++){for(let[s,r,o,a]of bu){if(n.x<Math.min(s,o)-t||n.x>Math.max(s,o)+t||n.z<Math.min(r,a)-t||n.z>Math.max(r,a)+t)continue;let l=o-s,c=a-r,h=((n.x-s)*l+(n.z-r)*c)/(l*l+c*c);h=Math.max(0,Math.min(1,h));let u=n.x-s-l*h,d=n.z-r-c*h,g=Math.hypot(u,d);g<t&&g>1e-6&&(n.x+=u/g*(t-g),n.z+=d/g*(t-g))}for(let[s,r,o]of Mn){let a=n.x-s,l=n.z-r,c=Math.hypot(a,l)||1e-4;c<o+t&&(n.x=s+a/c*(o+t),n.z=r+l/c*(o+t))}for(let[s,r,o,a]of Wn){let l=n.x-(s-t),c=r+t-n.x,h=n.z-(o-t),u=a+t-n.z;if(l>0&&c>0&&h>0&&u>0){let d=Math.min(l,c,h,u);d===l?n.x=s-t:d===c?n.x=r+t:d===h?n.z=o-t:n.z=a+t}}}let e=Math.hypot(n.x,n.z);e>46&&(n.x*=46/e,n.z*=46/e)}var zo=[],hi=(n,t,e,i,s)=>{let r=s||[n-Math.sin(e||0)*.85,t-Math.cos(e||0)*.85];zo.push({x:n,z:t,yaw:e,h:i,out:r})},Wl=[[0,4,8],[0,-5.4,7],[10.1,0,13],[-10.1,-3.4,10],[-10.1,3.4,10],[-19.6,-3.5,8],[-26.4,-3.5,8],[-23,4.75,9],[19.6,3.1,8],[26.4,3.1,8],[23,-5.1,4]],Xl=n=>({big:"w",cab:"w",gallery:"w",library:"e",dining:"e",cinema:"e"})[n]||"";function Su(n,t){let e=new Es(t),i=e,s=new Es(t),r=new Es(t),o=rr(21),a=O+5.2;function l(f,p,b,T,A,U=0,j=!1,H=0,k=p.L,B=b){let nt=new Set([H,k]),G=new Set([b,T]);if(p instanceof Di)for(let at=0;at<=96;at++){let rt=at/96*p.L;rt>H&&rt<k&&nt.add(rt)}for(let at of A){for(let rt of[at.u0,at.u1])rt>H&&rt<k&&nt.add(rt);for(let rt of[at.v0,at.v1])rt>b&&rt<T&&G.add(rt)}let St=[...nt].sort((at,rt)=>at-rt),_t=[...G].sort((at,rt)=>at-rt);for(let at=0;at+1<St.length;at++)for(let rt=0;rt+1<_t.length;rt++){let Et=(St[at]+St[at+1])/2,Ft=(_t[rt]+_t[rt+1])/2;if(St[at+1]-St[at]<1e-5||A.some(Jt=>Et>Jt.u0&&Et<Jt.u1&&Ft>Jt.v0&&Ft<Jt.v1))continue;let Ot=p.at(St[at]),te=p.at(St[at+1]),F=j?-1:1,wt=(Jt,ve)=>[Jt.x+Jt.nx*U,ve,Jt.z+Jt.nz*U],W=Jt=>[Jt.nx*F,0,Jt.nz*F],xt=[wt(Ot,_t[rt]),wt(te,_t[rt]),wt(te,_t[rt+1]),wt(Ot,_t[rt+1])],Tt=[[St[at],_t[rt]-B],[St[at+1],_t[rt]-B],[St[at+1],_t[rt+1]-B],[St[at],_t[rt+1]-B]],Ht=[W(Ot),W(te),W(te),W(Ot)];j&&(xt=[xt[1],xt[0],xt[3],xt[2]],Tt=[Tt[1],Tt[0],Tt[3],Tt[2]],Ht=[Ht[1],Ht[0],Ht[3],Ht[2]]),e.quad(f,xt,Tt,Ht)}}function c(f,p,b,T,A,U=[],j=O){let H=p instanceof Di?72:1,k=[[0,p.L]];for(let B of U)k=k.flatMap(([nt,G])=>B.u1<=nt||B.u0>=G?[[nt,G]]:[[nt,B.u0],[B.u1,G]].filter(St=>St[1]-St[0]>.02));for(let[B,nt]of k){let G=Math.max(1,Math.round(H*(nt-B)/p.L));for(let St=0;St<G;St++){let _t=p.at(B+(nt-B)*St/G),at=p.at(B+(nt-B)*(St+1)/G),rt=Math.hypot(at.x-_t.x,at.z-_t.z),Et=-(at.z-_t.z)/rt,Ft=(at.x-_t.x)/rt;e.box(f,(_t.x+at.x)/2+Et*(A/2-.01),j+b+T/2,(_t.z+at.z)/2+Ft*(A/2-.01),rt+(H>1?.02:0),T,A,Math.atan2(Et,Ft))}}}let h=[[0,1],[1,1],[1,0],[0,0]];function u(f,p,b=t.trim){l(p,f,O,O+Te,f.open.map(H=>({...H,v0:H.v0+O,v1:H.v1+O})));let T=f.open.filter(H=>H.v0<.1),A=f.open.filter(H=>H.v0<.95),U=H=>({u0:H.u0-.14,u1:H.u1+.14});c(t.trim,f,0,.2,.05,T.map(U)),c(t.trim,f,.92,.07,.05,A.map(U)),c(b,f,.2,.72,.02,A.map(U)),c(t.trim,f,Te-.24,.24,.14),c(t.trim,f,Te-.34,.11,.07);let j=f instanceof Di?48:1;for(let H=0;H<j;H++){let k=f.at(f.L*H/j),B=f.at(f.L*(H+1)/j),nt=.03,G=O+Te-.34,St=G-.9;e.quad(t.ao,[[k.x+k.nx*nt,St,k.z+k.nz*nt],[B.x+B.nx*nt,St,B.z+B.nz*nt],[B.x+B.nx*nt,G,B.z+B.nz*nt],[k.x+k.nx*nt,G,k.z+k.nz*nt]],[[0,1],[1,1],[1,.15],[0,.15]],[k.nx,0,k.nz]);let _t=.85,at=O+.012;e.quad(t.ao,[[k.x,at,k.z],[k.x+k.nx*_t,at,k.z+k.nz*_t],[B.x+B.nx*_t,at,B.z+B.nz*_t],[B.x,at,B.z]],[[0,0],[0,1],[1,1],[1,0]],[0,1,0])}}function d(f,p,b,T,A,U,j,H=t.trim){let k=Math.cos(b),B=Math.sin(b),nt=G=>[f+G*k,p-G*B];for(let G of[-1,1]){let[St,_t]=nt(G*(T/2+.07));e.box(H,St,O+(A+U)/2,_t,.14,U-A,j,b)}e.box(H,f,O+U+.09,p,T+.28,.18,j,b),e.box(H,f,O+U+.21,p,T+.44,.07,j+.1,b),A>.05&&e.box(H,f,O+A-.05,p,T+.36,.1,j+.12,b)}function g(f,p,b,T,A,U,j=2,H=4){let k=Math.cos(b),B=Math.sin(b);e.add(t.glass,new rn(T,U-A),f,O+(A+U)/2,p,b);for(let nt=0;nt<=j;nt++){let G=-T/2+T*nt/j;e.box(t.trim,f+G*k,O+(A+U)/2,p-G*B,nt%j?.035:.08,U-A,.05,b)}for(let nt=0;nt<=H;nt++)e.box(t.trim,f,O+A+(U-A)*nt/H,p,T,nt%H?.035:.08,.05,b)}function x(f,p,b,T,A,U,j=1){let H=Math.cos(b),k=Math.sin(b);for(let B of[-1,1]){let nt=new rn(.42,A+.15,14,5),G=nt.attributes.position;for(let _t=0;_t<G.count;_t++){let at=G.getX(_t),rt=G.getY(_t)/(A+.15)+.5,Et=1-.45*Math.exp(-(((rt-.38)/.16)**2));G.setZ(_t,Math.sin(at*44)*.035),G.setX(_t,B*.21+(at-B*.21)*Et)}nt.computeVertexNormals();let St=B*(T/2+.1);e.add(U,nt,f+St*H,O+(A+.15)/2+.02,p-St*k,b)}e.box(U,f,O+A+.14,p,T+.8,.34,.16,b),e.box(t.gold,f,O+A+.33,p,T+.86,.05,.2,b)}function y(f,p,b,T,A,U,j=!0){let H=Math.cos(T),k=Math.sin(T),B=(G,St)=>[f+G*H+St*k,b-G*k+St*H],nt=(G,St,_t,at,rt,Et,Ft)=>{let[Ot,te]=B(St,at);e.box(G,Ot,p+_t,te,rt,Et,Ft,T)};nt(t.fake,0,U/2,0,A,U,.06);for(let G of[-1,0,1])nt(t.trim,G*A/2,U/2,.03,G?.12:.04,U,.1);for(let G=0;G<=4;G++)nt(t.trim,0,U*G/4,.03,A,G%4?.04:.12,.1);nt(t.trim,0,-.1,.08,A+.4,.12,.26),j&&(nt(t.trim,0,U+.16,.06,A+.4,.16,.22),nt(t.trim,0,U+.27,.1,A+.6,.07,.34))}let _={v0:0,v1:3},m={v0:.8,v1:3.5};function w(f,p){let b=ui[f],T={n:new Ui(f+"-n",f,[b.x0,b.z0],[b.x1,b.z0],Te),s:new Ui(f+"-s",f,[b.x1,b.z1],[b.x0,b.z1],Te),w:new Ui(f+"-w",f,[b.x0,b.z1],[b.x0,b.z0],Te),e:new Ui(f+"-e",f,[b.x1,b.z0],[b.x1,b.z1],Te)};for(let[A,U,j,H]of p){let k=T[A],B="ns".includes(A)?k.uOf(U,k.A[1]):k.uOf(k.A[0],U);k.open.push({u0:B-j/2,u1:B+j/2,...H})}return Xn.push(...Object.values(T)),T}let v=w("hall",[["s",0,2,{v0:0,v1:3.1}],["s",-3.3,1.1,m],["s",3.3,1.1,m],["w",4,1.9,_],["e",4,1.9,_],["n",0,1.9,_]]),S=w("gallery",[["s",-12.3,1.4,m],["s",-7.9,1.4,m],["e",4,1.9,_],["w",-4.8,1.9,_]]),L=w("library",[["s",12.3,1.4,m],["s",7.9,1.4,m],["w",4,1.9,_],["e",.05,1.9,_]]),R=ui.oval,C=new Di("oval","oval",R.cx,R.cz,R.a,R.b,Te);Xn.push(C);let z=C.L/2,q={v0:.35,v1:3.6};C.open.push({u0:0,u1:.96,..._},{u0:C.L-.96,u1:C.L,..._});let M=[z-2.35,z,z+2.35];for(let f of M)C.open.push({u0:f-.62,u1:f+.62,...q});let P=w("big",[["e",-4.8,1.9,_],["s",-23,1.9,_]]),ot=w("cab",[["n",-23,1.9,_],...[-19,-23,-27].map(f=>["s",f,1.4,m])]),lt=w("dining",[["w",.05,1.9,_],["n",18.6,1.9,_],...[19,23,27].map(f=>["s",f,1.4,m])]),N=w("cinema",[["s",18.6,1.9,_]]);e=s;for(let f of Object.values(P))u(f,t.wallBig);for(let f of Object.values(ot))u(f,t.wallCab,t.wood);e=r;for(let f of Object.values(lt))u(f,t.wallDining);for(let f of Object.values(N))u(f,t.wallCinema,t.wood);e=i;for(let f of Object.values(v))u(f,t.wallHall);for(let f of Object.values(S))u(f,t.wallGallery);for(let f of Object.values(L))u(f,t.wallLibrary,t.wood);u(C,t.wallOval);for(let f of Xn){for(let A of f.open)f.block.push({u0:A.u0-(A.v0>.1&&f.room!=="hall"?.5:.3),u1:A.u1+(A.v0>.1&&f.room!=="hall"?.5:.3),v0:A.v0-.2,v1:A.v1+.45});let p=f instanceof Di?48:1,b=f.open.filter(A=>A.v0<.1),T=[0,f.L,...b.flatMap(A=>[A.u0,A.u1])];for(let A=1;A<p;A++)T.push(f.L*A/p);T=T.sort((A,U)=>A-U);for(let A=0;A+1<T.length;A++){let U=(T[A]+T[A+1])/2;if(T[A+1]-T[A]<.001||b.some(k=>U>k.u0&&U<k.u1))continue;let j=f.at(T[A]),H=f.at(T[A+1]);xe(j.x,j.z,H.x,H.z)}}d(0,8.25,0,2,0,3.1,.6),d(-5,4,Math.PI/2,1.9,0,3,.6),d(5,4,Math.PI/2,1.9,0,3,.6),d(0,-.31,0,1.9,0,3,.82),d(-15.5,-4.8,Math.PI/2,1.9,0,3,1.1),d(15.5,.05,Math.PI/2,1.9,0,3,1.1),d(-23,1.25,0,1.9,0,3,.6),d(18.6,-2,0,1.9,0,3,.6);for(let f of[-1,1])xe(f,8,f,8.5),xe(f*5.25,3.05,f*4.75,3.05),xe(f*5.25,4.95,f*4.75,4.95),xe(f*.95,0,f*.95,-.65),xe(-15,-4.8+f*.95,-16,-4.8+f*.95),xe(15,.05+f*.95,16,.05+f*.95),xe(-23+f*.95,1,-23+f*.95,1.5),xe(18.6+f*.95,-1.75,18.6+f*.95,-2.25);for(let[f,p,b,T]of[[-1,1,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-16,-15,-5.75,-3.85],[15,16,-.9,1],[-23.95,-22.05,1,1.5],[17.65,19.55,-2.25,-1.75]])e.floor(t.stone,f,p,b,T,O);for(let[f,p]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.4],[-7.9,1.4],[12.3,1.4],[7.9,1.4],...[-27,-23,-19,19,23,27].map(b=>[b,1.4])])d(f,8.25,0,p,m.v0,m.v1,.58),g(f,8.3,0,p,m.v0,m.v1),Math.abs(f)>5&&x(f,7.86,0,p,m.v1,f<-15?t.curtainRed:f<0||f>15?t.curtain:t.curtainRed);for(let f of M){let p=C.at(f),b=Math.atan2(p.nx,p.nz);d(p.x-p.nx*.22,p.z-p.nz*.22,b,1.24,q.v0,q.v1,.56),g(p.x-p.nx*.24,p.z-p.nz*.24,b,1.24,q.v0,q.v1),x(p.x+p.nx*.16,p.z+p.nz*.16,b,1.24,q.v1,t.curtain)}for(let f of[-1,1])e.slab(t.wood,f*1.02,O,7.45,.07,3.05,.95),e.ball(t.gold,f*.95,O+1.1,7.1,.05,8);let Y=ui;e.floor(t.marble,Y.hall.x0,Y.hall.x1,0,8,O),e.floor(t.parquet,Y.gallery.x0,Y.gallery.x1,-8,8,O),e.floor(t.parquet,Y.library.x0,Y.library.x1,-8,8,O),e=s;for(let f of["big","cab"])e.floor(t.parquet,Y[f].x0,Y[f].x1,Y[f].z0,Y[f].z1,O);e=r,e.floor(t.parquet,16,30,-1.75,8,O),e.floor(t.carpetDark,16,30,-8,-2.25,O);for(let f of["big","cab","dining","cinema"])e=f==="big"||f==="cab"?s:r,e.floor(t.ceil,Y[f].x0,Y[f].x1,Y[f].z0,Y[f].z1,O+Te,!1);e=i;for(let f of["hall","gallery","library"])e.floor(t.ceil,Y[f].x0,Y[f].x1,Y[f].z0,Y[f].z1,O+Te,!1);let Z=(f,p,b,T,A)=>{let U=new vs(1,64);if(A){let j=U.attributes.position,H=U.attributes.uv;for(let k=0;k<j.count;k++)H.setXY(k,j.getX(k)*R.a*b,j.getY(k)*R.b*b)}U.scale(R.a*b,R.b*b,1),U.rotateX(T?-Math.PI/2:Math.PI/2),e.add(f,U,R.cx,p,R.cz)};Z(t.parquet,O,1,!0,!0),Z(t.ceil,O+Te,1,!1),Z(t.carpetOval,O+.015,.74,!0);{let f=new Pi(1,.02,6,64);f.scale(R.a*.62,R.b*.62,2),f.rotateX(Math.PI/2),e.add(t.trim,f,R.cx,O+Te-.02,R.cz)}e.slab(t.redEdge,0,O,4,1.8,.012,7.7),e.slab(t.red,0,O,4,1.62,.02,7.7);let it=(f,p,b=1)=>{let T=O+Te-1.5;e.cyl(t.gold,f,T,p,.02,.02,1.5,6),e.cyl(t.gold,f,O+Te-.06,p,.16,.2,.06,16),e.ball(t.gold,f,T,p,.11*b,12);for(let[A,U,j]of[[.62*b,10,-.08],[.36*b,6,.28]]){let H=new Pi(A,.022,6,36);H.rotateX(Math.PI/2),e.add(t.gold,H,f,T+j,p);for(let k=0;k<U;k++){let B=k/U*2*Math.PI,nt=f+Math.cos(B)*A,G=p+Math.sin(B)*A;e.cyl(t.trim,nt,T+j,G,.02,.02,.12,6),e.ball(t.bulb,nt,T+j+.16,G,.042,8),k%2===0&&e.box(t.gold,f+Math.cos(B)*A/2,T+j,p+Math.sin(B)*A/2,A,.016,.016,-B)}}};it(0,4),it(0,-5.2),it(10.1,1),e.floor(t.sky,-11.7,-8.55,-5.6,5.6,O+Te-.05,!1);for(let f=0;f<=7;f++)e.box(t.trim,-10.125,O+Te-.07,-5.6+11.2*f/7,3.3,.1,f%7?.06:.16);for(let f of[-11.7,-10.125,-8.55])e.box(t.trim,f,O+Te-.07,0,f===-10.125?.06:.16,.1,11.3);let tt=(f,p,b,T,A,U,j,H=0,k=.05)=>e.add(f,new Oo(A,U,j,2,k),p,b+U/2,T,H),Q=(f,p,b,T,A=0)=>{let U=new rn(b,T);U.rotateX(-Math.PI/2),e.add(t.shade,U,f,O+.028,p,A)},ct=(f,p,b,T)=>Wn.push([f-b/2,f+b/2,p-T/2,p+T/2]),ut=(f,p,b,T,A,U,j=.06)=>{for(let H of[-1,1])for(let k of[-1,1])e.slab(f,p+H*(T/2-j/2),O,b+k*(A/2-j/2),j,U,j)};for(let f of[-3.6,1]){Q(-10.1,f,1.3,2.7),tt(t.leather,-10.1,O+.36,f,.72,.14,2),ut(t.wood,-10.1,f,.64,1.9,.37),ct(-10.1,f,.7,2);for(let p of[-.5,.5])hi(-10.1,f+p,null,.5,[-11.1,f+p])}for(let f of[-1,1]){let p=f*4.42,b=1.5;Q(p,b,1,1.9),e.slab(t.stone,p,O+.82,b,.5,.05,1.35),e.slab(t.gold,p,O+.74,b,.42,.08,1.25),ut(t.gold,p,b,.42,1.25,.76,.05),ct(p,b,.5,1.35),e.cyl(t.trim,p,O+.87,b,.08,.15,.3,14);for(let T=0;T<26;T++){let A=o()*6.28,U=o()*.24;e.ball(T%3?t.leaf2:t.flower,p+Math.cos(A)*U,O+1.24+o()*.26,b+Math.sin(A)*U,.05+o()*.035,6)}}let Mt=(f,p)=>{Q(f,p,1,1),e.cyl(t.pot,f,O,p,.2,.28,.46,14);for(let b=0;b<16;b++){let T=b*2.4,A=.1+o()*.34;e.ball(b%2?t.leaf:t.leaf2,f+Math.cos(T)*A,O+.75+o()*.95,p+Math.sin(T)*A,.17+o()*.09,7)}Mn.push([f,p,.32])};Mt(-14.4,7.3),Mt(-5.85,-7.4),Mt(-14.4,-7.4),Mt(4.2,7.3),Mt(-4.2,7.3);{Q(0,-9.6,2.9,1.9),e.slab(t.wood,0,O+.74,-9.6,2.15,.07,1.12);for(let p of[-1,1]){e.slab(t.wood,p*.76,O,-9.6,.56,.74,1);for(let b of[0,1,2])e.slab(t.wood,p*.76,O+.08+b*.21,-9.6-.5,.46,.18,.04),e.ball(t.gold,p*.76,O+.17+b*.21,-9.6-.53,.02,6)}e.slab(t.wood,0,O+.08,-9.6+.42,1,.66,.06);for(let p of[-.72,0,.72])e.slab(t.gold,p,O+.14,-9.6+(p?.505:.455),p?.4:.7,.46,.012),e.slab(t.wood,p,O+.16,-9.6+(p?.51:.46),p?.36:.66,.42,.014);ct(0,-9.6,2.15,1.12),e.slab(t.leather,0,O+.81,-9.6-.05,.8,.008,.5),e.slab(t.paper,.06,O+.82,-9.6-.06,.24,.006,.32,.1),e.slab(t.navy,-.72,O+.81,-9.6,.2,.05,.28,.2),e.slab(t.red,-.72,O+.86,-9.6,.18,.04,.26,.05),e.cyl(t.gold,.8,O+.81,-9.6+.1,.09,.02,.3,12),e.cyl(t.green,.8,O+1.1,-9.6+.1,.19,.1,.16,16),Q(0,-9.6-1.15,1.2,1.2),tt(t.leather,0,O+.42,-9.6-1.1,.66,.14,.62),tt(t.leather,0,O+.5,-9.6-1.42,.64,.85,.14);for(let p of[-1,1])tt(t.leather,p*.34,O+.5,-9.6-1.1,.09,.24,.5,0,.03);e.cyl(t.dark,0,O+.06,-9.6-1.1,.05,.05,.38,8),e.cyl(t.dark,0,O,-9.6-1.1,.32,.28,.06,10),Mn.push([0,-9.6-1.1,.38]),hi(0,-9.6-1.05,Math.PI,.56,[.95,-9.6-1.25]);for(let p of[-1,1]){let b=p*1.75,T=-5.6;Q(b,T,1.5,2.9),tt(t.sofa,b,O+.1,T,.92,.34,2.15),tt(t.sofa,b+p*.36,O+.3,T,.24,.56,2.15);for(let A of[-1,1])tt(t.sofa,b,O+.2,T+A*1,.9,.44,.2),tt(t.sofa,b-p*.06,O+.4,T+A*.46,.64,.14,.88),tt(t.cushion,b+p*.14,O+.52,T+A*.7,.14,.36,.36);ct(b,T,.95,2.2);for(let A of[-.46,.46])hi(b-p*.08,T+A,p*Math.PI/2,.54,[b-p*.82,T+A])}Q(0,-5.6,1.4,1.9),e.slab(t.wood,0,O+.4,-5.6,.85,.05,1.35),ut(t.wood,0,-5.6,.78,1.26,.4),e.cyl(t.trim,0,O+.45,-5.6,.14,.2,.08,16);for(let p=0;p<9;p++)e.ball(t.flower2,(o()-.5)*.26,O+.56+o()*.05,-5.6+(o()-.5)*.26,.055,7);ct(0,-5.6,.85,1.35)}let zt=(f,p,b,T,A=!0)=>{let U=Math.cos(b),j=Math.sin(b),H=(B,nt,G,St,_t,at,rt)=>e.slab(B,f+nt*U+St*j,O+G,p-nt*j+St*U,_t,at,rt,b);H(T,0,.42,0,.48,.07,.46),H(t.wood,0,.38,0,.5,.05,.48),H(T,0,.56,.215,.4,.46,.05);for(let B of[-1,1])H(t.wood,B*.22,0,.22,.045,1.08,.045),H(t.wood,B*.22,0,-.2,.045,.4,.045);H(t.wood,0,1.04,.22,.5,.07,.05),Mn.push([f,p,.24]);let k=A?1:-1;hi(f,p,b,.49,[f+j*.8*k,p+U*.8*k])};e=s;{it(-19.6,-3.5,1.15),it(-26.4,-3.5,1.15);let f=new rn(6.4,9.6);f.rotateX(-Math.PI/2),f.rotateY(Math.PI/2),e.add(t.rug,f,-23,O+.014,-3.5);for(let U of[-20.4,-25.6]){Q(U,-3.5,1.3,2.7),tt(t.cushion,U,O+.36,-3.5,.72,.14,2),ut(t.gold,U,-3.5,.64,1.9,.37),ct(U,-3.5,.7,2);for(let j of[-.5,.5])hi(U,-3.5+j,null,.5,[U+(U<-23?.95:-.95),-3.5+j])}let p=-28,b=-6.1,T=new ys;T.moveTo(-.75,.75),T.lineTo(.75,.75),T.lineTo(.75,-.1),T.bezierCurveTo(.75,-.7,.15,-.55,.05,-1.1),T.bezierCurveTo(-.05,-1.45,-.75,-1.4,-.75,-.9),T.closePath();let A=new er(T,{depth:.28,bevelEnabled:!1,curveSegments:10});A.rotateX(Math.PI/2),e.add(t.dark,A,p,O+1,b,0),Q(p,b,2.4,3);for(let[U,j]of[[-.62,.6],[.62,.6],[-.4,-1]])e.cyl(t.dark,p+U,O,b+j,.04,.06,.74,8);e.slab(t.dark,p,O+.78,b+.86,1.5,.1,.26),e.slab(t.paper,p,O+.88,b+.87,1.3,.015,.2);for(let U=0;U<24;U++)[2,6,9,13,16,20].includes(U)||e.slab(t.dark,p-.62+U*.054,O+.892,b+.82,.022,.014,.11);e.slab(t.paper,p,O+1.02,b+.45,.5,.3,.02),e.slab(t.leather,p,O+.44,b+1.5,.8,.08,.36),ut(t.dark,p,b+1.5,.74,.3,.44,.05),ct(p,b-.15,1.55,2.2),Mn.push([p,b+1.5,.26]),hi(p,b+1.5,0,.5,[p,b+2.35]),Mt(-29.4,.4),Mt(-16.6,.4),Mt(-16.6,-7.4)}{it(-23,4.75,1.1);let f=-23,p=4.75;Q(f,p,8.4,3.2);let b=new je(1,1,.08,40);b.scale(3.6,1,.95),e.add(t.wood,b,f,O+.76,p);let T=new je(1,1,.03,40);T.scale(3.45,1,.82),e.add(t.leather,T,f,O+.805,p);for(let A of[-1.9,0,1.9])e.slab(t.wood,f+A,O,p,.5,.72,.7);for(let[A,U]of[[-3,.5],[-2,.72],[-1,.85],[0,.88],[1,.85],[2,.72],[3,.5]])Wn.push([f+A-.5,f+A+.5,p-U,p+U]);for(let A of[-2.4,-1.2,0,1.2,2.4])for(let U of[-1,1])zt(f+A,p+U*(1.28-Math.abs(A)*.09),U>0?0:Math.PI,t.leather),e.slab(t.paper,f+A,O+.82,p+U*.5,.22,.006,.3);zt(f-4.05,p,-Math.PI/2,t.red),zt(f+4.05,p,Math.PI/2,t.red);for(let A of[-1.7,1.7])e.cyl(t.gold,f+A,O+.82,p,.09,.02,.3,12),e.cyl(t.green,f+A,O+1.1,p,.19,.1,.16,14);Mt(-29.4,7.3),Mt(-16.6,2.1)}e=r;{it(19.6,3.1),it(26.4,3.1);let f=23,p=3.4,b=new rn(4.6,10.6);b.rotateX(-Math.PI/2),b.rotateY(Math.PI/2),e.add(t.rug,b,f,O+.014,p),Q(f,p,9,2.6),e.slab(t.trim,f,O+.3,p,7.4,.44,1.36),e.slab(t.trim,f,O+.74,p,7.5,.04,1.46),ut(t.wood,f,p,7.1,1.1,.4,.1),ct(f,p,7.5,1.46);for(let T of[-3,-1.8,-.6,.6,1.8,3])for(let A of[-1,1])zt(f+T,p+A*1.12,A>0?0:Math.PI,t.curtainRed),e.cyl(t.paper,f+T,O+.78,p+A*.5,.12,.14,.015,16),e.cyl(t.gold,f+T+.2,O+.78,p+A*.3,.035,.045,.13,8);zt(f-4.15,p,-Math.PI/2,t.curtainRed),zt(f+4.15,p,Math.PI/2,t.curtainRed);for(let T of[-2.4,0,2.4]){e.cyl(t.gold,f+T,O+.78,p,.08,.025,.34,10);for(let A of[-.14,0,.14])e.cyl(t.trim,f+T+A,O+1.12,p,.014,.014,.16,6),e.ball(t.bulb,f+T+A,O+1.3,p,.024,6);if(e.box(t.gold,f+T,O+1.12,p,.32,.02,.03),T)for(let A=0;A<8;A++)e.ball(A%2?t.flower2:t.leaf2,f+T-1.2*Math.sign(T)+(o()-.5)*.3,O+.88+o()*.1,p+(o()-.5)*.3,.07,6)}Mt(29.4,7.3),Mt(16.6,7.3),Mt(29.4,-1.1)}{let f=N.e,p=f.L/2,b=f.at(p-2.35),T=f.at(p+2.35),A=B=>[B.x+B.nx*.006,B.z+B.nz*.006],[U,j]=A(b),[H,k]=A(T);e.quad(t.paper,[[U,O+1.05,j],[H,O+1.05,k],[H,O+4,k],[U,O+4,j]]);for(let B of[20.6,22.9,25.2])for(let nt of[-1.65,-.55,.55,1.65]){let G=-5.12+nt;e.slab(t.red,B,O+.16,G,.66,.3,.74),e.slab(t.red,B-.32,O+.3,G,.16,.8,.74);for(let St of[-1,1])e.slab(t.dark,B-.02,O+.1,G+St*.46,.7,.56,.12);hi(B+.02,G,-Math.PI/2,.48,[B+.85,G])}for(let B of[20.6,22.9,25.2])ct(B-.05,-5.12,.85,4.5),Q(B,-5.12,1.6,5.4);for(let B of[19,27.4])for(let nt of[-7.9,-2.35]){let G=nt<-5?1:-1;B<20&&G<0||(e.box(t.gold,B,O+2.5,nt+G*.06,.16,.34,.1),e.ball(t.bulb,B,O+2.76,nt+G*.12,.07,10))}}e=i;let K=[],ht=["#6d2a26","#274336","#2b3b58","#7a5a2c","#3c2a22","#8b7a5a","#4b2f49","#a08a5c","#5a2020","#1f3a40"];function Rt(f,p,b,T){let A=Math.cos(T),U=Math.sin(T),j=(St,_t)=>[f+St*A+_t*U,p-St*U+_t*A],H=.4,k=3.25,B=(St,_t,at,rt,Et,Ft,Ot)=>{let[te,F]=j(_t,rt);e.slab(St,te,O+at,F,Et,Ft,Ot,T)};B(t.wood,0,0,.03,b,k,.05);for(let St of[-1,1])B(t.wood,St*(b/2-.03),0,H/2,.07,k,H);B(t.wood,0,k,H/2,b+.1,.12,H+.1),B(t.wood,0,0,H/2,b,.5,H+.04);for(let St=0;St<7;St++){let _t=.52+St*.39;B(t.wood,0,_t-.02,H/2,b-.1,.03,H-.02);let at=-b/2+.09;for(;at<b/2-.11;){let rt=.028+o()*.034,Et=.22+o()*.1;if(o()<.05){at+=.09;continue}let[Ft,Ot]=j(at+rt/2,H-.13);K.push([Ft,O+_t+.012+Et/2,Ot,rt*.94,Et,.2,T,ht[o()*ht.length|0]]),at+=rt}}let[nt,G]=[j(-b/2,0),j(b/2,H+.03)];Wn.push([Math.min(nt[0],G[0]),Math.max(nt[0],G[0]),Math.min(nt[1],G[1]),Math.max(nt[1],G[1])])}for(let f of[-6.35,-3.15,3.25,6.1])Rt(15,f,f>6?2.45:3.15,-Math.PI/2);L.e.block.push({u0:0,u1:L.e.L,v0:0,v1:3.5});for(let f of[6.95,13.05]){Rt(f,-8,2.9,0);let p=L.n.uOf(f,-8);L.n.block.push({u0:p-1.6,u1:p+1.6,v0:0,v1:3.5})}{for(let T of[-1,1])e.slab(t.trim,10+T*.82,O,-8+.2,.34,1.2,.4);e.slab(t.trim,10,O+1.02,-8+.2,1.98,.24,.4),e.slab(t.stone,10,O+1.26,-8+.24,2.2,.07,.52),e.slab(t.dark,10,O,-8+.03,1.32,1.04,.05),e.slab(t.stone,10,O,-8+.5,2.1,.04,1);for(let[T,A]of[[-.12,.3],[.14,-.25],[0,.05]]){let U=new je(.055,.055,.7,8);U.rotateZ(Math.PI/2),e.add(t.trunk,U,10+T,O+.1+Math.abs(A)*.3,-8+.2,A)}for(let T=0;T<7;T++)e.add(t.fire,new bo(.05+o()*.05,.2+o()*.22,6),10+(o()-.5)*.5,O+.3,-8+.18);e.cyl(t.gold,10-.85,O+1.33,-8+.25,.06,.02,.26,10),e.cyl(t.trim,10-.85,O+1.59,-8+.25,.018,.018,.16,6),e.cyl(t.gold,10+.85,O+1.33,-8+.25,.06,.02,.26,10),e.cyl(t.trim,10+.85,O+1.59,-8+.25,.018,.018,.16,6),Wn.push([10-1.1,10+1.1,-8,-8+.55]);let b=L.n.uOf(10,-8);L.n.block.push({u0:b-1.15,u1:b+1.15,v0:0,v1:1.5})}{let f=new rn(4.2,6.2);f.rotateX(-Math.PI/2),e.add(t.rug,f,10.1,O+.014,-2.2);for(let p of[-1,1]){let b=10.1+p*1.35,T=-4.6,A=-p*.5;Q(b,T,1.5,1.5);let U=Math.cos(A),j=Math.sin(A),H=(B,nt)=>[b+B*U+nt*j,T-B*j+nt*U],k=(B,nt,G,St,_t,at)=>{let[rt,Et]=H(B,nt);tt(t.leather,rt,O+G,Et,St,_t,at,A,.06)};k(0,0,.14,.8,.3,.8),k(0,.36,.3,.8,.75,.18),k(-.36,0,.3,.16,.36,.78),k(.36,0,.3,.16,.36,.78),Mn.push([b,T,.5]),hi(b,T,A,.46)}Q(10.1,-.6,2.8,1.8),e.slab(t.wood,10.1,O+.73,-.6,2.1,.06,1.05),ut(t.wood,10.1,-.6,1.95,.92,.73,.09),ct(10.1,-.6,2.1,1.05),e.slab(t.navy,9.6,O+.79,-.6,.26,.06,.34,.3),e.slab(t.red,9.62,O+.85,-.6,.24,.05,.32,.1),e.slab(t.paper,10.2,O+.79,-.55,.42,.02,.3,-.1),e.cyl(t.gold,10.9,O+.79,-.6,.09,.02,.3,12),e.cyl(t.green,10.9,O+1.08,-.6,.19,.1,.16,16),e.cyl(t.wood,7.4,O,-4.9,.26,.05,.5,12);{let p=new Pi(.42,.025,6,32);p.rotateX(Math.PI/2),e.add(t.wood,p,7.4,O+.86,-4.9)}for(let p of[0,1,2])e.cyl(t.wood,7.4+Math.cos(p*2.09)*.4,O,-4.9+Math.sin(p*2.09)*.4,.02,.02,.86,6);e.ball(t.globe,7.4,O+.88,-4.9,.36,26),Q(7.4,-4.9,1.3,1.3),Mn.push([7.4,-4.9,.44])}{let f=new mo(new sn(1,1,1),new bs,K.length),p=new ee,b=new cn,T=new Ke,A=new jt;K.forEach((U,j)=>{T.set(0,U[6],0),p.compose(new D(U[0],U[1],U[2]),b.setFromEuler(T),new D(U[3],U[4],U[5])),f.setMatrixAt(j,p),f.setColorAt(j,A.set(U[7]))}),f.computeBoundingSphere(),n.add(f)}let yt=15.5,vt=8.5,ft=-8.5,kt=4.86,It=(f,p,b=[],T=Ee)=>{let A=new Ui("x","x",f,p,1),U=b.map(([j,H,k,B])=>{let nt=Math.abs(A.d[0])>.5?A.uOf(j,f[1]):A.uOf(f[0],j);return{u0:nt-H/2,u1:nt+H/2,v0:k+O,v1:B+O}});l(t.plinth,A,0,O,U),l(t.facade,A,O,T,U),c(t.trim,A,O-.06,.14,.1,U.filter(j=>j.v0<=O+.01),0),T===Ee&&c(t.trim,A,O+4.55,.16,.1,[],0),c(t.trim,A,T-.75,.2,.16,[],0),c(t.trim,A,T-.3,.16,.42,[],0),c(t.trim,A,T-.14,.16,.62,[],0);for(let j=.3;j<A.L;j+=.52){let H=A.at(j);e.box(t.trim,H.x+H.nx*.2,T-.39,H.z+H.nz*.2,.2,.16,.26,Math.atan2(H.nx,H.nz))}return A},I=[[0,2,0,3.1],...[-12.3,-7.9,7.9,12.3].map(f=>[f,1.4,m.v0,m.v1]),[-3.3,1.1,m.v0,m.v1],[3.3,1.1,m.v0,m.v1]];It([-yt,vt],[yt,vt],I),It([yt,vt],[yt,ft],[[.05,1.9,0,3]]),It([-yt,ft],[-yt,vt],[[-4.8,1.9,0,3]]);for(let f of[-1,1]){let p=f*30.5,b=[19,23,27].map(T=>[f*T,1.4,m.v0,m.v1]);f>0?It([yt,vt],[p,vt],b,a):It([p,vt],[-yt,vt],b,a),f>0?It([p,vt],[p,ft],[],a):It([p,ft],[p,vt],[],a),f>0?It([p,ft],[yt,ft],[],a):It([-yt,ft],[p,ft],[],a),e.floor(t.roof,Math.min(f*yt,p),Math.max(f*yt,p),ft,vt,a+.02);for(let T of[vt-.15,ft+.15])e.box(t.trim,f*23,a+.3,T,15,.5,.24),e.box(t.trim,f*23,a+.58,T,15.1,.1,.36);e.box(t.trim,p-f*.15,a+.3,0,.24,.5,16.8),e.box(t.trim,p-f*.15,a+.58,0,.36,.1,17);for(let T of[19,23,27])y(f*T,O+m.v0,ft-.02,Math.PI,1.4,2.7);for(let T of[-5.5,0,5.5])y(p+f*.02,O+m.v0,T,f*Math.PI/2,1.4,2.7);xe(f*yt,vt,p,vt),xe(p,vt,p,ft),xe(p,ft,f*yt,ft),e.slab(t.hedge,f*23,0,9.4,12.4,.7,.9),Wn.push(f>0?[16.8,29.2,8.5,9.9]:[-29.2,-16.8,8.5,9.9])}It([yt,ft],[kt,ft]),It([-kt,ft],[-yt,ft]);let dt=0,st=0;for(let f=0;f<C.L;f+=.02){let p=C.at(f);p.z-p.nz*.45<ft&&(dt||(dt=f),st=f)}{let f=C.open.filter(T=>T.v0>.1).map(T=>({...T,v0:T.v0+O,v1:T.v1+O}));l(t.plinth,C,0,O,f,-.45,!0,dt,st),l(t.facade,C,O,Ee,f,-.45,!0,dt,st);let p=28;for(let T=0;T<p;T++){let A=C.at(dt+(st-dt)*T/p),U=C.at(dt+(st-dt)*(T+1)/p),j=rt=>[rt.x-rt.nx*.45,rt.z-rt.nz*.45],H=j(A),k=j(U),B=Math.hypot(k[0]-H[0],k[1]-H[1])+.1,nt=-(A.nx+U.nx)/2,G=-(A.nz+U.nz)/2,St=Math.atan2(nt,G),_t=(H[0]+k[0])/2,at=(H[1]+k[1])/2;for(let[rt,Et,Ft]of[[O-.06,.14,.1],[O+4.55,.16,.1],[Ee-.75,.2,.16],[Ee-.3,.16,.42],[Ee-.14,.16,.62]])e.box(t.trim,_t+nt*Ft/2,rt+Et/2,at+G*Ft/2,B+Ft*.12,Et,Ft,St);e.box(t.trim,_t-nt*.1,Ee+.94,at-G*.1,B,.14,.3,St),e.box(t.trim,_t-nt*.1,Ee+.1,at-G*.1,B,.2,.3,St);for(let rt of[-.25,.25])e.cyl(t.trim,_t-nt*.1+G*rt*B,Ee+.2,at-G*.1-nt*rt*B,.06,.06,.68,6);T&&xe(H[0],H[1],k[0],k[1])}for(let T of M){let A=C.at(T);y(A.x-A.nx*.47,O+5.35,A.z-A.nz*.47,Math.atan2(-A.nx,-A.nz),1.15,1.9)}let b=new vs(1,48);b.scale(R.a+.4,R.b+.4,1),b.rotateX(-Math.PI/2),e.add(t.roof,b,R.cx,Ee+.02,R.cz)}for(let f of[-12.3,-7.9,7.9,12.3])y(f,O+5.35,vt+.02,0,1.3,1.9),y(f,O+5.35,ft-.02,Math.PI,1.3,1.9),y(f,O+m.v0,ft-.02,Math.PI,1.4,2.7);for(let f of[-3.3,0,3.3])y(f,O+5.2,vt+.02,0,1.15,1.9,!1);for(let f of[-6,-2,2,6])for(let p of[-1,1])y(p*(yt+.02),O+5.35,f,p*Math.PI/2,1.3,1.9);e.floor(t.roof,-yt,yt,ft,vt,Ee+.02);{let f=new je(.62,1,1.5,4,1);f.rotateY(Math.PI/4),f.scale(1.414,1,1.414),e.add(t.roof,f,0,Ee+.75,0,0,12.6,1,6.2)}let pt=(f,p,b,T)=>{let A=Math.hypot(b-f,T-p),U=Math.atan2(-(T-p),b-f),j=(f+b)/2,H=(p+T)/2;e.box(t.trim,j,Ee+.1,H,A,.2,.34,U),e.box(t.trim,j,Ee+.94,H,A+.1,.14,.34,U);let k=Math.round(A/.36);for(let B=0;B<=k;B++){let nt=B/k,G=f+(b-f)*nt,St=p+(T-p)*nt;B%8===0?e.slab(t.trim,G,Ee+.2,St,.4,.7,.4):e.cyl(t.trim,G,Ee+.2,St,.075,.055,.68,6)}},et=.15;pt(-yt+et,vt-et,-5.9,vt-et),pt(5.9,vt-et,yt-et,vt-et),pt(-yt+et,ft+et,-kt,ft+et),pt(kt,ft+et,yt-et,ft+et),pt(-yt+et,ft+et,-yt+et,vt-et),pt(yt-et,ft+et,yt-et,vt-et);for(let f of[-10.5,10.5])for(let p of[-3,3])e.slab(t.facade,f,Ee+.6,p,1.5,2.3,.8),e.slab(t.trim,f,Ee+2.9,p,1.7,.15,1);e.box(t.plinth,0,O/2-.02,10.5,12,O-.04,4),e.floor(t.stone,-6,6,8.5,12.5,O);for(let f=0;f<6;f++)e.slab(t.stone,0,0,12.5+(f+1)*.467/2,8,O-(f+1)*.15+.15-0,(f+1)*.467);for(let f of[-1,1])e.slab(t.plinth,f*4.35,0,13.6,.7,O+.02,2.6),e.slab(t.trim,f*4.35,O,13.6,.85,.1,2.75),e.cyl(t.pot,f*4.35,O+.1,14.4,.2,.36,.5,14),e.ball(t.hedge,f*4.35,O+.85,14.4,.42,12);let Ct=[[0,0],[.6,0],[.6,.12],[.56,.16],[.56,.26],[.5,.32],[.46,.36],[.455,.4],[.45,1.8],[.425,4],[.38,6.45],[.42,6.5],[.42,6.56],[.39,6.6],[.4,6.7],[.55,6.95],[0,6.95]].map(f=>new mt(...f)),At=(f,p)=>{e.add(t.trim,new Mo(Ct,22),f,O+.12,p),e.slab(t.trim,f,O,p,1.3,.13,1.3),e.slab(t.trim,f,O+7.05,p,1.12,.15,1.12);for(let b of[-1,1]){let T=new Pi(.11,.055,6,14);e.add(t.trim,T,f+b*.46,O+6.93,p+.42)}Mn.push([f,p,.55])};for(let f of[-4.95,-1.65,1.65,4.95])At(f,11.7);for(let f of[-4.95,4.95])e.slab(t.trim,f,O,8.62,.9,7.2,.26),e.slab(t.trim,f,O+6.9,8.65,1.1,.3,.36);e.box(t.trim,0,O+7.6,10.45,11.3,.8,3.9),e.box(t.trim,0,O+8.06,10.5,11.9,.16,4.3),e.box(t.trim,0,O+8.2,10.5,12.3,.14,4.6);for(let f=-5.7;f<=5.71;f+=.52)e.box(t.trim,f,O+7.93,12.5,.2,.13,.3);{let f=O+8.27;((A,U,j,H,k)=>{let B=new ys;B.moveTo(-A,0),B.lineTo(A,0),B.lineTo(0,U),B.closePath();let nt=new er(B,{depth:j,bevelEnabled:!1});e.add(k,nt,0,f,H)})(5.6,1.95,3.8,8.5,t.facade);let b=Math.atan2(2.15,6.15),T=Math.hypot(2.15,6.15)+.12;for(let A of[-1,1]){let U=new sn(T,.2,4.6);U.rotateZ(-A*b),e.add(t.trim,U,A*3.07,f+1.13,10.5);let j=new sn(T*.97,.12,.3);j.rotateZ(-A*b),e.add(t.trim,j,A*2.95,f+.96,12.38)}{let A=new je(.55,.55,.12,28);A.rotateX(Math.PI/2),e.add(t.trim,A,0,f+.82,12.32);let U=new je(.42,.42,.06,28);U.rotateX(Math.PI/2),e.add(t.fake,U,0,f+.82,12.37)}}{let f=new je(.13,.22,.5,6);e.cyl(t.dark,0,O+5.1,10.4,.012,.012,2.1,5),e.add(t.bulb,f,0,O+4.8,10.4),e.box(t.dark,0,O+5.08,10.4,.36,.06,.36),e.box(t.dark,0,O+4.53,10.4,.24,.05,.24)}xe(-yt,vt,-1,vt),xe(1,vt,yt,vt),xe(-yt,ft,-kt,ft),xe(kt,ft,yt,ft);for(let f of[-1,1])xe(f*6,8.5,f*6,12.5),xe(f*6,12.5,f*4,12.5),xe(f*4,12.5,f*4,15),Wn.push(f>0?[4,4.7,12.4,14.9]:[-4.7,-4,12.4,14.9]);{let f=new vs(95,48);f.rotateX(-Math.PI/2);let p=f.attributes.position,b=f.attributes.uv;for(let T=0;T<p.count;T++)b.setXY(T,p.getX(T),p.getZ(T));e.add(t.grass,f,0,0,0)}e.floor(t.gravel,-2.6,2.6,15,47,.02),e.floor(t.gravel,-22,22,15.6,19,.025);for(let f of[-1,1]){e.slab(t.hedge,f*3.1,0,26,.6,.55,12),Wn.push(f>0?[2.8,3.4,20,32]:[-3.4,-2.8,20,32]),e.slab(t.hedge,f*10.2,0,9.4,7.6,.7,.9),Wn.push(f>0?[6.4,14,8.5,9.9]:[-14,-6.4,8.5,9.9]);for(let T=0;T<22;T++)e.ball(T%2?t.flower:t.flower2,f*(6.7+T*.33),.2+o()*.1,10.15+o()*.22,.13,6);let p=f*11.5,b=26;e.cyl(t.stone,p,0,b,2.7,2.7,.5,32),e.cyl(t.water,p,.38,b,2.45,2.45,.15,32),e.cyl(t.stone,p,.5,b,.3,.22,.9,14),e.cyl(t.stone,p,1.35,b,.35,1,.22,24),e.cyl(t.water,p,1.5,b,.92,.92,.09,24),e.cyl(t.stone,p,1.55,b,.13,.1,.6,10),e.ball(t.stone,p,2.25,b,.16,10),Mn.push([p,b,2.7]);for(let T of[19.6,32.6]){let A=f*3.1;e.cyl(t.dark,A,0,T,.12,.05,2.6,8),e.add(t.bulb,new je(.17,.11,.36,6),A,2.82,T),e.cyl(t.dark,A,3,T,.22,.02,.16,6),Mn.push([A,T,.15])}}let Dt=(f,p,b)=>{e.cyl(t.trunk,f,0,p,.24*b,.15*b,2.6*b,7);let T=o()>.5?t.leaf:t.leaf2;for(let A=0;A<5;A++){let U=A*1.9+o(),j=A?1.05*b:0,H=new nr((A?1.25:1.7)*b,1);e.add(T,H,f+Math.cos(U)*j,(3.4+(A?o()*1.4:1.1))*b,p+Math.sin(U)*j,o()*6)}Mn.push([f,p,.3*b])};for(let[f,p,b]of[[-35,10,1.3],[35,10,1.35],[-36,-2,1.5],[36,-3,1.45],[-20,-15,1.5],[20,-16,1.6],[-9,-22,1.4],[9,-23,1.5],[0,-27,1.6],[-19,24,1.2],[19,23,1.25],[-27,17,1.5],[27,16,1.4],[-14,36,1.2],[14,37,1.25],[-24,32,1.5],[24,33,1.4],[-31,-13,1.6],[31,-14,1.6]])Dt(f,p,b);for(let f=0;f<44;f++){let p=f/44*6.283+o()*.1,b=53+o()*9;e.add(o()>.5?t.leaf:t.hedge,new nr(3.6+o()*2.4,1),Math.cos(p)*b,1.8+o()*1.5,Math.sin(p)*b,o()*6)}let Gt={w:new vn,e:new vn};n.add(Gt.w,Gt.e);for(let[f,p]of[[i,n],[s,Gt.w],[r,Gt.e]])f.build(p,new Set([t.glass,t.ao,t.shade,t.grass,t.gravel,t.sky,t.bulb]),new Map([[t.ao,1],[t.shade,1],[t.glass,5]]));return Gt}var V_={"4:5":.8,"1:1":1},Ni=[{id:"gold",name:"Золото",sw:"linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)",prof:[[0,.015],[.018,.03],[.03,.026],[.075,.07],[.095,.074],[.105,.06],[.13,.05],[.14,0]]},{id:"wood",name:"Дерево",sw:"#6b4024",prof:[[0,.02],[.012,.032],[.016,.03],[.07,.05],[.085,.04],[.09,0]]},{id:"white",name:"Белая",sw:"#fbfaf6",prof:[[0,.02],[.015,.035],[.08,.045],[.09,.035],[.092,0]]},{id:"black",name:"Чёрная",sw:"#1c1b1a",prof:[[0,.03],[.004,.04],[.032,.04],[.035,0]]},{id:"none",name:"Без рамы",sw:"transparent",prof:[[0,.035],[.001,.035],[.002,0]]}],G_=n=>{let t=(Ni.find(e=>e.id===n)||Ni[0]).prof;return t[t.length-1][0]};function wu(n,t,e){let i=[],s=[],r=[],o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let l=0;l<4;l++){let c=o[l],h=o[(l+1)%4],u=[[0,-1],[1,0],[0,1],[-1,0]][l];for(let d=0;d+1<e.length;d++){let[g,x]=e[d],[y,_]=e[d+1],m=(q,M,P)=>[q[0]*(n/2+M),q[1]*(t/2+M),P],w=[m(c,y,_),m(h,y,_),m(h,g,x),m(c,g,x)],v=Math.hypot(y-g,_-x)||1,S=-(_-x)/v,L=(y-g)/v,R=[u[0]*S,u[1]*S,L],C=l%2?t:n,z=[[0,y*3],[C,y*3],[C,g*3],[0,g*3]];for(let q of[0,1,2,0,2,3])i.push(...w[q]),s.push(...R),r.push(...z[q])}}let a=new de;return a.setAttribute("position",new Qt(i,3)),a.setAttribute("normal",new Qt(s,3)),a.setAttribute("uv",new Qt(r,2)),a}var As={};function H_(n){if(As[n])return As[n];let t=[["#6d7f7a","#36454a"],["#94785a","#4a3a30"],["#6f7690","#343a4e"],["#8a6a66","#46302f"]][n%4],e=rr(40+n),i=Pn(512,640,(s,r,o)=>{let a=s.createRadialGradient(r*.4,o*.34,30,r/2,o/2,o*.72);a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),s.fillStyle=a,s.fillRect(0,0,r,o);for(let c=0;c<260;c++){s.strokeStyle=`rgba(${e()>.5?"255,255,255":"0,0,0"},${e()*.05})`,s.lineWidth=8+e()*22;let h=e()*r,u=e()*o;s.beginPath(),s.moveTo(h,u),s.lineTo(h+(e()-.5)*130,u+(e()-.5)*130),s.stroke()}let l=(c,h,u,d)=>{let g=s.createLinearGradient(u,0,d,0);return g.addColorStop(0,c),g.addColorStop(1,h),g};s.fillStyle=l("#4f565e","#2d3238",60,450),s.beginPath(),s.moveTo(34,o),s.bezierCurveTo(44,500,110,466,196,440),s.lineTo(316,440),s.bezierCurveTo(402,466,468,500,478,o),s.fill(),s.fillStyle="#ece7dc",s.beginPath(),s.moveTo(200,436),s.lineTo(312,436),s.lineTo(256,566),s.fill(),s.fillStyle="#5d6b7c",s.beginPath(),s.moveTo(244,452),s.lineTo(268,452),s.lineTo(276,540),s.lineTo(256,566),s.lineTo(236,540),s.fill(),s.fillStyle=l("#3f464d","#262a2f",160,350);for(let c of[-1,1])s.beginPath(),s.moveTo(256+c*58,432),s.lineTo(256+c*92,470),s.lineTo(256+c*66,492),s.lineTo(256+c*2,572),s.fill();s.fillStyle=l("#c9bfae","#8f8677",206,306),s.fillRect(212,356,88,66),s.beginPath(),s.ellipse(256,420,44,26,0,0,7),s.fill(),s.fillStyle=l("#e0d7c8","#a89f90",170,345),s.beginPath(),s.moveTo(172,236),s.bezierCurveTo(170,130,342,130,340,236),s.bezierCurveTo(340,320,304,392,256,392),s.bezierCurveTo(208,392,172,320,172,236),s.fill(),s.font="600 25px system-ui, sans-serif",s.textAlign="center",s.fillStyle="rgba(255,255,255,.8)",s.fillText("место для портрета",256,610)});return As[n]=i}var Bo=new rn(1,1),ko=class{constructor(t,e,i){this.d=t,this.M=e,this.side=i,this.g=new vn,this.src=null,this.pic=new le(Bo,new Pe({toneMapped:!1})),this.shadow=new le(Bo,e.shade),this.shadow.renderOrder=2,this.fr=new le(new de,e.gold),this.back=new le(Bo,e.dark),this.plate=new le(Bo,new Pe({toneMapped:!1})),this.sel=new le(new de,new Pe({color:"#4c86ff",toneMapped:!1})),this.sel.visible=!1,this.g.add(this.shadow,this.back,this.pic,this.fr,this.plate,this.sel),this.setImage(null),this.refresh()}get ir(){return this.src?this.src.width/this.src.height:.8}get ratio(){return this.d.ar==="orig"?Math.max(.4,Math.min(2.5,this.ir)):V_[this.d.ar]||.8}get w(){return this.d.w}get h(){return this.d.w/this.ratio}get b(){return G_(this.d.frame)}setImage(t){this.pic.material.map&&this.pic.material.map.dispose(),this.src=t;let e=this.d.img&&!t,i=()=>e?As.wait||(As.wait=Pn(8,10,(a,l,c)=>{a.fillStyle="#4a4640",a.fillRect(0,0,l,c)})):H_(this.d.ph||0),s=t||i(),r=Math.min(1,this.side/Math.max(s.width,s.height));r<1&&(s=Pn(Math.round(s.width*r),Math.round(s.height*r),(a,l,c)=>{a.imageSmoothingQuality="high",a.drawImage(t||i(),0,0,l,c)}));let o=new Cn(s);o.colorSpace=we,o.anisotropy=4,this.pic.material.map=o,this.pic.material.needsUpdate=!0}refresh(){let{w:t,h:e,d:i,b:s}=this,r=Ni.find(d=>d.id===i.frame)||Ni[0],o=this.M;this.pic.scale.set(t,e,1),this.pic.position.z=r.prof[0][1]-.004,this.back.scale.set(t+s,e+s,1),this.back.position.z=.004;let a=[t,e,i.frame].join();a!==this.key&&(this.key=a,this.fr.geometry.dispose(),this.fr.geometry=wu(t,e,r.prof),this.fr.material={gold:o.gold,wood:o.wood,white:o.trim,black:o.dark,none:o.paper}[r.id],this.sel.geometry.dispose(),this.sel.geometry=wu(t+2*s+.02,e+2*s+.02,[[0,.012],[0,.05],[.022,.05],[.022,.012]])),this.shadow.scale.set((t+2*s)*1.42,(e+2*s)*1.36,1),this.shadow.position.set(0,-.07,.001);let l=this.pic.material.map,c=this.ratio,h=this.ir,u=i.shift??.5;l.repeat.set(1,1),l.offset.set(0,0),h>c+.001?(l.repeat.x=c/h,l.offset.x=(1-c/h)*u):h<c-.001&&(l.repeat.y=h/c,l.offset.y=(1-h/c)*(1-u)),this.label(),this.place()}get cropped(){return this.src&&Math.abs(this.ir-this.ratio)>.01?this.ir>this.ratio?"x":"y":""}label(){let{title:t,sub:e}=this.d,i=(t||"")+`
`+(e||"");if(this.plate.visible=!!(t||e),i===this.lk)return;this.lk=i;let s=this.plate.material;if(s.map&&s.map.dispose(),!this.plate.visible)return;let r=Pn(1024,224,(a,l,c)=>{let h=a.createLinearGradient(0,0,l,c);h.addColorStop(0,"#e8cc84"),h.addColorStop(.5,"#d2ad58"),h.addColorStop(1,"#c1984a"),a.fillStyle=h,a.fillRect(0,0,l,c),a.strokeStyle="rgba(80,54,14,.55)",a.lineWidth=6,a.strokeRect(13,13,l-26,c-26),a.fillStyle="#33240c",a.textAlign="center",a.textBaseline="middle";let u=(d,g,x,y)=>{if(d){do a.font=`${y} ${x}px Georgia, 'Times New Roman', serif`,x-=2;while(a.measureText(d).width>l-90&&x>22);a.fillText(d,l/2,g,l-70)}};u(t,e?84:114,78,700),u(e,t?160:114,46,400)}),o=new Cn(r);o.colorSpace=we,o.anisotropy=4,s.map=o,s.needsUpdate=!0}place(){let t=bn(this.d.wall);if(!t)return;let e=t.at(this.d.u),i=t.sag(this.w+2*this.b)+.004;this.g.position.set(e.x+e.nx*i,O+this.d.v,e.z+e.nz*i),this.g.rotation.y=Math.atan2(e.nx,e.nz);let s=Math.min(.62,Math.max(.3,this.w*.56));this.plate.scale.set(s,s*224/1024,1),this.plate.position.set(0,-this.h/2-this.b-.05-s*.11,.012)}hit(t,e){let i=new D(0,0,1).applyAxisAngle(new D(0,1,0),this.g.rotation.y),s=e.dot(i);if(s>-1e-5)return null;let r=this.g.position.clone().addScaledVector(i,.04),o=r.clone().sub(t).dot(i)/s;if(o<0)return null;let a=t.clone().addScaledVector(e,o).sub(r),l=a.x*i.z-a.z*i.x,c=.02;return Math.abs(l)<this.w/2+this.b+c&&Math.abs(a.y)<this.h/2+this.b+c?{t:o,x:l,y:a.y}:null}dispose(){this.pic.material.map?.dispose(),this.plate.material.map?.dispose(),this.fr.geometry.dispose(),this.sel.geometry.dispose()}};function Vo(n,t){let e=null,i=n.y-O;for(let s of Xn)for(let r of s.hits(n,t)){let o=i+t.y*r.t;r.u<0||r.u>s.L||o<0||o>s.H||e&&r.t>=e.t||s.open.some(a=>r.u>a.u0&&r.u<a.u1&&o>a.v0&&o<a.v1)||(e={wall:s,u:r.u,v:o,t:r.t,front:r.front})}return e}function Oi(n,t,e,i,s){let r=n.w/2+n.b,o=n.h/2+n.b,a=o+.12,l=t.H-o-.4,c=.06;if(a>l)return null;let h=t.id==="oval",u=h?r:r+.1,d=t.L-u;if(u>d)return null;let g=(S,L,R)=>Math.max(L,Math.min(R,S));e=g(e,u,d),i=g(i,a,l);let x=[...t.block,...s.filter(S=>S!==n&&S.d.wall===t.id).map(S=>{let L=S.w/2+S.b+c,R=S.h/2+S.b+c,C=S.plate.visible?.16:0;return{u0:S.d.u-L,u1:S.d.u+L,v0:S.d.v-R-C,v1:S.d.v+R}})],y=(S,L)=>S>=u-1e-6&&S<=d+1e-6&&L>=a-1e-6&&L<=l+1e-6&&!x.some(R=>S+r>R.u0+1e-4&&S-r<R.u1-1e-4&&L+o>R.v0+1e-4&&L-o<R.v1-1e-4);if(y(e,i))return{u:e,v:i};let _=[e,u,d],m=[i,a,l];for(let S of x)_.push(S.u0-r,S.u1+r),m.push(S.v0-o,S.v1+o);let w=null,v=1e9;for(let S of _)for(let L of m){let R=Math.hypot(S-e,(L-i)*1.3);R<v&&y(S,L)&&(v=R,w={u:S,v:L})}return w}function Tu(n,t,e,i){let s=null,r=1e9;for(let o of Xn)if(o.room===t)for(let a=.4;a<o.L;a+=.35){let l=Oi(n,o,a,2,i);if(!l||Math.abs(l.v-2)>.7)continue;let c=o.at(l.u),h=Math.hypot(c.x-e.x,c.z-e.z);h<r-.01&&(r=h,s={wall:o.id,...l})}return s}var ql=()=>[["hall-n",2.05,2.1,1.15],["hall-n",7.45,2.1,1.15],["hall-w",6.5,2.2,.9],["hall-e",1.5,2.2,.9],["gallery-w",1.6,2.1,1.05],["gallery-w",4.6,2.1,1.25],["gallery-w",8,2.2,1.5],["gallery-w",10.6,2.1,1.05],["gallery-n",3.4,2.1,1.2],["gallery-n",6.4,2.1,1.2],["gallery-e",3.4,2.1,1.05],["gallery-e",6.8,2.1,1.05],["library-n",4.75,2.42,.95],["library-w",7.2,2.1,1.05],["library-w",11.5,2.1,1.05],["oval",7.6,2.1,1.15],["oval",-7.6,2.1,1.15],["big-n",4,2.2,1.5],["big-n",7,2.3,1.8],["big-n",10,2.2,1.5],["big-w",4.5,2.2,1.6],["cab-w",3.25,2.2,1.5],["dining-n",8,2.2,1.4],["dining-e",4.9,2.2,1.6]].map(([n,t,e,i],s)=>({id:"p"+s,wall:n,u:t<0?bn(n).L+t:t,v:e,w:i,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:s%4,img:!1}));var gt=n=>document.getElementById(n),Ps=(n,t,e)=>Math.max(t,Math.min(e,n)),$n=matchMedia("(pointer: coarse)").matches,Xo=matchMedia("(prefers-reduced-motion: reduce)").matches,Ae=gt("view"),ki=document.documentElement.hasAttribute("data-site"),Qe=!ki,Zl=0,Zo=!1,qo=new Set,Sn;try{Sn=new $s({canvas:Ae,antialias:!0,powerPreference:"high-performance"})}catch(n){throw gt("nogl").hidden=!1,n}Sn.toneMapping=An;Sn.shadowMap.enabled=!0;Sn.shadowMap.type=Co;Sn.shadowMap.autoUpdate=!1;Sn.shadowMap.needsUpdate=!0;var Wo=Math.min(devicePixelRatio||1,$n?1.6:2),Ln=new po,me=new Oe(64,1,.08,300);me.rotation.order="YXZ";{let n=Pn(16,512,(i,s,r)=>{let o=i.createLinearGradient(0,0,0,r);o.addColorStop(0,"#5f97cf"),o.addColorStop(.34,"#9cc4e6"),o.addColorStop(.5,"#e2eef4"),o.addColorStop(1,"#cfe0cf"),i.fillStyle=o,i.fillRect(0,0,s,r)}),t=new Cn(n);t.colorSpace=we;let e=new le(new Ms(180,24,16),new Pe({map:t,side:Fe,fog:!1,toneMapped:!1}));Ln.add(e)}Ln.fog=new fo("#dbe9ee",45,150);var tc=Mu();for(let n of["facade","roof","ceil","plinth"])tc[n].shadowSide=Ge;var $l=Su(Ln,tc);Ln.add(new wo("#ffffff","#e9e3d8",2.1));var Vi=new Ao("#fff7ea",1.7);Vi.position.set(16,27,30);Vi.castShadow=!0;Vi.shadow.mapSize.set(2048,2048);Object.assign(Vi.shadow.camera,{left:-36,right:36,top:26,bottom:-26,near:1,far:95});Vi.shadow.bias=-6e-4;Vi.shadow.normalBias=.035;Ln.add(Vi);var Jl=Array.from({length:5},()=>{let n=new Eo("#ffe6bd",1,11,1.7);return Ln.add(n),n});function W_(){Wl.map((t,e)=>[Math.hypot(t[0]-Ut.x,t[1]-Ut.z),e]).sort((t,e)=>t[0]-e[0]).slice(0,5).map(t=>t[1]).sort((t,e)=>t-e).forEach((t,e)=>{let[i,s,r]=Wl[t];Jl[e].position.set(i,O+2.9,s),Jl[e].intensity=r});let n=Xl(fn(Ut.x,Ut.z));$l.w.visible=n!=="e",$l.e.visible=n!=="w";for(let t of ce){let e=Xl(bn(t.d.wall).room);t.g.visible=!(n&&e&&e!==n)}}var cr=(()=>{let n=null,t=new Promise(i=>{if(ki)return i(!1);try{let s=indexedDB.open("hoichikov4_dom",1);s.onupgradeneeded=()=>s.result.createObjectStore("kv"),s.onsuccess=()=>{n=s.result,i(!0)},s.onerror=()=>i(!1),s.onblocked=()=>i(!1)}catch{i(!1)}}),e=(i,s)=>t.then(r=>r?new Promise((o,a)=>{let l=n.transaction("kv",i),c=s(l.objectStore("kv"));l.oncomplete=()=>o(c.result),l.onerror=l.onabort=()=>a(l.error)}):void 0);return{ok:t,get:i=>e("readonly",s=>s.get(i)),set:(i,s)=>e("readwrite",r=>r.put(s,i)),del:i=>e("readwrite",s=>s.delete(i))}})(),ce=[],mr=new Map,Eu=0,Au=!0,Fu=()=>ce.map(n=>({...n.d}));function Kl(){Au&&(Au=!1,Be("Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».",7e3))}function Le(){if(ki){Zo=!0,gt("pubBtn").hidden=!Qe;return}clearTimeout(Eu),Eu=setTimeout(async()=>{if(!await cr.ok)return Kl();try{await cr.set("layout",Fu())}catch{Kl()}},350)}var zu=(n,t)=>{mr.set(n,t),ki||cr.set("img:"+n,t).catch(Kl)},$o=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("img")),i.src=n});function gr(n,t){let e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=Math.min(1,t/Math.max(e,i));return Pn(Math.max(1,Math.round(e*s)),Math.max(1,Math.round(i*s)),(r,o,a)=>{r.fillStyle="#fff",r.fillRect(0,0,o,a),r.imageSmoothingQuality="high",r.drawImage(n,0,0,o,a)})}async function X_(n){let t=URL.createObjectURL(n);try{let e=gr(await $o(t),1280);return{c:e,url:e.toDataURL("image/jpeg",.86)}}finally{URL.revokeObjectURL(t)}}var q_=$n?800:1280,Lt=null,Ye=!1;function di(n){let t=new ko(n,tc,q_);return ce.push(t),Ln.add(t.g),t.g.traverse(e=>{e.castShadow=!1}),fe(),t}function Yo(n){ce.splice(ce.indexOf(n),1),Ln.remove(n.g),n.dispose(),Lt===n&&pn(null),fe()}var Rs=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Ru=(n,t)=>typeof n=="string"?n.slice(0,t):"",Fi=(n,t,e,i)=>Number.isFinite(n)?Ps(n,t,e):i;function Bu(n){let t=n&&bn(n.wall);return t?{id:Rs(),k:typeof n.k=="string"&&/^[a-z0-9]{6,40}$/.test(n.k)?n.k:void 0,wall:t.id,u:Fi(n.u,0,t.L,1),v:Fi(n.v,0,t.H,1.9),w:Fi(n.w,.4,2.8,1),ar:["4:5","1:1","orig"].includes(n.ar)?n.ar:"4:5",frame:Ni.some(e=>e.id===n.frame)?n.frame:"gold",title:Ru(n.title,60),sub:Ru(n.sub,80),shift:Fi(n.shift,0,1,.5),ph:Fi(n.ph,0,3,0)|0,img:!!n.img}:null}function Gi(n){let t=bn(n.d.wall),e=Oi(n,t,n.d.u,n.d.v,ce);return e&&Object.assign(n.d,e),n.refresh(),!!e}async function Jo(n,t,e){if(!Qe)return;if(n=[...n].filter(o=>!o.type||o.type.startsWith("image/")),!n.length)return Be("Это не картинка. Подойдут JPG, PNG и WebP.");Wi(!0);let i=null,s=0,r=0;for(let o of n){let a;try{a=await X_(o)}catch{s++;continue}let l=t;if(t=null,!l&&e){let c={id:Rs(),wall:e.wall.id,u:e.u,v:e.v,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1};l=di(c);let h=Oi(l,e.wall,e.u,e.v,ce);h?Object.assign(c,h):(Yo(l),l=null),e=null}if(!l){let c=fn(Ut.x,Ut.z),h=Y_(),u=ce.filter(d=>!d.d.img).map(d=>({q:d,s:d.g.position.distanceTo(h)+(bn(d.d.wall).room===c?0:30)})).sort((d,g)=>d.s-g.s)[0];if(u)l=u.q;else{l=di({id:Rs(),wall:"gallery-w",u:1,v:1.8,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1});let d=null;for(let g of[c,"gallery","hall","oval","library"])if(ui[g]&&(d=Tu(l,g,h,ce)))break;if(!d){Yo(l),r++;continue}Object.assign(l.d,d)}}l.d.img=!0,l.d.k=Rs(),l.setImage(a.c),l.d.shift=l.ir<l.ratio?.2:.5,l.refresh(),zu(l.d.id,a.url),i=l,fe()}Le(),i&&(pn(i),Z_(i)||hr(i)),s?Be(s===n.length?"Картинка не открылась. Попробуйте JPG или PNG.":`Не открылось файлов: ${s}. Попробуйте JPG или PNG.`):r&&Be("На стенах больше нет места. Уменьшите или уберите часть портретов.")}var Ut={x:0,z:30,y:0,yaw:0,pitch:.04},_r=new Set,zi={x:0,y:0},pe=null,qn=!0,fe=()=>{qn=!0},Cu=()=>new D(0,0,-1).applyEuler(me.rotation);function Y_(){let n=Vo(me.position,Cu());return n?me.position.clone().addScaledVector(Cu(),n.t):me.position.clone()}function Z_(n){let t=n.g.position.clone().project(me);return t.z<1&&Math.abs(t.x)<.8&&t.y>-.75&&t.y<.8&&n.g.position.distanceTo(me.position)<9&&Vo(me.position,n.g.position.clone().sub(me.position).normalize())?.wall.id===n.d.wall}var ku=(n,t)=>{let e=(t-n)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function Vu(n,t,e,i=0,s=900){ze=null;let r=Math.hypot(n-Ut.x,t-Ut.z)>12||fn(n,t)!==fn(Ut.x,Ut.z);Xo||r?(Object.assign(Ut,{x:n,z:t,yaw:e,pitch:i,y:Fo(n,t)}),pe=null,r&&!Xo&&(Ae.classList.remove("fade"),Ae.offsetWidth,Ae.classList.add("fade"))):pe={t:0,ms:s,a:{...Ut},x:n,z:t,dyaw:ku(Ut.yaw,e),pitch:i},fe()}function hr(n){let t=n.g.rotation.y,e=Math.tan(me.fov*Math.PI/360),i=n.h+2*n.b+.5,s=n.w+2*n.b+.3,r=qu()?.5:.66,o=Ps(Math.max(i/(2*e*r),s/(2*e*me.aspect*.8)),1.1,5.5),a={x:0,z:0};for(;;o-=.25)if(a.x=n.g.position.x+Math.sin(t)*o,a.z=n.g.position.z+Math.cos(t)*o,o<1.1||fn(a.x,a.z)===bn(n.d.wall).room){let l={...a};if(ar(l),o<1.1||Math.hypot(l.x-a.x,l.z-a.z)<.05)break}ar(a),Vu(a.x,a.z,Math.atan2(a.x-n.g.position.x,a.z-n.g.position.z),Math.atan2(n.g.position.y-O-ec,Math.hypot(a.x-n.g.position.x,a.z-n.g.position.z)))}function ur(n){let t=n==="yard"?Hl:ui[n],[e,i,s]=t.at;Vu(e,i,s,n==="yard"?.04:.03),Hi()}var ec=1.62,lr=ec,ze=null,Pu=null,Iu=null;function nc(){if(Ye||pe)return null;let n=fn(Ut.x,Ut.z),t=null,e=1.5;for(let i of zo){let s=i.x-Ut.x,r=i.z-Ut.z,o=Math.hypot(s,r);o>=e||fn(i.x,i.z)!==n||o>.5&&(-Math.sin(Ut.yaw)*s-Math.cos(Ut.yaw)*r)/o<.25||(e=o,t=i)}return t}var Gu=(n,t,e,i,s,r)=>{Xo?(Object.assign(Ut,{x:n,z:t,yaw:e,pitch:i}),pe=null):pe={t:0,ms:s,a:{...Ut},x:n,z:t,dyaw:ku(Ut.yaw,e),pitch:i,...r},fe()};function Hu(n){Ye||(ze=n,Hi(),Gu(n.x,n.z,n.yaw??Ut.yaw,Math.max(-.25,Math.min(.12,Ut.pitch)),650))}function Ko(){if(!ze)return;let n={x:ze.out[0],z:ze.out[1]};ar(n),ze=null,Gu(n.x,n.z,Ut.yaw,Ut.pitch,380,{hold:!0})}var Wu=()=>{if(ze)Ko();else{let n=nc();n&&Hu(n)}},Xu={x:1,y:1,flip:!1},dn={...Xu};try{let n=JSON.parse(localStorage.getItem("hoichikov4_dom_look")||"null");n&&Object.assign(dn,{x:Fi(n.x,.3,3,1),y:Fi(n.y,.3,3,1),flip:!!n.flip})}catch{}function Yl(n,t,e,i){let s=dn.flip?-1:1;Ut.yaw+=n*e*dn.x*s,Ut.pitch=Ps(Ut.pitch+t*i*dn.y*s,-1.35,1.35),fe()}var Yn=0,Zn=0,qu=()=>Lt&&Ye&&innerWidth<760?gt("panel").offsetHeight:0;function fr(){Yn=innerWidth,Zn=innerHeight,Sn.setPixelRatio(Wo),Sn.setSize(Yn,Zn,!1),me.aspect=Yn/Zn,me.fov=Yn<Zn?78:62;let n=qu();n?me.setViewOffset(Yn,Zn,0,n/2,Yn,Zn):me.clearViewOffset(),me.updateProjectionMatrix(),fe()}var Lu=0,Go=0,Ho=0;function jl(n){requestAnimationFrame(jl);let t=n-Lu,e=Math.min(.05,t/1e3);if(Lu=n,pe){pe.t=Math.min(1,pe.t+e*1e3/pe.ms);let c=pe.t<.5?2*pe.t**2:1-(2-2*pe.t)**2/2,h=pe.a;Ut.x=h.x+(pe.x-h.x)*c,Ut.z=h.z+(pe.z-h.z)*c,Ut.yaw=h.yaw+pe.dyaw*c,Ut.pitch=h.pitch+(pe.pitch-h.pitch)*c,Ut.y=Fo(Ut.x,Ut.z),pe.t>=1&&(pe=null),qn=!0}let i=zi.x,s=zi.y,r=(...c)=>c.some(h=>_r.has(h));r("KeyW","ArrowUp")&&(s+=1),r("KeyS","ArrowDown")&&(s-=1),r("KeyD")&&(i+=1),r("KeyA")&&(i-=1),r("ArrowLeft")&&(Ut.yaw+=e*1.9,qn=!0),r("ArrowRight")&&(Ut.yaw-=e*1.9,qn=!0);let o=Math.hypot(i,s);if(o>.05&&ze&&Ko(),o>.05&&!pe?.hold){pe=null,Hi();let c=(r("ShiftLeft","ShiftRight")?6.2:fn(Ut.x,Ut.z)==="yard"?4.8:3.1)*e/Math.max(1,o),h=Math.sin(Ut.yaw),u=Math.cos(Ut.yaw),d=(i*u-s*h)*c,g=(-i*h-s*u)*c,x=Math.ceil(Math.hypot(d,g)/.12);for(let y=0;y<x;y++)Ut.x+=d/x,Ut.z+=g/x,ar(Ut);qn=!0}let a=Fo(Ut.x,Ut.z);Math.abs(a-Ut.y)>.002?(Ut.y+=(a-Ut.y)*Math.min(1,e*12),qn=!0):Ut.y=a;let l=ze?ze.h+.74:ec;if(Math.abs(l-lr)>.002&&(lr+=(l-lr)*(Xo?1:Math.min(1,e*8)),qn=!0),!qn){Go=Ho=0;return}qn=!1,W_(),me.position.set(Ut.x,Ut.y+lr,Ut.z),me.rotation.set(Ut.pitch,Ut.yaw,0),me.updateMatrixWorld(),Sn.render(Ln,me),K_(),t<200&&(Go+=t,++Ho===45&&(Go/Ho>27&&Wo>.8&&(Wo=Math.max(.8,Wo*.8),fr()),Go=Ho=0))}var Uu=new Ro,fi=new Map,qe=null,Cs=null,dr=()=>document.pointerLockElement===Ae;function Bi(n,t){Uu.setFromCamera(new mt(n/Yn*2-1,1-t/Zn*2),me);let{origin:e,direction:i}=Uu.ray,s=Vo(e,i),r=null;for(let o of ce){let a=o.hit(e,i);a&&(!r||a.t<r.t)&&(!s||a.t<s.t+.05)&&(r={p:o,...a})}return{wall:s&&s.front?s:null,hit:r}}Ae.addEventListener("pointerdown",n=>{if(dr()){let e=Bi(Yn/2,Zn/2).hit;e&&e.t<9&&hr(e.p);return}if(n.button)return;In(),document.activeElement?.blur?.();try{Ae.setPointerCapture(n.pointerId)}catch{}if(fi.set(n.pointerId,{x:n.clientX,y:n.clientY}),pe=null,fi.size===2&&Ye&&Lt){let[e,i]=[...fi.values()];Cs={d:Math.hypot(e.x-i.x,e.y-i.y),w:Lt.d.w},qe=null;return}if(fi.size>1)return;let t=Bi(n.clientX,n.clientY).hit;qe={x:n.clientX,y:n.clientY,move:!1,hit:t,grab:null},Ye&&t&&(t.p===Lt||!$n)&&(t.p!==Lt&&pn(t.p),qe.grab={x:t.x,y:t.y})});Ae.addEventListener("pointermove",n=>{if(dr()){Yl(-n.movementX,-n.movementY,.0022,.0022);return}let t=fi.get(n.pointerId);if(!t){if(!$n){let s=Bi(n.clientX,n.clientY).hit;Ae.style.cursor=s?Ye?"grab":"pointer":""}return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,Cs){let[s,r]=[...fi.values()];s&&r&&ic(Cs.w*Math.hypot(s.x-r.x,s.y-r.y)/Cs.d);return}qe&&(!qe.move&&Math.hypot(n.clientX-qe.x,n.clientY-qe.y)<6||(qe.move||(qe.move=!0,Hi()),qe.grab?($_(n.clientX,n.clientY),Ae.style.cursor="grabbing"):$n?Yl(e,i,.0052,.0026):Yl(e,i,.0036,.0036)))});function Yu(n){if(!fi.delete(n.pointerId))return;if(Cs){fi.size<2&&(Cs=null,qe=null,Le());return}let t=qe;if(qe=null,Ae.style.cursor="",!t||n.type==="pointercancel"){t?.grab&&Le();return}if(t.move){t.grab&&Le();return}if(Ye)t.hit?(t.hit.p===Lt&&$n&&hr(Lt),pn(t.hit.p)):pn(null);else if(t.hit&&t.hit.t<14)hr(t.hit.p);else if(!$n&&Ae.requestPointerLock)try{Ae.requestPointerLock()?.catch?.(()=>{})}catch{}}Ae.addEventListener("pointerup",Yu);Ae.addEventListener("pointercancel",Yu);document.addEventListener("pointerlockchange",()=>{gt("cross").hidden=!dr(),dr()&&Hi()});function $_(n,t){let e=Bi(n,t).wall;if(!e||!Lt)return;let i=e.wall,s=e.u-qe.grab.x,r=e.v-qe.grab.y,o=ce.filter(c=>c!==Lt&&c.d.wall===i.id).map(c=>c.d.v),a=o.find(c=>Math.abs(c-r)<.07);a!==void 0&&(r=a);let l=Oi(Lt,i,s,r,ce);l&&(Object.assign(Lt.d,{wall:i.id,...l}),Lt.place(),fe())}Ae.addEventListener("wheel",n=>{n.preventDefault(),Ye&&Lt&&ic(Lt.d.w*(n.deltaY<0?1.05:.952))},{passive:!1});function ic(n){if(!Lt)return;let t={...Lt.d};Lt.d.w=Ps(Math.round(n*100)/100,.4,2.8),(!Gi(Lt)||Math.hypot(Lt.d.u-t.u,Lt.d.v-t.v)>.8)&&(Lt.d=Object.assign(Lt.d,t),Lt.refresh()),gt("size").value=Lt.d.w,sc(),Le(),fe()}{let n=gt("joy"),t=gt("knob"),e=null,i=r=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(r.clientX-o.left-a)/a,c=(r.clientY-o.top-a)/a,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),zi.x=Math.abs(l)<.12?0:l,zi.y=Math.abs(c)<.12?0:-c,t.style.transform=`translate(${l*a*.6}px,${c*a*.6}px)`};n.addEventListener("pointerdown",r=>{e=r.pointerId;try{n.setPointerCapture(e)}catch{}i(r),r.preventDefault()}),n.addEventListener("pointermove",r=>{r.pointerId===e&&i(r)});let s=r=>{r.pointerId===e&&(e=null,zi.x=zi.y=0,t.style.transform="")};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),$n&&document.body.classList.add("touch")}addEventListener("keydown",n=>{if(n.target.closest?.("input,textarea,select")){n.key==="Escape"&&n.target.blur();return}if(!(n.ctrlKey||n.metaKey||n.altKey))if(/^(Key[WASD]|Arrow|Shift)/.test(n.code)){if(Ye&&Lt&&n.shiftKey&&n.code.startsWith("Arrow")){J_(n.code),n.preventDefault();return}_r.add(n.code),n.code.startsWith("Arrow")&&n.preventDefault()}else n.code==="KeyF"?Wu():n.code==="KeyE"?Wi(!Ye):n.key==="Escape"?Lt?pn(null):In():(n.key==="Delete"||n.key==="Backspace")&&Ye&&Lt&&$u(Lt)});addEventListener("keyup",n=>_r.delete(n.code));addEventListener("blur",()=>_r.clear());function J_(n){let e=Oi(Lt,bn(Lt.d.wall),Lt.d.u+(n==="ArrowRight"?.05:n==="ArrowLeft"?-.05:0),Lt.d.v+(n==="ArrowUp"?.05:n==="ArrowDown"?-.05:0),ce);e&&(Object.assign(Lt.d,e),Lt.place(),Le(),fe())}addEventListener("dragover",n=>{n.preventDefault()});addEventListener("drop",n=>{if(n.preventDefault(),!n.dataTransfer.files.length)return;let t=Bi(n.clientX,n.clientY);Jo(n.dataTransfer.files,t.hit&&!t.hit.p.d.img?t.hit.p:null,t.wall)});addEventListener("paste",n=>{let t=[...n.clipboardData?.files||[]];t.length&&Jo(t,Lt&&!Lt.d.img?Lt:null)});var Du=0;function Be(n,t=4200,e,i){let s=gt("toast");if(s.replaceChildren(n),e){let r=document.createElement("button");r.textContent=e,r.onclick=()=>{s.hidden=!0,i()},s.append(r)}s.hidden=!1,clearTimeout(Du),Du=setTimeout(()=>{s.hidden=!0},t)}function Hi(){gt("hint").hidden=!0}function In(){gt("menu").hidden=!0,gt("look").hidden=!0,gt("setBtn").setAttribute("aria-expanded","false"),gt("fileBtn").setAttribute("aria-expanded","false")}function Wi(n){n===Ye||n&&!Qe||(Ye=n,n&&Ko(),n&&dr()&&document.exitPointerLock(),document.body.classList.toggle("edit",n),gt("editBtn").textContent=n?"Готово":"Расставить портреты",gt("editBtn").setAttribute("aria-pressed",n),gt("addBtn").hidden=!n,n?(Hi(),fn(Ut.x,Ut.z)==="yard"&&ur("hall"),ce.length||Be("Стены пустые. Нажмите «Добавить» и выберите картинки.")):pn(null),fe())}function sc(){Lt&&(gt("sizeOut").textContent=`${Math.round(Lt.w*100)} × ${Math.round(Lt.h*100)} см`)}function pn(n){Lt&&(Lt.sel.visible=!1);let t=Lt;Lt=n,gt("panel").hidden=!n,document.body.classList.toggle("has-sel",!!n),n&&(n.sel.visible=!0,gt("pTitle").value=n.d.title,gt("pSub").value=n.d.sub,gt("size").value=n.d.w,sc(),rc()),(!!t!=!!n||n)&&fr(),fe()}function rc(){let n=Lt;gt("pick").textContent=n.d.img?"Заменить картинку":"Выбрать картинку",gt("pick").classList.toggle("main",!n.d.img),gt("arRow").hidden=!n.d.img;for(let e of gt("frames").children)e.setAttribute("aria-checked",e.dataset.id===n.d.frame);for(let e of gt("ratios").children)e.setAttribute("aria-checked",e.dataset.id===n.d.ar);let t=n.cropped;gt("shiftRow").hidden=!t,gt("shiftL").textContent=t==="x"?"Кадр левее или правее":"Кадр выше или ниже",gt("shift").value=n.d.shift}for(let n of Ni){let t=document.createElement("button");t.type="button",t.dataset.id=n.id,t.setAttribute("role","radio"),t.title=n.name,t.setAttribute("aria-label",n.name),t.innerHTML=`<i style="background:${n.sw}"></i>`,t.onclick=()=>{let e=Lt.d.frame;Lt.d.frame=n.id,Gi(Lt)||(Lt.d.frame=e,Lt.refresh(),Be("С этой рамой портрет здесь не помещается.")),rc(),Le(),fe()},gt("frames").append(t)}for(let n of gt("ratios").children)n.onclick=()=>{let t=Lt.d.ar;Lt.d.ar=n.dataset.id,Gi(Lt)||(Lt.d.ar=t,Lt.refresh(),Be("Так портрет здесь не помещается. Уменьшите его.")),sc(),rc(),Le(),fe()};gt("pTitle").oninput=n=>{Lt.d.title=n.target.value.slice(0,60),Lt.refresh(),Le(),fe()};gt("pSub").oninput=n=>{Lt.d.sub=n.target.value.slice(0,80),Lt.refresh(),Le(),fe()};gt("size").oninput=n=>ic(+n.target.value);gt("shift").oninput=n=>{Lt.d.shift=+n.target.value,Lt.refresh(),Le(),fe()};var Zu=null,oc=n=>{Zu=n,gt("file").value="",gt("file").multiple=!n,gt("file").click()};gt("pick").onclick=()=>oc(Lt);gt("addBtn").onclick=()=>oc(null);gt("file").onchange=n=>Jo(n.target.files,Zu);gt("done").onclick=()=>pn(null);function $u(n){let t={...n.d},e=n.src;Yo(n),Le(),Be("Портрет убран.",6e3,"Вернуть",()=>{let i=di(t);e&&i.setImage(e),Gi(i),Wi(!0),pn(i),Le()})}gt("del").onclick=()=>$u(Lt);gt("editBtn").onclick=()=>Wi(!Ye);gt("sit").onclick=Wu;function Ju(){gt("lx").value=dn.x,gt("ly").value=dn.y,gt("lf").checked=dn.flip,gt("lxo").textContent=Math.round(dn.x*100)+"%",gt("lyo").textContent=Math.round(dn.y*100)+"%"}function jo(n){Object.assign(dn,n),Ju();try{localStorage.setItem("hoichikov4_dom_look",JSON.stringify(dn))}catch{}}gt("lx").oninput=n=>jo({x:+n.target.value});gt("ly").oninput=n=>jo({y:+n.target.value});gt("lf").onchange=n=>jo({flip:n.target.checked});gt("lr").onclick=()=>jo(Xu);Ju();gt("setBtn").onclick=()=>{let n=!gt("look").hidden;In(),gt("look").hidden=n,gt("setBtn").setAttribute("aria-expanded",!n)};gt("fileBtn").onclick=()=>{let n=gt("menu"),t=n.hidden;In(),n.hidden=!t,gt("fileBtn").setAttribute("aria-expanded",!n.hidden)};gt("mSave").onclick=()=>{In();let n={format:"hoichikov4-dom",version:1,items:ce.map(i=>({...i.d,image:i.d.img?mr.get(i.d.id):void 0}))},t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));t.href=e,t.download="dom-portrety.json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e4)};gt("mOpen").onclick=()=>{In(),gt("json").value="",gt("json").click()};gt("json").onchange=async n=>{let t=n.target.files[0];if(t)try{let e=JSON.parse(await t.text());if(e?.format!=="hoichikov4-dom"||!Array.isArray(e.items))throw 0;let i=ac();await cc(e.items.slice(0,120),s=>s.image),Be("Расстановка открыта.",7e3,"Вернуть прежнюю",()=>lc(i))}catch{Be("Файл не подошёл. Нужен файл, который сохранила эта страница.")}};gt("mReset").onclick=async()=>{if(ki)return In(),pr();In();let n=ac();Ku(),Be("Развеска как в начале.",7e3,"Вернуть портреты",()=>lc(n))};gt("mClear").onclick=()=>{In();let n=ac();xr(),Le(),Be("Стены пустые.",7e3,"Вернуть портреты",()=>lc(n))};var Ku=()=>{let n=gt("preset"),t=n?JSON.parse(n.textContent):ql();if(n)return cc(t,e=>e.image);xr(),t.forEach(e=>di({...e,id:Rs()})),Le()},ac=()=>ce.map(n=>({d:{...n.d},src:n.src}));function xr(){for(pn(null);ce.length;)Yo(ce[0])}function lc(n){xr();for(let{d:t,src:e}of n){let i=di(t);e&&(i.setImage(e),i.refresh())}Le()}async function cc(n,t){let e=[];for(let i of n){let s=Bu(i);if(!s)continue;let r=null,o=s.img&&await t(i);if(typeof o=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(o))try{r=gr(await $o(o),1280)}catch{}s.img=!!r,s.k=r?Rs():void 0,e.push({d:s,c:r,s:o})}xr();for(let{d:i,c:s,s:r}of e){let o=di(i);s&&(o.setImage(s),zu(i.id,r.length<16e5?r:s.toDataURL("image/jpeg",.9))),o.refresh()}for(let i of ce)Gi(i);Le()}async function pr(){let n=null;try{n=await Auth.rpc("dom_get")}catch{return Be("Портреты не загрузились. Проверьте интернет и обновите страницу.",8e3),!1}xr(),Zl=n?.rev||0,qo.clear();let t=n?n.items:Qe?ql():[];for(let e of t){let i=Bu(e);if(!i||!Qe&&!i.img)continue;let s=di(i);i.img&&(qo.add(i.k),Auth.rpc("dom_image",{p_key:i.k}).then(async r=>{if(!/^data:image\/(jpeg|png|webp);base64,/.test(r||""))return;let o=gr(await $o(r),1280);mr.set(i.id,r),s.d.k===i.k&&ce.includes(s)&&(s.setImage(o),s.refresh(),fe())}).catch(()=>{}))}for(let e of ce)Gi(e);return Zo=!1,gt("pubBtn").hidden=!0,fe(),!0}async function ju(){let n=gt("pubBtn");n.disabled=!0,n.textContent="Сохраняю…";try{for(let i of ce)if(i.d.img&&!qo.has(i.d.k)){let s=mr.get(i.d.id);for(let r=1280;s&&s.length>11e5&&r>500;r-=200)s=gr(i.src,r).toDataURL("image/jpeg",.84);await Auth.rpc("dom_image_put",{p_token:Auth.token,p_key:i.d.k,p_data:s}),qo.add(i.d.k)}let t=ce.map(({d:i})=>({wall:i.wall,u:i.u,v:i.v,w:i.w,ar:i.ar,frame:i.frame,title:i.title,sub:i.sub,shift:i.shift,ph:i.ph,img:i.img,k:i.img?i.k:void 0})),e=await Auth.rpc("dom_save",{p_token:Auth.token,p_items:t,p_rev:Zl});e.conflict?Be("На сайте уже новая расстановка с другого устройства.",12e3,"Загрузить её",pr):(Zl=e.rev,Zo=!1,n.hidden=!0,Be("Сохранено. Теперь это видят все посетители."))}catch(t){Be("Не сохранилось: "+String(t.message||t).slice(0,120),8e3)}n.disabled=!1,n.textContent="Сохранить на сайте"}gt("pubBtn").onclick=ju;function Nu(){Qe=!!(window.Auth&&Auth.isOwner),gt("editBtn").hidden=gt("fileBtn").hidden=!Qe,Qe||(Wi(!1),In())}ki&&(gt("home").hidden=!1,gt("editBtn").hidden=gt("fileBtn").hidden=!0,gt("mReset").textContent="Вернуть как на сайте",addEventListener("beforeunload",n=>{Zo&&Qe&&n.preventDefault()}));var Qu=gt("plan");for(let n of Qu.querySelectorAll("[data-room]"))n.onclick=()=>ur(n.dataset.room),n.onkeydown=t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),ur(n.dataset.room))};gt("enter").onclick=()=>ur("hall");var Ou="",Ql=null;function K_(){let n=fn(Ut.x,Ut.z);if(n!==Ou){Ou=n,gt("where").textContent=n==="yard"?Hl.name:ui[n].name;for(let s of Qu.querySelectorAll("[data-room]"))s.classList.toggle("on",s.dataset.room===n);n!=="yard"&&Hi()}gt("dot").setAttribute("transform",`translate(${Ps(Ut.x,-32,32)} ${Ps(Ut.z,-14,14)}) rotate(${-Ut.yaw*180/Math.PI})`);let t=!Ye&&Bi(Yn/2,Zn/2).hit,e=t&&t.t<5.5&&(t.p.d.title||t.p.d.sub||!t.p.d.img)?t.p:null;e!==Ql&&(Ql=e,gt("cap").hidden=!e,e&&(gt("capT").textContent=e.d.title||(e.d.img?"":"Пустая рама"),gt("capS").textContent=e.d.sub,gt("hang").hidden=e.d.img||!Qe));let i=ze?null:nc();if(i!==Pu||Iu!==ze){Pu=i,Iu=ze;let s=gt("sit");s.hidden=!(i||ze),s.textContent=ze?"Встать":"Сесть"}}gt("hang").onclick=()=>{let n=Ql;n&&(Wi(!0),pn(n),oc(n))};addEventListener("resize",fr);Ae.addEventListener("webglcontextlost",n=>n.preventDefault());Ae.addEventListener("webglcontextrestored",()=>{Sn.shadowMap.needsUpdate=!0,fe()});gt("hint").querySelector("p").textContent=$n?"Джойстик слева: идти. Палец по экрану: смотреть. На стулья можно сесть.":"W A S D: идти. Мышь: смотреть. F: сесть или встать. Нажмите на портрет, чтобы подойти.";(async()=>{if(ki){if(fr(),requestAnimationFrame(jl),!window.Auth)return;await Auth.ready,Nu(),await pr();let t=Qe;Auth.onChange(()=>{Nu(),t!==Qe&&(t=Qe,pr())});return}let n=null;try{n=await cr.get("layout")}catch{}if(Array.isArray(n))for(let t of n){if(!bn(t.wall))continue;let e=di(t);Gi(e),t.img&&cr.get("img:"+t.id).then(async i=>{if(!i)throw 0;mr.set(t.id,i),e.setImage(gr(await $o(i),1280)),e.refresh(),fe()}).catch(()=>{t.img=!1,fe()})}else await Ku();fr(),requestAnimationFrame(jl)})();location.hash==="#test"&&(window.DOM3D={me:Ut,list:ce,scene:Ln,cam:me,renderer:Sn,teleport:ur,setEdit:Wi,select:pn,focus:hr,useFiles:Jo,pick:Bi,fit:Oi,walls:Xn,dirty:fe,get sel(){return Lt},load:cc,layout:Fu,keys:_r,joy:zi,seats:zo,near:nc,sit:Hu,stand:Ko,look:dn,zones:$l,lamps:Jl,get seat(){return ze},get eye(){return lr},siteLoad:pr,publish:ju,get canEdit(){return Qe}});})();
