import"./chunk-EK7ODJWE.js";var Dc=1,Go=2,mn=3,Un=0,At=1,Vo=2;var Kn=100;var Ha=204,Ga=205;var Nc=0,Ah=1,Rh=2,Pn=0,Ch=1,Lh=2,Ph=3,Ih=4,Uh=5,Dh=6;var Oc=300,Bi=301,zi=302,Va=303,ka=304,Ws=306,Wa=1e3,_n=1001,Xa=1002,Tt=1003,hl=1004;var sa=1005;var Jt=1006,Nh=1007;var ps=1008;var ti=1009;var ko=1012,Fc=1013,Cn=1014,Ln=1015,mr=1016,Bc=1017,zc=1018,ni=1020;var tn=1023;var ii=1026,Hi=1027;var Hc=1029;var Gc=1031,Vc=1033,aa=33776,oa=33777,la=33778,ca=33779,ul=35840,dl=35841,pl=35842,fl=35843,kc=36196,ml=37492,gl=37496,_l=37808,vl=37809,xl=37810,yl=37811,Ml=37812,Sl=37813,bl=37814,Tl=37815,El=37816,wl=37817,Al=37818,Rl=37819,Cl=37820,Ll=37821,ha=36492,Pl=36494,Il=36495;var Ul=36284,Dl=36285,Nl=36286;var fs=2300,ms=2301,ua=2302,Ol=2400,Fl=2401,Bl=2402;var Wc=3e3,ri=3001;var nn="",dt="srgb",vn="srgb-linear",Wo="display-p3",Xs="display-p3-linear",gs="linear",qe="srgb",_s="rec709",vs="p3";var _i=7680;var zl=35044;var Hl="300 es",ja=1035,Gi=2e3,xs=2001,Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gl=1234567,Ni=Math.PI/180,gr=180/Math.PI;function hi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(_t[255&r]+_t[r>>8&255]+_t[r>>16&255]+_t[r>>24&255]+"-"+_t[255&e]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[63&t|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[255&n]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function qa(r,e){return(r%e+e)%e}function cr(r,e,t){return(1-t)*r+t*e}function Ya(r){return(r&r-1)==0&&r!==0}function ys(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ui(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function St(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var yt={DEG2RAD:Ni,RAD2DEG:gr,generateUUID:hi,clamp:ht,euclideanModulo:qa,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:cr,damp:function(r,e,t,n){return cr(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(qa(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Gl=r);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Ni},radToDeg:function(r){return r*gr},isPowerOfTwo:Ya,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:ys,setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,l=s(t/2),c=a(t/2),o=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(l*h,c*d,c*u,l*o);break;case"YZY":r.set(c*u,l*h,c*d,l*o);break;case"ZXZ":r.set(c*d,c*u,l*h,l*o);break;case"XZX":r.set(l*h,c*m,c*p,l*o);break;case"YXY":r.set(c*p,l*h,c*m,l*o);break;case"ZYZ":r.set(c*m,c*p,l*h,l*o);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:St,denormalize:Ui},le=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class r{constructor(e,t,n,i,s,a,l,c,o){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,o)}set(e,t,n,i,s,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],v=i[0],f=i[3],x=i[6],g=i[1],_=i[4],b=i[7],I=i[2],w=i[5],R=i[8];return s[0]=a*v+l*g+c*I,s[3]=a*f+l*_+c*w,s[6]=a*x+l*b+c*R,s[1]=o*v+h*g+d*I,s[4]=o*f+h*_+d*w,s[7]=o*x+h*b+d*R,s[2]=u*v+p*g+m*I,s[5]=u*f+p*_+m*w,s[8]=u*x+p*b+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*s*h+n*l*c+i*s*o-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],d=h*a-l*o,u=l*c-h*s,p=o*s-a*c,m=t*d+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(i*o-h*n)*v,e[2]=(l*n-i*a)*v,e[3]=u*v,e[4]=(h*t-i*c)*v,e[5]=(i*s-l*t)*v,e[6]=p*v,e[7]=(n*c-o*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,l){let c=Math.cos(s),o=Math.sin(s);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-i*o,i*c,-i*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(da.makeScale(e,t)),this}rotate(e){return this.premultiply(da.makeRotation(-e)),this}translate(e,t){return this.premultiply(da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},da=new Re;function Xc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ms(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Oh(){let r=Ms("canvas");return r.style.display="block",r}var Vl={};function hr(r){r in Vl||(Vl[r]=!0,console.warn(r))}var kl=new Re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wl=new Re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Br={[vn]:{transfer:gs,primaries:_s,toReference:r=>r,fromReference:r=>r},[dt]:{transfer:qe,primaries:_s,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Xs]:{transfer:gs,primaries:vs,toReference:r=>r.applyMatrix3(Wl),fromReference:r=>r.applyMatrix3(kl)},[Wo]:{transfer:qe,primaries:vs,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Wl),fromReference:r=>r.applyMatrix3(kl).convertLinearToSRGB()}},Fh=new Set([vn,Xs]),ke={enabled:!0,_workingColorSpace:vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Fh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Br[e].toReference;return(0,Br[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Br[r].primaries},getTransfer:function(r){return r===nn?gs:Br[r].transfer}};function Oi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function pa(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var vi,Ss=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vi===void 0&&(vi=Ms("canvas")),vi.width=e.width,vi.height=e.height;let n=vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Oi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Oi(t[n]/255)):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bh=0,bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=hi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(fa(i[a].image)):s.push(fa(i[a]))}else s=fa(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function fa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ss.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zh=0,Kt=class r extends Dn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,l=1023,c=1009,o=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=hi(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ri?dt:nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?ri:Wc}set encoding(e){hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ri?dt:nn}};Kt.DEFAULT_IMAGE=null,Kt.DEFAULT_MAPPING=Oc,Kt.DEFAULT_ANISOTROPY=1;var it=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,o=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],v=c[2],f=c[6],x=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+f)<.1&&Math.abs(o+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(o+1)/2,b=(p+1)/2,I=(x+1)/2,w=(h+u)/4,R=(d+v)/4,F=(m+f)/4;return _>b&&_>I?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=w/n,s=R/n):b>I?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=w/i,s=F/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=R/s,i=F/s),this.set(n,i,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(d-v)/g,this.z=(u-h)/g,this.w=Math.acos((o+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends Dn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(hr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ri?dt:nn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new bs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ja=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,l){let c=n[i+0],o=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],p=s[a+1],m=s[a+2],v=s[a+3];if(l===0)return e[t+0]=c,e[t+1]=o,e[t+2]=h,void(e[t+3]=d);if(l===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(d!==v||c!==u||o!==p||h!==m){let f=1-l,x=c*u+o*p+h*m+d*v,g=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let I=Math.sqrt(_),w=Math.atan2(I,x*g);f=Math.sin(f*w)/I,l=Math.sin(l*w)/I}let b=l*g;if(c=c*f+u*b,o=o*f+p*b,h=h*f+m*b,d=d*f+v*b,f===1-l){let I=1/Math.sqrt(c*c+o*o+h*h+d*d);c*=I,o*=I,h*=I,d*=I}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let l=n[i],c=n[i+1],o=n[i+2],h=n[i+3],d=s[a],u=s[a+1],p=s[a+2],m=s[a+3];return e[t]=l*m+h*d+c*p-o*u,e[t+1]=c*m+h*u+o*d-l*p,e[t+2]=o*m+h*p+l*u-c*d,e[t+3]=h*m-l*d-c*u-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(i/2),d=l(s/2),u=c(n/2),p=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=u*h*d+o*p*m,this._y=o*p*d-u*h*m,this._z=o*h*m+u*p*d,this._w=o*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+o*p*m,this._y=o*p*d-u*h*m,this._z=o*h*m-u*p*d,this._w=o*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-o*p*m,this._y=o*p*d+u*h*m,this._z=o*h*m+u*p*d,this._w=o*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-o*p*m,this._y=o*p*d+u*h*m,this._z=o*h*m-u*p*d,this._w=o*h*d+u*p*m;break;case"YZX":this._x=u*h*d+o*p*m,this._y=o*p*d+u*h*m,this._z=o*h*m-u*p*d,this._w=o*h*d-u*p*m;break;case"XZY":this._x=u*h*d-o*p*m,this._y=o*p*d-u*h*m,this._z=o*h*m+u*p*d,this._w=o*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],d=t[10],u=n+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-o)*p,this._z=(a-i)*p}else if(n>l&&n>d){let p=2*Math.sqrt(1+n-l-d);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+o)/p}else if(l>d){let p=2*Math.sqrt(1+l-n-d);this._w=(s-o)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-l);this._w=(a-i)/p,this._x=(s+o)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+i*o-s*c,this._y=i*h+a*c+s*l-n*o,this._z=s*h+a*o+n*c-i*l,this._w=a*h-n*l-i*c-s*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,l=a*e._w+n*e._x+i*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-l*l;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let o=Math.sqrt(c),h=Math.atan2(o,l),d=Math.sin((1-t)*h)/o,u=Math.sin(t*h)/o;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*i-l*n),h=2*(l*t-s*i),d=2*(s*n-a*t);return this.x=t+c*o+a*d-l*h,this.y=n+c*h+l*o-s*d,this.z=i+c*d+s*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=i*c-s*l,this.y=s*a-n*c,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new P,Xl=new rn,Pt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,qt):qt.fromBufferAttribute(s,a),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),Hr.subVectors(this.max,rr),xi.subVectors(e.a,rr),yi.subVectors(e.b,rr),Mi.subVectors(e.c,rr),Tn.subVectors(yi,xi),En.subVectors(Mi,yi),jn.subVectors(xi,Mi);let t=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-jn.z,jn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,jn.z,0,-jn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-jn.y,jn.x,0];return!!ga(t,xi,yi,Mi,Hr)&&(t=[1,0,0,0,1,0,0,0,1],!!ga(t,xi,yi,Mi,Hr)&&(Gr.crossVectors(Tn,En),t=[Gr.x,Gr.y,Gr.z],ga(t,xi,yi,Mi,Hr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(qt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hn=[new P,new P,new P,new P,new P,new P,new P,new P],qt=new P,zr=new Pt,xi=new P,yi=new P,Mi=new P,Tn=new P,En=new P,jn=new P,rr=new P,Hr=new P,Gr=new P,qn=new P;function ga(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){qn.fromArray(r,s);let l=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),c=e.dot(qn),o=t.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var Hh=new Pt,sr=new P,_a=new P,sn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(_a)),this.expandByPoint(sr.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},un=new P,va=new P,Vr=new P,wn=new P,xa=new P,kr=new P,ya=new P,si=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(un.copy(this.origin).addScaledVector(this.direction,t),un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){va.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),wn.copy(this.origin).sub(va);let s=.5*e.distanceTo(t),a=-this.direction.dot(Vr),l=wn.dot(this.direction),c=-wn.dot(Vr),o=wn.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*c-l,u=a*l-c,m=s*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*l)+u*(a*d+u+2*c)+o}else u=s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+o;else u=-s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+o;else u<=-m?(d=Math.max(0,-(-a*s+l)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+o):u<=m?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+o):(d=Math.max(0,-(a*s+l)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+o);else u=a>0?-s:s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(va).addScaledVector(Vr,u),p}intersectSphere(e,t){un.subVectors(e.center,this.origin);let n=un.dot(this.direction),i=un.dot(un)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,l,c,o=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return o>=0?(n=(e.min.x-u.x)*o,i=(e.max.x-u.x)*o):(n=(e.max.x-u.x)*o,i=(e.min.x-u.x)*o),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(l=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||l>i?null:((l>n||n!=n)&&(n=l),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,un)!==null}intersectTriangle(e,t,n,i,s){xa.subVectors(t,e),kr.subVectors(n,e),ya.crossVectors(xa,kr);let a,l=this.direction.dot(ya);if(l>0){if(i)return null;a=1}else{if(!(l<0))return null;a=-1,l=-l}wn.subVectors(this.origin,e);let c=a*this.direction.dot(kr.crossVectors(wn,kr));if(c<0)return null;let o=a*this.direction.dot(xa.cross(wn));if(o<0||c+o>l)return null;let h=-a*wn.dot(ya);return h<0?null:this.at(h/l,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class r{constructor(e,t,n,i,s,a,l,c,o,h,d,u,p,m,v,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,o,h,d,u,p,m,v,f)}set(e,t,n,i,s,a,l,c,o,h,d,u,p,m,v,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=l,x[13]=c,x[2]=o,x[6]=h,x[10]=d,x[14]=u,x[3]=p,x[7]=m,x[11]=v,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Si.setFromMatrixColumn(e,0).length(),s=1/Si.setFromMatrixColumn(e,1).length(),a=1/Si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(i),o=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,m=l*h,v=l*d;t[0]=c*h,t[4]=-c*d,t[8]=o,t[1]=p+m*o,t[5]=u-v*o,t[9]=-l*c,t[2]=v-u*o,t[6]=m+p*o,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=o*h,v=o*d;t[0]=u+v*l,t[4]=m*l-p,t[8]=a*o,t[1]=a*d,t[5]=a*h,t[9]=-l,t[2]=p*l-m,t[6]=v+u*l,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=o*h,v=o*d;t[0]=u-v*l,t[4]=-a*d,t[8]=m+p*l,t[1]=p+m*l,t[5]=a*h,t[9]=v-u*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=l*h,v=l*d;t[0]=c*h,t[4]=m*o-p,t[8]=u*o+v,t[1]=c*d,t[5]=v*o+u,t[9]=p*o-m,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*o,m=l*c,v=l*o;t[0]=c*h,t[4]=v-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=p*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*c,p=a*o,m=l*c,v=l*o;t[0]=c*h,t[4]=-d,t[8]=o*h,t[1]=u*d+v,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=l*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gh,e,Vh)}lookAt(e,t,n){let i=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),An.crossVectors(n,Rt),An.lengthSq()===0&&(Math.abs(n.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),An.crossVectors(n,Rt)),An.normalize(),Wr.crossVectors(Rt,An),i[0]=An.x,i[4]=Wr.x,i[8]=Rt.x,i[1]=An.y,i[5]=Wr.y,i[9]=Rt.y,i[2]=An.z,i[6]=Wr.z,i[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],v=n[6],f=n[10],x=n[14],g=n[3],_=n[7],b=n[11],I=n[15],w=i[0],R=i[4],F=i[8],T=i[12],N=i[1],B=i[5],A=i[9],H=i[13],G=i[2],Z=i[6],ae=i[10],J=i[14],ee=i[3],ie=i[7],W=i[11],$=i[15];return s[0]=a*w+l*N+c*G+o*ee,s[4]=a*R+l*B+c*Z+o*ie,s[8]=a*F+l*A+c*ae+o*W,s[12]=a*T+l*H+c*J+o*$,s[1]=h*w+d*N+u*G+p*ee,s[5]=h*R+d*B+u*Z+p*ie,s[9]=h*F+d*A+u*ae+p*W,s[13]=h*T+d*H+u*J+p*$,s[2]=m*w+v*N+f*G+x*ee,s[6]=m*R+v*B+f*Z+x*ie,s[10]=m*F+v*A+f*ae+x*W,s[14]=m*T+v*H+f*J+x*$,s[3]=g*w+_*N+b*G+I*ee,s[7]=g*R+_*B+b*Z+I*ie,s[11]=g*F+_*A+b*ae+I*W,s[15]=g*T+_*H+b*J+I*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*c*d-i*o*d-s*l*u+n*o*u+i*l*p-n*c*p)+e[7]*(+t*c*p-t*o*u+s*a*u-i*a*p+i*o*h-s*c*h)+e[11]*(+t*o*d-t*l*p-s*a*d+n*a*p+s*l*h-n*o*h)+e[15]*(-i*l*h-t*c*d+t*l*u+i*a*d-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],v=e[13],f=e[14],x=e[15],g=d*f*o-v*u*o+v*c*p-l*f*p-d*c*x+l*u*x,_=m*u*o-h*f*o-m*c*p+a*f*p+h*c*x-a*u*x,b=h*v*o-m*d*o+m*l*p-a*v*p-h*l*x+a*d*x,I=m*d*c-h*v*c-m*l*u+a*v*u+h*l*f-a*d*f,w=t*g+n*_+i*b+s*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=g*R,e[1]=(v*u*s-d*f*s-v*i*p+n*f*p+d*i*x-n*u*x)*R,e[2]=(l*f*s-v*c*s+v*i*o-n*f*o-l*i*x+n*c*x)*R,e[3]=(d*c*s-l*u*s-d*i*o+n*u*o+l*i*p-n*c*p)*R,e[4]=_*R,e[5]=(h*f*s-m*u*s+m*i*p-t*f*p-h*i*x+t*u*x)*R,e[6]=(m*c*s-a*f*s-m*i*o+t*f*o+a*i*x-t*c*x)*R,e[7]=(a*u*s-h*c*s+h*i*o-t*u*o-a*i*p+t*c*p)*R,e[8]=b*R,e[9]=(m*d*s-h*v*s-m*n*p+t*v*p+h*n*x-t*d*x)*R,e[10]=(a*v*s-m*l*s+m*n*o-t*v*o-a*n*x+t*l*x)*R,e[11]=(h*l*s-a*d*s-h*n*o+t*d*o+a*n*p-t*l*p)*R,e[12]=I*R,e[13]=(h*v*i-m*d*i+m*n*u-t*v*u-h*n*f+t*d*f)*R,e[14]=(m*l*i-a*v*i-m*n*c+t*v*c+a*n*f-t*l*f)*R,e[15]=(a*d*i-h*l*i+h*n*c-t*d*c-a*n*u+t*l*u)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,l=e.y,c=e.z,o=s*a,h=s*l;return this.set(o*a+n,o*l-i*c,o*c+i*l,0,o*l+i*c,h*l+n,h*c-i*a,0,o*c-i*l,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,o=s+s,h=a+a,d=l+l,u=s*o,p=s*h,m=s*d,v=a*h,f=a*d,x=l*d,g=c*o,_=c*h,b=c*d,I=n.x,w=n.y,R=n.z;return i[0]=(1-(v+x))*I,i[1]=(p+b)*I,i[2]=(m-_)*I,i[3]=0,i[4]=(p-b)*w,i[5]=(1-(u+x))*w,i[6]=(f+g)*w,i[7]=0,i[8]=(m+_)*R,i[9]=(f-g)*R,i[10]=(1-(u+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Si.set(i[0],i[1],i[2]).length(),a=Si.set(i[4],i[5],i[6]).length(),l=Si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Yt.copy(this);let c=1/s,o=1/a,h=1/l;return Yt.elements[0]*=c,Yt.elements[1]*=c,Yt.elements[2]*=c,Yt.elements[4]*=o,Yt.elements[5]*=o,Yt.elements[6]*=o,Yt.elements[8]*=h,Yt.elements[9]*=h,Yt.elements[10]*=h,t.setFromRotationMatrix(Yt),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,a,l=2e3){let c=this.elements,o=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,m;if(l===Gi)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(l!==xs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);p=-a/(a-s),m=-a*s/(a-s)}return c[0]=o,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,l=2e3){let c=this.elements,o=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*o,p=(n+i)*h,m,v;if(l===Gi)m=(a+s)*d,v=-2*d;else{if(l!==xs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);m=s*d,v=-1*d}return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Si=new P,Yt=new Le,Gh=new P(0,0,0),Vh=new P(1,1,1),An=new P,Wr=new P,Rt=new P,jl=new Le,ql=new rn,Es=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],l=i[8],c=i[1],o=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ql.setFromEuler(this),this.setFromQuaternion(ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},kh=0,Yl=new P,bi=new rn,dn=new Le,Xr=new P,ar=new P,Wh=new P,Xh=new rn,Zl=new P(1,0,0),Jl=new P(0,1,0),Kl=new P(0,0,1),jh={type:"added"},qh={type:"removed"},Et=class r extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Es,n=new rn,i=new P(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new Re}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(Zl,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zl,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(ar,Xr,this.up):dn.lookAt(Xr,ar,this.up),this.quaternion.setFromRotationMatrix(dn),i&&(dn.extractRotation(i.matrixWorld),bi.setFromRotationMatrix(dn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,Wh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let l=i[s];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let d=c[o];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(s(e.materials,this.material[c]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];i.animations.push(s(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Et.DEFAULT_UP=new P(0,1,0),Et.DEFAULT_MATRIX_AUTO_UPDATE=!0,Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=new P,pn=new P,Ma=new P,fn=new P,Ti=new P,Ei=new P,$l=new P,Sa=new P,ba=new P,Ta=new P,jr=!1,ei=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zt.subVectors(e,t),i.cross(Zt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Zt.subVectors(i,t),pn.subVectors(n,t),Ma.subVectors(e,t);let a=Zt.dot(Zt),l=Zt.dot(pn),c=Zt.dot(Ma),o=pn.dot(pn),h=pn.dot(Ma),d=a*o-l*l;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(o*c-l*h)*u,m=(a*h-l*c)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,fn)!==null&&fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getUV(e,t,n,i,s,a,l,c){return jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jr=!0),this.getInterpolation(e,t,n,i,s,a,l,c)}static getInterpolation(e,t,n,i,s,a,l,c){return this.getBarycoord(e,t,n,i,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,fn.x),c.addScaledVector(a,fn.y),c.addScaledVector(l,fn.z),c)}static isFrontFacing(e,t,n,i){return Zt.subVectors(n,t),pn.subVectors(e,t),Zt.cross(pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zt.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),.5*Zt.cross(pn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,l;Ti.subVectors(i,n),Ei.subVectors(s,n),Sa.subVectors(e,n);let c=Ti.dot(Sa),o=Ei.dot(Sa);if(c<=0&&o<=0)return t.copy(n);ba.subVectors(e,i);let h=Ti.dot(ba),d=Ei.dot(ba);if(h>=0&&d<=h)return t.copy(i);let u=c*d-h*o;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ti,a);Ta.subVectors(e,s);let p=Ti.dot(Ta),m=Ei.dot(Ta);if(m>=0&&p<=m)return t.copy(s);let v=p*o-c*m;if(v<=0&&o>=0&&m<=0)return l=o/(o-m),t.copy(n).addScaledVector(Ei,l);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return $l.subVectors(s,i),l=(d-h)/(d-h+(p-m)),t.copy(i).addScaledVector($l,l);let x=1/(f+v+u);return a=v*x,l=u*x,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Ea(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ke.workingColorSpace){if(e=qa(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ea(a,s,e+1/3),this.g=Ea(a,s,e),this.b=Ea(a,s,e-1/3)}return ke.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return ke.fromWorkingColorSpace(vt.copy(this),e),65536*Math.round(ht(255*vt.r,0,255))+256*Math.round(ht(255*vt.g,0,255))+Math.round(ht(255*vt.b,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.fromWorkingColorSpace(vt.copy(this),t);let n=vt.r,i=vt.g,s=vt.b,a=Math.max(n,i,s),l=Math.min(n,i,s),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let d=a-l;switch(o=h<=.5?d/(a+l):d/(2-a-l),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=ke.workingColorSpace){return ke.fromWorkingColorSpace(vt.copy(this),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=dt){ke.fromWorkingColorSpace(vt.copy(this),e);let t=vt.r,n=vt.g,i=vt.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(qr);let n=cr(Rn.h,qr.h,t),i=cr(Rn.s,qr.s,t),s=cr(Rn.l,qr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vt=new Ce;Ce.NAMES=jc;var Yh=0,Nn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=1,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Ga,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cp=Zh();function Zh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):o<-14?(n[c]=1024>>-o-14,n[256|c]=1024>>-o-14|32768,i[c]=-o-1,i[256|c]=-o-1):o<=15?(n[c]=o+15<<10,n[256|c]=o+15<<10|32768,i[c]=13,i[256|c]=13):o<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(8388608&o)==0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,s[c]=o|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:l}}var nt=new P,Yr=new le,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nt.fromBufferAttribute(this,t),nt.applyMatrix3(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nt.fromBufferAttribute(this,t),nt.applyMatrix4(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nt.fromBufferAttribute(this,t),nt.applyNormalMatrix(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nt.fromBufferAttribute(this,t),nt.transformDirection(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}};var ws=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xe=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Jh=0,Ft=new Le,wa=new Et,wi=new P,Ct=new Pt,or=new Pt,ct=new P,Je=class r extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xc(e)?As:ws)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Re().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ft.makeRotationFromQuaternion(e),this.applyMatrix4(Ft),this}rotateX(e){return Ft.makeRotationX(e),this.applyMatrix4(Ft),this}rotateY(e){return Ft.makeRotationY(e),this.applyMatrix4(Ft),this}rotateZ(e){return Ft.makeRotationZ(e),this.applyMatrix4(Ft),this}translate(e,t,n){return Ft.makeTranslation(e,t,n),this.applyMatrix4(Ft),this}scale(e,t,n){return Ft.makeScale(e,t,n),this.applyMatrix4(Ft),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new xe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ct.setFromBufferAttribute(s),this.morphTargetsRelative?(ct.addVectors(this.boundingBox.min,Ct.min),this.boundingBox.expandByPoint(ct),ct.addVectors(this.boundingBox.max,Ct.max),this.boundingBox.expandByPoint(ct)):(this.boundingBox.expandByPoint(Ct.min),this.boundingBox.expandByPoint(Ct.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(Ct.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];or.setFromBufferAttribute(l),this.morphTargetsRelative?(ct.addVectors(Ct.min,or.min),Ct.expandByPoint(ct),ct.addVectors(Ct.max,or.max),Ct.expandByPoint(ct)):(Ct.expandByPoint(or.min),Ct.expandByPoint(or.max))}Ct.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)ct.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ct));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)ct.fromBufferAttribute(l,o),c&&(wi.fromBufferAttribute(e,o),ct.add(wi)),i=Math.max(i,n.distanceToSquared(ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,l=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,o=[],h=[];for(let N=0;N<l;N++)o[N]=new P,h[N]=new P;let d=new P,u=new P,p=new P,m=new le,v=new le,f=new le,x=new P,g=new P;function _(N,B,A){d.fromArray(i,3*N),u.fromArray(i,3*B),p.fromArray(i,3*A),m.fromArray(a,2*N),v.fromArray(a,2*B),f.fromArray(a,2*A),u.sub(d),p.sub(d),v.sub(m),f.sub(m);let H=1/(v.x*f.y-f.x*v.y);isFinite(H)&&(x.copy(u).multiplyScalar(f.y).addScaledVector(p,-v.y).multiplyScalar(H),g.copy(p).multiplyScalar(v.x).addScaledVector(u,-f.x).multiplyScalar(H),o[N].add(x),o[B].add(x),o[A].add(x),h[N].add(g),h[B].add(g),h[A].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let N=0,B=b.length;N<B;++N){let A=b[N],H=A.start;for(let G=H,Z=H+A.count;G<Z;G+=3)_(n[G+0],n[G+1],n[G+2])}let I=new P,w=new P,R=new P,F=new P;function T(N){R.fromArray(s,3*N),F.copy(R);let B=o[N];I.copy(B),I.sub(R.multiplyScalar(R.dot(B))).normalize(),w.crossVectors(F,B);let A=w.dot(h[N])<0?-1:1;c[4*N]=I.x,c[4*N+1]=I.y,c[4*N+2]=I.z,c[4*N+3]=A}for(let N=0,B=b.length;N<B;++N){let A=b[N],H=A.start;for(let G=H,Z=H+A.count;G<Z;G+=3)T(n[G+0]),T(n[G+1]),T(n[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new P,s=new P,a=new P,l=new P,c=new P,o=new P,h=new P,d=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),o.fromBufferAttribute(n,f),l.add(h),c.add(h),o.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,o.x,o.y,o.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ct.fromBufferAttribute(e,t),ct.normalize(),e.setXYZ(t,ct.x,ct.y,ct.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,d=l.normalized,u=new o.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){p=l.isInterleavedBufferAttribute?c[v]*l.data.stride+l.offset:c[v]*h;for(let x=0;x<h;x++)u[m++]=o[p++]}return new Bt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let l in i){let c=e(i[l],n);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let c=[],o=s[l];for(let h=0,d=o.length;h<d;h++){let u=e(o[h],n);c.push(u)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let d=0,u=o.length;d<u;d++){let p=o[d];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let o in i){let h=i[o];this.setAttribute(o,h.clone(t))}let s=e.morphAttributes;for(let o in s){let h=[],d=s[o];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let d=a[o];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ql=new Le,Yn=new si,Zr=new sn,ec=new P,Ai=new P,Ri=new P,Ci=new P,Aa=new P,Jr=new P,Kr=new le,$r=new le,Qr=new le,tc=new P,nc=new P,ic=new P,es=new P,ts=new P,Ve=class extends Et{constructor(e=new Je,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(s&&l){Jr.set(0,0,0);for(let c=0,o=s.length;c<o;c++){let h=l[c],d=s[c];h!==0&&(Aa.fromBufferAttribute(d,e),a?Jr.addScaledVector(Aa,h):Jr.addScaledVector(Aa.sub(t),h))}t.add(Jr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Yn.copy(e.ray).recast(e.near),Zr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Zr,ec)===null||Yn.origin.distanceToSquared(ec)>(e.far-e.near)**2))return;Ql.copy(s).invert(),Yn.copy(e.ray).applyMatrix4(Ql),n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Yn)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,o=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],x=a[f.materialIndex];for(let g=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));g<_;g+=3)i=ns(this,x,e,n,o,h,d,l.getX(g),l.getX(g+1),l.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);m<v;m+=3)i=ns(this,a,e,n,o,h,d,l.getX(m),l.getX(m+1),l.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],x=a[f.materialIndex];for(let g=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));g<_;g+=3)i=ns(this,x,e,n,o,h,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);m<v;m+=3)i=ns(this,a,e,n,o,h,d,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function ns(r,e,t,n,i,s,a,l,c,o){r.getVertexPosition(l,Ai),r.getVertexPosition(c,Ri),r.getVertexPosition(o,Ci);let h=(function(d,u,p,m,v,f,x,g){let _;if(_=u.side===At?m.intersectTriangle(x,f,v,!0,g):m.intersectTriangle(v,f,x,u.side===Un,g),_===null)return null;ts.copy(g),ts.applyMatrix4(d.matrixWorld);let b=p.ray.origin.distanceTo(ts);return b<p.near||b>p.far?null:{distance:b,point:ts.clone(),object:d}})(r,e,t,n,Ai,Ri,Ci,es);if(h){i&&(Kr.fromBufferAttribute(i,l),$r.fromBufferAttribute(i,c),Qr.fromBufferAttribute(i,o),h.uv=ei.getInterpolation(es,Ai,Ri,Ci,Kr,$r,Qr,new le)),s&&(Kr.fromBufferAttribute(s,l),$r.fromBufferAttribute(s,c),Qr.fromBufferAttribute(s,o),h.uv1=ei.getInterpolation(es,Ai,Ri,Ci,Kr,$r,Qr,new le),h.uv2=h.uv1),a&&(tc.fromBufferAttribute(a,l),nc.fromBufferAttribute(a,c),ic.fromBufferAttribute(a,o),h.normal=ei.getInterpolation(es,Ai,Ri,Ci,tc,nc,ic,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:o,normal:new P,materialIndex:0};ei.getNormal(Ai,Ri,Ci,d.normal),h.face=d}return h}var xt=class r extends Je{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],o=[],h=[],d=[],u=0,p=0;function m(v,f,x,g,_,b,I,w,R,F,T){let N=b/R,B=I/F,A=b/2,H=I/2,G=w/2,Z=R+1,ae=F+1,J=0,ee=0,ie=new P;for(let W=0;W<ae;W++){let $=W*B-H;for(let ue=0;ue<Z;ue++){let L=ue*N-A;ie[v]=L*g,ie[f]=$*_,ie[x]=G,o.push(ie.x,ie.y,ie.z),ie[v]=0,ie[f]=0,ie[x]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(ue/R),d.push(1-W/F),J+=1}}for(let W=0;W<F;W++)for(let $=0;$<R;$++){let ue=u+$+Z*W,L=u+$+Z*(W+1),C=u+($+1)+Z*(W+1),X=u+($+1)+Z*W;c.push(ue,L,X),c.push(L,C,X),ee+=6}l.addGroup(p,ee,T),p+=ee,u+=J}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function bt(r){let e={};for(let t=0;t<r.length;t++){let n=Vi(r[t]);for(let i in n)e[i]=n[i]}return e}function qc(r){return r.getRenderTarget()===null?r.outputColorSpace:ke.workingColorSpace}var Kh={clone:Vi,merge:bt},yn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Lt=class extends vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*gr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ni*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*gr*Math.atan(Math.tan(.5*Ni*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ni*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/o,i*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Ka=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lt(Li,1,e,t);i.layers=this.layers,this.add(i);let s=new Lt(Li,1,e,t);s.layers=this.layers,this.add(s);let a=new Lt(Li,1,e,t);a.layers=this.layers,this.add(a);let l=new Lt(Li,1,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Li,1,e,t);c.layers=this.layers,this.add(c);let o=new Lt(Li,1,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,l,c]=t;for(let o of t)this.remove(o);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==xs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,o,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,o),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Rs=class extends Kt{constructor(e,t,n,i,s,a,l,c,o,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Bi,n,i,s,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(hr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ri?dt:nn),this.texture=new Rs(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xt(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:0});s.uniforms.tEquirect.value=t;let a=new Ve(i,s),l=t.minFilter;return t.minFilter===ps&&(t.minFilter=Jt),new Ka(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ra=new P,$h=new P,Qh=new Re,gn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ra.subVectors(n,t).cross($h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ra),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qh.getNormalMatrix(e),i=this.coplanarPoint(Ra).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new sn,is=new P,ki=class{constructor(e=new gn,t=new gn,n=new gn,i=new gn,s=new gn,a=new gn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],l=i[2],c=i[3],o=i[4],h=i[5],d=i[6],u=i[7],p=i[8],m=i[9],v=i[10],f=i[11],x=i[12],g=i[13],_=i[14],b=i[15];if(n[0].setComponents(c-s,u-o,f-p,b-x).normalize(),n[1].setComponents(c+s,u+o,f+p,b+x).normalize(),n[2].setComponents(c+a,u+h,f+m,b+g).normalize(),n[3].setComponents(c-a,u-h,f-m,b-g).normalize(),n[4].setComponents(c-l,u-d,f-v,b-_).normalize(),t===Gi)n[5].setComponents(c+l,u+d,f+v,b+_).normalize();else{if(t!==xs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,d,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(is.x=i.normal.x>0?e.max.x:e.min.x,is.y=i.normal.y>0?e.max.y:e.min.y,is.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yc(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function eu(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let l=n.get(i);return void((!l||l.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(l,c){let o=l.array,h=l.usage,d=o.byteLength,u=r.createBuffer(),p;if(r.bindBuffer(c,u),r.bufferData(c,o,h),l.onUploadCallback(),o instanceof Float32Array)p=r.FLOAT;else if(o instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=r.SHORT;else if(o instanceof Uint32Array)p=r.UNSIGNED_INT;else if(o instanceof Int32Array)p=r.INT;else if(o instanceof Int8Array)p=r.BYTE;else if(o instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);p=r.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,c,o){let h=c.array,d=c._updateRange,u=c.updateRanges;if(r.bindBuffer(o,l),d.count===-1&&u.length===0&&r.bufferSubData(o,0,h),u.length!==0){for(let p=0,m=u.length;p<m;p++){let v=u[p];t?r.bufferSubData(o,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):r.bufferSubData(o,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}c.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(o,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(o,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var Wi=class r extends Je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,l=Math.floor(n),c=Math.floor(i),o=l+1,h=c+1,d=e/l,u=t/c,p=[],m=[],v=[],f=[];for(let x=0;x<h;x++){let g=x*u-a;for(let _=0;_<o;_++){let b=_*d-s;m.push(b,-g,0),v.push(0,0,1),f.push(_/l),f.push(1-x/c)}}for(let x=0;x<c;x++)for(let g=0;g<l;g++){let _=g+o*x,b=g+o*(x+1),I=g+1+o*(x+1),w=g+1+o*x;p.push(_,b,w),p.push(b,I,w)}this.setIndex(p),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ae={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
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
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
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
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},he={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},en={basic:{uniforms:bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:bt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:bt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:bt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:bt([he.points,he.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:bt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:bt([he.common,he.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:bt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:bt([he.sprite,he.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:bt([he.common,he.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:bt([he.lights,he.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};en.physical={uniforms:bt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var rs={r:0,b:0,g:0};function tu(r,e,t,n,i,s,a){let l=new Ce(0),c,o,h=s===!0?0:1,d=null,u=0,p=null;function m(v,f){v.getRGB(rs,qc(r)),n.buffers.color.setClear(rs.r,rs.g,rs.b,f,a)}return{getClearColor:function(){return l},setClearColor:function(v,f=1){l.set(v),h=f,m(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,m(l,h)},render:function(v,f){let x=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g===null?m(l,h):g&&g.isColor&&(m(g,1),x=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Ws)?(o===void 0&&(o=new Ve(new xt(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Vi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(b,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,o.material.toneMapped=ke.getTransfer(g.colorSpace)!==qe,d===g&&u===g.version&&p===r.toneMapping||(o.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ve(new Wi(2,2),new yn({name:"BackgroundMaterial",uniforms:Vi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ke.getTransfer(g.colorSpace)!==qe,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}}}function nu(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,l={},c=p(null),o=c,h=!1;function d(I){return n.isWebGL2?r.bindVertexArray(I):s.bindVertexArrayOES(I)}function u(I){return n.isWebGL2?r.deleteVertexArray(I):s.deleteVertexArrayOES(I)}function p(I){let w=[],R=[],F=[];for(let T=0;T<i;T++)w[T]=0,R[T]=0,F[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:F,object:I,attributes:{},index:null}}function m(){let I=o.newAttributes;for(let w=0,R=I.length;w<R;w++)I[w]=0}function v(I){f(I,0)}function f(I,w){let R=o.newAttributes,F=o.enabledAttributes,T=o.attributeDivisors;R[I]=1,F[I]===0&&(r.enableVertexAttribArray(I),F[I]=1),T[I]!==w&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,w),T[I]=w)}function x(){let I=o.newAttributes,w=o.enabledAttributes;for(let R=0,F=w.length;R<F;R++)w[R]!==I[R]&&(r.disableVertexAttribArray(R),w[R]=0)}function g(I,w,R,F,T,N,B){B===!0?r.vertexAttribIPointer(I,w,R,T,N):r.vertexAttribPointer(I,w,R,F,T,N)}function _(){b(),h=!0,o!==c&&(o=c,d(o.object))}function b(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(I,w,R,F,T){let N=!1;if(a){let B=(function(A,H,G){let Z=G.wireframe===!0,ae=l[A.id];ae===void 0&&(ae={},l[A.id]=ae);let J=ae[H.id];J===void 0&&(J={},ae[H.id]=J);let ee=J[Z];return ee===void 0&&(ee=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),J[Z]=ee),ee})(F,R,w);o!==B&&(o=B,d(o.object)),N=(function(A,H,G,Z){let ae=o.attributes,J=H.attributes,ee=0,ie=G.getAttributes();for(let W in ie)if(ie[W].location>=0){let $=ae[W],ue=J[W];if(ue===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),$===void 0||$.attribute!==ue||ue&&$.data!==ue.data)return!0;ee++}return o.attributesNum!==ee||o.index!==Z})(I,F,R,T),N&&(function(A,H,G,Z){let ae={},J=H.attributes,ee=0,ie=G.getAttributes();for(let W in ie)if(ie[W].location>=0){let $=J[W];$===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&($=A.instanceColor));let ue={};ue.attribute=$,$&&$.data&&(ue.data=$.data),ae[W]=ue,ee++}o.attributes=ae,o.attributesNum=ee,o.index=Z})(I,F,R,T)}else{let B=w.wireframe===!0;o.geometry===F.id&&o.program===R.id&&o.wireframe===B||(o.geometry=F.id,o.program=R.id,o.wireframe=B,N=!0)}T!==null&&t.update(T,r.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,(function(B,A,H,G){if(n.isWebGL2===!1&&(B.isInstancedMesh||G.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let Z=G.attributes,ae=H.getAttributes(),J=A.defaultAttributeValues;for(let ee in ae){let ie=ae[ee];if(ie.location>=0){let W=Z[ee];if(W===void 0&&(ee==="instanceMatrix"&&B.instanceMatrix&&(W=B.instanceMatrix),ee==="instanceColor"&&B.instanceColor&&(W=B.instanceColor)),W!==void 0){let $=W.normalized,ue=W.itemSize,L=t.get(W);if(L===void 0)continue;let C=L.buffer,X=L.type,Q=L.bytesPerElement,z=n.isWebGL2===!0&&(X===r.INT||X===r.UNSIGNED_INT||W.gpuType===Fc);if(W.isInterleavedBufferAttribute){let Y=W.data,y=Y.stride,M=W.offset;if(Y.isInstancedInterleavedBuffer){for(let E=0;E<ie.locationSize;E++)f(ie.location+E,Y.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let E=0;E<ie.locationSize;E++)v(ie.location+E);r.bindBuffer(r.ARRAY_BUFFER,C);for(let E=0;E<ie.locationSize;E++)g(ie.location+E,ue/ie.locationSize,X,$,y*Q,(M+ue/ie.locationSize*E)*Q,z)}else{if(W.isInstancedBufferAttribute){for(let Y=0;Y<ie.locationSize;Y++)f(ie.location+Y,W.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Y=0;Y<ie.locationSize;Y++)v(ie.location+Y);r.bindBuffer(r.ARRAY_BUFFER,C);for(let Y=0;Y<ie.locationSize;Y++)g(ie.location+Y,ue/ie.locationSize,X,$,ue*Q,ue/ie.locationSize*Y*Q,z)}}else if(J!==void 0){let $=J[ee];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(ie.location,$);break;case 3:r.vertexAttrib3fv(ie.location,$);break;case 4:r.vertexAttrib4fv(ie.location,$);break;default:r.vertexAttrib1fv(ie.location,$)}}}}x()})(I,w,R,F),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))},reset:_,resetDefaultState:b,dispose:function(){_();for(let I in l){let w=l[I];for(let R in w){let F=w[R];for(let T in F)u(F[T].object),delete F[T];delete w[R]}delete l[I]}},releaseStatesOfGeometry:function(I){if(l[I.id]===void 0)return;let w=l[I.id];for(let R in w){let F=w[R];for(let T in F)u(F[T].object),delete F[T];delete w[R]}delete l[I.id]},releaseStatesOfProgram:function(I){for(let w in l){let R=l[w];if(R[I.id]===void 0)continue;let F=R[I.id];for(let T in F)u(F[T].object),delete F[T];delete R[I.id]}},initAttributes:m,enableAttribute:v,disableUnusedAttributes:x}}function iu(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,l){r.drawArrays(s,a,l),t.update(l,s,1)},this.renderInstances=function(a,l,c){if(c===0)return;let o,h;if(i)o=r,h="drawArraysInstanced";else if(o=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",o===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");o[h](s,a,l,c),t.update(l,s,c)},this.renderMultiDraw=function(a,l,c){if(c===0)return;let o=e.get("WEBGL_multi_draw");if(o===null)for(let h=0;h<c;h++)this.render(a[h],l[h]);else{o.multiDrawArraysWEBGL(s,a,0,l,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,s,1)}}}function ru(r,e,t){let n;function i(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=i(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=s||e.has("WEBGL_draw_buffers"),o=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,_=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:o,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:g,floatFragmentTextures:_,floatVertexTextures:g&&_,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function su(r){let e=this,t=null,n=0,i=!1,s=!1,a=new gn,l=new Re,c={value:null,needsUpdate:!1};function o(h,d,u,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,p!==!0||v===null){let f=u+4*m,x=d.matrixWorldInverse;l.getNormalMatrix(x),(v===null||v.length<f)&&(v=new Float32Array(f));for(let g=0,_=u;g!==m;++g,_+=4)a.copy(h[g]).applyMatrix4(x,l),a.normal.toArray(v,_),v[_+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,o(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=o(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!v)s?o(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=s?0:n,g=4*x,_=f.clippingState||null;c.value=_,_=o(p,d,g,u);for(let b=0;b!==g;++b)_[b]=t[b];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}}}function au(r){let e=new WeakMap;function t(i,s){return s===Va?i.mapping=Bi:s===ka&&(i.mapping=zi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Va||s===ka){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let l=new $a(a.height/2);return l.fromEquirectangularTexture(r,i),e.set(i,l),i.addEventListener("dispose",n),t(l.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Xi=class extends vr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,l=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=o*this.view.offsetX,a=s+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rc=[.125,.215,.35,.446,.526,.582],lr=20,Ca=new Xi,sc=new Ce,La=null,Pa=0,Ia=0,Jn=(1+Math.sqrt(5))/2,Pi=1/Jn,ac=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Jn,Pi),new P(0,Jn,-Pi),new P(Pi,0,Jn),new P(-Pi,0,Jn),new P(Jn,Pi,0),new P(-Jn,Pi,0)],Cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){La=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(La,Pa,Ia),e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),La=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:mr,format:tn,colorSpace:vn,depthBuffer:!1},i=oc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let l=[],c=[],o=[],h=a,d=a-4+1+rc.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);c.push(p);let m=1/p;u>a-4?m=rc[u-a+4-1]:u===0&&(m=0),o.push(m);let v=1/(p-2),f=-v,x=1+v,g=[f,f,x,f,x,x,f,f,x,x,f,x],_=6,b=6,I=3,w=2,R=1,F=new Float32Array(I*b*_),T=new Float32Array(w*b*_),N=new Float32Array(R*b*_);for(let A=0;A<_;A++){let H=A%3*2/3-1,G=A>2?0:-1,Z=[H,G,0,H+2/3,G,0,H+2/3,G+1,0,H,G,0,H+2/3,G+1,0,H,G+1,0];F.set(Z,I*b*A),T.set(g,w*b*A);let ae=[A,A,A,A,A,A];N.set(ae,R*b*A)}let B=new Je;B.setAttribute("position",new Bt(F,I)),B.setAttribute("uv",new Bt(T,w)),B.setAttribute("faceIndex",new Bt(N,R)),l.push(B),h>4&&h--}return{lodPlanes:l,sizeLods:c,sigmas:o}})(s)),this._blurMaterial=(function(a,l,c){let o=new Float32Array(lr),h=new P(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,n,i){let s=new Lt(90,1,t,n),a=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,o=c.autoClear,h=c.toneMapping;c.getClearColor(sc),c.toneMapping=Pn,c.autoClear=!1;let d=new On({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),u=new Ve(new xt,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(sc),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(s.up.set(0,a[v],0),s.lookAt(l[v],0,0)):f===1?(s.up.set(0,0,a[v]),s.lookAt(0,l[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,l[v]));let x=this._cubeSize;ss(i,f*x,v>2?x:0,x,x),c.setRenderTarget(i),p&&c.render(u,s),c.render(e,s)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=h,c.autoClear=o,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Bi||e.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ve(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let l=this._cubeSize;ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ca)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=ac[(i-1)%ac.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,l){let c=this._renderer,o=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ve(this._lodPlanes[i],o),d=o.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/p,v=isFinite(s)?1+Math.floor(3*m):lr;v>lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],x=0;for(let b=0;b<lr;++b){let I=b/m,w=Math.exp(-I*I/2);f.push(w),b===0?x+=w:b<v&&(x+=2*w)}for(let b=0;b<f.length;b++)f[b]=f[b]/x;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=a==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-n;let _=this._sizeLods[i];ss(t,3*_*(i>g-4?i-g+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Ca)}};function oc(r,e,t){let n=new xn(r,e,t);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function lc(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function cc(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xo(){return`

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
	`}function ou(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Va||s===ka,l=s===Bi||s===zi;if(a||l){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let c=e.get(i);return t===null&&(t=new Cs(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),e.set(i,c),c.texture}if(e.has(i))return e.get(i).texture;{let c=i.image;if(a&&c&&c.height>0||l&&c&&(function(o){let h=0,d=6;for(let u=0;u<d;u++)o[u]!==void 0&&h++;return h===d})(c)){t===null&&(t=new Cs(r));let o=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,o),i.addEventListener("dispose",n),o.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function lu(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cu(r,e,t,n){let i={},s=new WeakMap;function a(c){let o=c.target;o.index!==null&&e.remove(o.index);for(let d in o.attributes)e.remove(o.attributes[d]);for(let d in o.morphAttributes){let u=o.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}o.removeEventListener("dispose",a),delete i[o.id];let h=s.get(o);h&&(e.remove(h),s.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function l(c){let o=[],h=c.index,d=c.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let f=0,x=v.length;f<x;f+=3){let g=v[f+0],_=v[f+1],b=v[f+2];o.push(g,_,_,b,b,g)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let f=0,x=v.length/3-1;f<x;f+=3){let g=f+0,_=f+1,b=f+2;o.push(g,_,_,b,b,g)}}}let p=new(Xc(o)?As:ws)(o,1);p.version=u;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,o){return i[o.id]===!0||(o.addEventListener("dispose",a),i[o.id]=!0,t.memory.geometries++),o},update:function(c){let o=c.attributes;for(let d in o)e.update(o[d],r.ARRAY_BUFFER);let h=c.morphAttributes;for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let o=s.get(c);if(o){let h=c.index;h!==null&&o.version<h.version&&l(c)}else l(c);return s.get(c)}}}function hu(r,e,t,n){let i=n.isWebGL2,s,a,l;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,l=c.bytesPerElement},this.render=function(c,o){r.drawElements(s,o,a,c*l),t.update(o,s,1)},this.renderInstances=function(c,o,h){if(h===0)return;let d,u;if(i)d=r,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,o,a,c*l,h),t.update(o,s,h)},this.renderMultiDraw=function(c,o,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(c[u]/l,o[u]);else{d.multiDrawElementsWEBGL(s,o,0,a,c,0,h);let u=0;for(let p=0;p<h;p++)u+=o[p];t.update(u,s,1)}}}function uu(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function du(r,e){return r[0]-e[0]}function pu(r,e){return Math.abs(e[1])-Math.abs(r[1])}function fu(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new it,l=[];for(let c=0;c<8;c++)l[c]=[c,0];return{update:function(c,o,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,m=s.get(o);if(m===void 0||m.count!==p){let H=function(){B.dispose(),s.delete(o),o.removeEventListener("dispose",H)};m!==void 0&&m.texture.dispose();let x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],I=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],R=0;x===!0&&(R=1),g===!0&&(R=2),_===!0&&(R=3);let F=o.attributes.position.count*R,T=1;F>e.maxTextureSize&&(T=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);let N=new Float32Array(F*T*4*p),B=new Ts(N,F,T,p);B.type=Ln,B.needsUpdate=!0;let A=4*R;for(let G=0;G<p;G++){let Z=b[G],ae=I[G],J=w[G],ee=F*T*4*G;for(let ie=0;ie<Z.count;ie++){let W=ie*A;x===!0&&(a.fromBufferAttribute(Z,ie),N[ee+W+0]=a.x,N[ee+W+1]=a.y,N[ee+W+2]=a.z,N[ee+W+3]=0),g===!0&&(a.fromBufferAttribute(ae,ie),N[ee+W+4]=a.x,N[ee+W+5]=a.y,N[ee+W+6]=a.z,N[ee+W+7]=0),_===!0&&(a.fromBufferAttribute(J,ie),N[ee+W+8]=a.x,N[ee+W+9]=a.y,N[ee+W+10]=a.z,N[ee+W+11]=J.itemSize===4?a.w:1)}}m={count:p,texture:B,size:new le(F,T)},s.set(o,m),o.addEventListener("dispose",H)}let v=0;for(let x=0;x<d.length;x++)v+=d[x];let f=o.morphTargetsRelative?1:1-v;h.getUniforms().setValue(r,"morphTargetBaseInfluence",f),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}else{let u=d===void 0?0:d.length,p=n[o.id];if(p===void 0||p.length!==u){p=[];for(let g=0;g<u;g++)p[g]=[g,0];n[o.id]=p}for(let g=0;g<u;g++){let _=p[g];_[0]=g,_[1]=d[g]}p.sort(pu);for(let g=0;g<8;g++)g<u&&p[g][1]?(l[g][0]=p[g][0],l[g][1]=p[g][1]):(l[g][0]=Number.MAX_SAFE_INTEGER,l[g][1]=0);l.sort(du);let m=o.morphAttributes.position,v=o.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let _=l[g],b=_[0],I=_[1];b!==Number.MAX_SAFE_INTEGER&&I?(m&&o.getAttribute("morphTarget"+g)!==m[b]&&o.setAttribute("morphTarget"+g,m[b]),v&&o.getAttribute("morphNormal"+g)!==v[b]&&o.setAttribute("morphNormal"+g,v[b]),i[g]=I,f+=I):(m&&o.hasAttribute("morphTarget"+g)===!0&&o.deleteAttribute("morphTarget"+g),v&&o.hasAttribute("morphNormal"+g)===!0&&o.deleteAttribute("morphNormal"+g),i[g]=0)}let x=o.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",x),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function mu(r,e,t,n){let i=new WeakMap;function s(a){let l=a.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=n.render.frame,c=a.geometry,o=e.get(a,c);if(i.get(o)!==l&&(e.update(o),i.set(o,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==l&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,l))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return o},dispose:function(){i=new WeakMap}}}var Ls=class extends Kt{constructor(e,t,n,i,s,a,l,c,o,h){if((h=h!==void 0?h:ii)!==ii&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ii&&(n=Cn),n===void 0&&h===Hi&&(n=ni),super(null,i,s,a,l,c,h,n,o),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Tt,this.minFilter=c!==void 0?c:Tt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zc=new Kt,Jc=new Ls(1,1);Jc.compareFunction=515;var Kc=new Ts,$c=new Ja,Qc=new Rs,hc=[],uc=[],dc=new Float32Array(16),pc=new Float32Array(9),fc=new Float32Array(4);function Yi(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=hc[i];if(s===void 0&&(s=new Float32Array(i),hc[i]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,r[a].toArray(s,l)}return s}function at(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function ot(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function js(r,e){let t=uc[e];t===void 0&&(t=new Int32Array(e),uc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function gu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function _u(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(at(t,e))return;r.uniform2fv(this.addr,e),ot(t,e)}}function vu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(at(t,e))return;r.uniform3fv(this.addr,e),ot(t,e)}}function xu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(at(t,e))return;r.uniform4fv(this.addr,e),ot(t,e)}}function yu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(at(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ot(t,e)}else{if(at(t,n))return;fc.set(n),r.uniformMatrix2fv(this.addr,!1,fc),ot(t,n)}}function Mu(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(at(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ot(t,e)}else{if(at(t,n))return;pc.set(n),r.uniformMatrix3fv(this.addr,!1,pc),ot(t,n)}}function Su(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(at(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ot(t,e)}else{if(at(t,n))return;dc.set(n),r.uniformMatrix4fv(this.addr,!1,dc),ot(t,n)}}function bu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Tu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(at(t,e))return;r.uniform2iv(this.addr,e),ot(t,e)}}function Eu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(at(t,e))return;r.uniform3iv(this.addr,e),ot(t,e)}}function wu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(at(t,e))return;r.uniform4iv(this.addr,e),ot(t,e)}}function Au(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(at(t,e))return;r.uniform2uiv(this.addr,e),ot(t,e)}}function Cu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(at(t,e))return;r.uniform3uiv(this.addr,e),ot(t,e)}}function Lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(at(t,e))return;r.uniform4uiv(this.addr,e),ot(t,e)}}function Pu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Jc:Zc;t.setTexture2D(e||s,i)}function Iu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$c,i)}function Uu(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Qc,i)}function Du(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Kc,i)}function Nu(r,e){r.uniform1fv(this.addr,e)}function Ou(r,e){let t=Yi(e,this.size,2);r.uniform2fv(this.addr,t)}function Fu(r,e){let t=Yi(e,this.size,3);r.uniform3fv(this.addr,t)}function Bu(r,e){let t=Yi(e,this.size,4);r.uniform4fv(this.addr,t)}function zu(r,e){let t=Yi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Hu(r,e){let t=Yi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Gu(r,e){let t=Yi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Vu(r,e){r.uniform1iv(this.addr,e)}function ku(r,e){r.uniform2iv(this.addr,e)}function Wu(r,e){r.uniform3iv(this.addr,e)}function Xu(r,e){r.uniform4iv(this.addr,e)}function ju(r,e){r.uniform1uiv(this.addr,e)}function qu(r,e){r.uniform2uiv(this.addr,e)}function Yu(r,e){r.uniform3uiv(this.addr,e)}function Zu(r,e){r.uniform4uiv(this.addr,e)}function Ju(r,e,t){let n=this.cache,i=e.length,s=js(t,i);at(n,s)||(r.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Zc,s[a])}function Ku(r,e,t){let n=this.cache,i=e.length,s=js(t,i);at(n,s)||(r.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||$c,s[a])}function $u(r,e,t){let n=this.cache,i=e.length,s=js(t,i);at(n,s)||(r.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Qc,s[a])}function Qu(r,e,t){let n=this.cache,i=e.length,s=js(t,i);at(n,s)||(r.uniform1iv(this.addr,s),ot(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Kc,s[a])}var Qa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return gu;case 35664:return _u;case 35665:return vu;case 35666:return xu;case 35674:return yu;case 35675:return Mu;case 35676:return Su;case 5124:case 35670:return bu;case 35667:case 35671:return Tu;case 35668:case 35672:return Eu;case 35669:case 35673:return wu;case 5125:return Au;case 36294:return Ru;case 36295:return Cu;case 36296:return Lu;case 35678:case 36198:case 36298:case 36306:case 35682:return Pu;case 35679:case 36299:case 36307:return Iu;case 35680:case 36300:case 36308:case 36293:return Uu;case 36289:case 36303:case 36311:case 36292:return Du}})(t.type)}},eo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Nu;case 35664:return Ou;case 35665:return Fu;case 35666:return Bu;case 35674:return zu;case 35675:return Hu;case 35676:return Gu;case 5124:case 35670:return Vu;case 35667:case 35671:return ku;case 35668:case 35672:return Wu;case 35669:case 35673:return Xu;case 5125:return ju;case 36294:return qu;case 36295:return Yu;case 36296:return Zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ju;case 35679:case 36299:case 36307:return Ku;case 35680:case 36300:case 36308:case 36293:return $u;case 36289:case 36303:case 36311:case 36292:return Qu}})(t.type)}},to=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let l=i[s];l.setValue(e,t[l.id],n)}}},Ua=/(\w+)(\])?(\[|\.)?/g;function mc(r,e){r.seq.push(e),r.map[e.id]=e}function ed(r,e,t){let n=r.name,i=n.length;for(Ua.lastIndex=0;;){let s=Ua.exec(n),a=Ua.lastIndex,l=s[1],c=s[2]==="]",o=s[3];if(c&&(l|=0),o===void 0||o==="["&&a+2===i){mc(t,o===void 0?new Qa(l,r,e):new eo(l,r,e));break}{let h=t.map[l];h===void 0&&(h=new to(l),mc(t,h)),t=h}}}var Fi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);ed(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function gc(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var td=37297,nd=0;function _c(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(l,c){let o=l.split(`
`),h=[],d=Math.max(c-6,0),u=Math.min(c+6,o.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${o[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function id(r,e){let t=(function(n){let i=ke.getPrimaries(ke.workingColorSpace),s=ke.getPrimaries(n),a;switch(i===s?a="":i===vs&&s===_s?a="LinearDisplayP3ToLinearSRGB":i===_s&&s===vs&&(a="LinearSRGBToLinearDisplayP3"),n){case vn:case Xs:return[a,"LinearTransferOETF"];case dt:case Wo:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function rd(r,e){let t;switch(e){case Ch:t="Linear";break;case Lh:t="Reinhard";break;case Ph:t="OptimizedCineon";break;case Ih:t="ACESFilmic";break;case Dh:t="AgX";break;case Uh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ii(r){return r!==""}function vc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sd=/^[ \t]*#include +<([\w\d./]+)>/gm;function no(r){return r.replace(sd,od)}var ad=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function od(r,e){let t=Ae[e];if(t===void 0){let n=ad.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return no(t)}var ld=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(r){return r.replace(ld,cd)}function cd(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Mc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hd(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,c=(function(A){let H="SHADOWMAP_TYPE_BASIC";return A.shadowMapType===Dc?H="SHADOWMAP_TYPE_PCF":A.shadowMapType===Go?H="SHADOWMAP_TYPE_PCF_SOFT":A.shadowMapType===mn&&(H="SHADOWMAP_TYPE_VSM"),H})(t),o=(function(A){let H="ENVMAP_TYPE_CUBE";if(A.envMap)switch(A.envMapMode){case Bi:case zi:H="ENVMAP_TYPE_CUBE";break;case Ws:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(A){let H="ENVMAP_MODE_REFLECTION";return A.envMap&&A.envMapMode===zi&&(H="ENVMAP_MODE_REFRACTION"),H})(t),d=(function(A){let H="ENVMAP_BLENDING_NONE";if(A.envMap)switch(A.combine){case Nc:H="ENVMAP_BLENDING_MULTIPLY";break;case Ah:H="ENVMAP_BLENDING_MIX";break;case Rh:H="ENVMAP_BLENDING_ADD"}return H})(t),u=(function(A){let H=A.envMapCubeUVHeight;if(H===null)return null;let G=Math.log2(H)-2,Z=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:Z,maxMip:G}})(t),p=t.isWebGL2?"":(function(A){return[A.extensionDerivatives||A.envMapCubeUVHeight||A.bumpMap||A.normalMapTangentSpace||A.clearcoatNormalMap||A.flatShading||A.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(A.extensionFragDepth||A.logarithmicDepthBuffer)&&A.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",A.extensionDrawBuffers&&A.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(A.extensionShaderTextureLOD||A.envMap||A.transmission)&&A.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ii).join(`
`)})(t),m=(function(A){return[A.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ii).join(`
`)})(t),v=(function(A){let H=[];for(let G in A){let Z=A[G];Z!==!1&&H.push("#define "+G+" "+Z)}return H.join(`
`)})(s),f=i.createProgram(),x,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ii).join(`
`),x.length>0&&(x+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ii).join(`
`),g.length>0&&(g+=`
`)):(x=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ii).join(`
`),g=[p,Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Ae.tonemapping_pars_fragment:"",t.toneMapping!==Pn?rd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,id("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ii).join(`
`)),a=no(a),a=vc(a,t),a=xc(a,t),l=no(l),l=vc(l,t),l=xc(l,t),a=yc(a),l=yc(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=_+x+a,I=_+g+l,w=gc(i,i.VERTEX_SHADER,b),R=gc(i,i.FRAGMENT_SHADER,I);function F(A){if(r.debug.checkShaderErrors){let H=i.getProgramInfoLog(f).trim(),G=i.getShaderInfoLog(w).trim(),Z=i.getShaderInfoLog(R).trim(),ae=!0,J=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(ae=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,w,R);else{let ee=_c(i,w,"vertex"),ie=_c(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+ee+`
`+ie)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):G!==""&&Z!==""||(J=!1);J&&(A.diagnostics={runnable:ae,programLog:H,vertexShader:{log:G,prefix:x},fragmentShader:{log:Z,prefix:g}})}i.deleteShader(w),i.deleteShader(R),T=new Fi(i,f),N=(function(H,G){let Z={},ae=H.getProgramParameter(G,H.ACTIVE_ATTRIBUTES);for(let J=0;J<ae;J++){let ee=H.getActiveAttrib(G,J),ie=ee.name,W=1;ee.type===H.FLOAT_MAT2&&(W=2),ee.type===H.FLOAT_MAT3&&(W=3),ee.type===H.FLOAT_MAT4&&(W=4),Z[ie]={type:ee.type,location:H.getAttribLocation(G,ie),locationSize:W}}return Z})(i,f)}let T,N;i.attachShader(f,w),i.attachShader(f,R),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return T===void 0&&F(this),T},this.getAttributes=function(){return N===void 0&&F(this),N};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(f,td)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nd++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=R,this}var ud=0,io=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ro(e),t.set(e,n)),n}},ro=class{constructor(e){this.id=ud++,this.code=e,this.usedTimes=0}};function dd(r,e,t,n,i,s,a){let l=new _r,c=new io,o=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,x,g,_,b){let I=_.fog,w=b.geometry,R=f.isMeshStandardMaterial?_.environment:null,F=(f.isMeshStandardMaterial?t:e).get(f.envMap||R),T=F&&F.mapping===Ws?F.image.height:null,N=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let B=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,A=B!==void 0?B.length:0,H,G,Z,ae,J=0;if(w.morphAttributes.position!==void 0&&(J=1),w.morphAttributes.normal!==void 0&&(J=2),w.morphAttributes.color!==void 0&&(J=3),N){let Ye=en[N];H=Ye.vertexShader,G=Ye.fragmentShader}else H=f.vertexShader,G=f.fragmentShader,c.update(f),Z=c.getVertexShaderID(f),ae=c.getFragmentShaderID(f);let ee=r.getRenderTarget(),ie=b.isInstancedMesh===!0,W=b.isBatchedMesh===!0,$=!!f.map,ue=!!f.matcap,L=!!F,C=!!f.aoMap,X=!!f.lightMap,Q=!!f.bumpMap,z=!!f.normalMap,Y=!!f.displacementMap,y=!!f.emissiveMap,M=!!f.metalnessMap,E=!!f.roughnessMap,D=f.anisotropy>0,O=f.clearcoat>0,S=f.iridescence>0,j=f.sheen>0,V=f.transmission>0,k=D&&!!f.anisotropyMap,re=O&&!!f.clearcoatMap,de=O&&!!f.clearcoatNormalMap,fe=O&&!!f.clearcoatRoughnessMap,ge=S&&!!f.iridescenceMap,Me=S&&!!f.iridescenceThicknessMap,me=j&&!!f.sheenColorMap,_e=j&&!!f.sheenRoughnessMap,Ee=!!f.specularMap,Xe=!!f.specularColorMap,ve=!!f.specularIntensityMap,we=V&&!!f.transmissionMap,Pe=V&&!!f.thicknessMap,Gn=!!f.gradientMap,Sn=!!f.alphaMap,mi=f.alphaTest>0,te=!!f.alphaHash,ce=!!f.extensions,Te=!!w.attributes.uv1,q=!!w.attributes.uv2,ze=!!w.attributes.uv3,et=Pn;return f.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(et=r.toneMapping)),{isWebGL2:h,shaderID:N,shaderType:f.type,shaderName:f.name,vertexShader:H,fragmentShader:G,defines:f.defines,customVertexShaderID:Z,customFragmentShaderID:ae,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:W,instancing:ie,instancingColor:ie&&b.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vn,map:$,matcap:ue,envMap:L,envMapMode:L&&F.mapping,envMapCubeUVHeight:T,aoMap:C,lightMap:X,bumpMap:Q,normalMap:z,displacementMap:u&&Y,emissiveMap:y,normalMapObjectSpace:z&&f.normalMapType===1,normalMapTangentSpace:z&&f.normalMapType===0,metalnessMap:M,roughnessMap:E,anisotropy:D,anisotropyMap:k,clearcoat:O,clearcoatMap:re,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,iridescence:S,iridescenceMap:ge,iridescenceThicknessMap:Me,sheen:j,sheenColorMap:me,sheenRoughnessMap:_e,specularMap:Ee,specularColorMap:Xe,specularIntensityMap:ve,transmission:V,transmissionMap:we,thicknessMap:Pe,gradientMap:Gn,opaque:f.transparent===!1&&f.blending===1,alphaMap:Sn,alphaTest:mi,alphaHash:te,combine:f.combine,mapUv:$&&v(f.map.channel),aoMapUv:C&&v(f.aoMap.channel),lightMapUv:X&&v(f.lightMap.channel),bumpMapUv:Q&&v(f.bumpMap.channel),normalMapUv:z&&v(f.normalMap.channel),displacementMapUv:Y&&v(f.displacementMap.channel),emissiveMapUv:y&&v(f.emissiveMap.channel),metalnessMapUv:M&&v(f.metalnessMap.channel),roughnessMapUv:E&&v(f.roughnessMap.channel),anisotropyMapUv:k&&v(f.anisotropyMap.channel),clearcoatMapUv:re&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(f.sheenRoughnessMap.channel),specularMapUv:Ee&&v(f.specularMap.channel),specularColorMapUv:Xe&&v(f.specularColorMap.channel),specularIntensityMapUv:ve&&v(f.specularIntensityMap.channel),transmissionMapUv:we&&v(f.transmissionMap.channel),thicknessMapUv:Pe&&v(f.thicknessMap.channel),alphaMapUv:Sn&&v(f.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(z||D),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,vertexUv1s:Te,vertexUv2s:q,vertexUv3s:ze,pointsUvs:b.isPoints===!0&&!!w.attributes.uv&&($||Sn),fog:!!I,useFog:f.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:b.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:A,morphTextureStride:J,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:et,useLegacyLights:r._useLegacyLights,decodeVideoTexture:$&&f.map.isVideoTexture===!0&&ke.getTransfer(f.map.colorSpace)===qe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===At,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:ce&&f.extensions.derivatives===!0,extensionFragDepth:ce&&f.extensions.fragDepth===!0,extensionDrawBuffers:ce&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:ce&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ce&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)x.push(g),x.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapCubeUVHeight),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.morphAttributeCount),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)})(x,f),(function(g,_){l.disableAll(),_.isWebGL2&&l.enable(0),_.supportsVertexTextures&&l.enable(1),_.instancing&&l.enable(2),_.instancingColor&&l.enable(3),_.matcap&&l.enable(4),_.envMap&&l.enable(5),_.normalMapObjectSpace&&l.enable(6),_.normalMapTangentSpace&&l.enable(7),_.clearcoat&&l.enable(8),_.iridescence&&l.enable(9),_.alphaTest&&l.enable(10),_.vertexColors&&l.enable(11),_.vertexAlphas&&l.enable(12),_.vertexUv1s&&l.enable(13),_.vertexUv2s&&l.enable(14),_.vertexUv3s&&l.enable(15),_.vertexTangents&&l.enable(16),_.anisotropy&&l.enable(17),_.alphaHash&&l.enable(18),_.batching&&l.enable(19),g.push(l.mask),l.disableAll(),_.fog&&l.enable(0),_.useFog&&l.enable(1),_.flatShading&&l.enable(2),_.logarithmicDepthBuffer&&l.enable(3),_.skinning&&l.enable(4),_.morphTargets&&l.enable(5),_.morphNormals&&l.enable(6),_.morphColors&&l.enable(7),_.premultipliedAlpha&&l.enable(8),_.shadowMapEnabled&&l.enable(9),_.useLegacyLights&&l.enable(10),_.doubleSided&&l.enable(11),_.flipSided&&l.enable(12),_.useDepthPacking&&l.enable(13),_.dithering&&l.enable(14),_.transmission&&l.enable(15),_.sheen&&l.enable(16),_.opaque&&l.enable(17),_.pointsUvs&&l.enable(18),_.decodeVideoTexture&&l.enable(19),g.push(l.mask)})(x,f),x.push(r.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=m[f.type],g;if(x){let _=en[x];g=Kh.clone(_.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,x){let g;for(let _=0,b=o.length;_<b;_++){let I=o[_];if(I.cacheKey===x){g=I,++g.usedTimes;break}}return g===void 0&&(g=new hd(r,x,f,s),o.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let x=o.indexOf(f);o[x]=o[o.length-1],o.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:o,dispose:function(){c.dispose()}}}function pd(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function fd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Sc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function bc(){let r=[],e=0,t=[],n=[],i=[];function s(a,l,c,o,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:l,material:c,groupOrder:o,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=l,u.material=c,u.groupOrder=o,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,l,c,o,h,d){let u=s(a,l,c,o,h,d);c.transmission>0?n.push(u):c.transparent===!0?i.push(u):t.push(u)},unshift:function(a,l,c,o,h,d){let u=s(a,l,c,o,h,d);c.transmission>0?n.unshift(u):c.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,l=r.length;a<l;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||fd),n.length>1&&n.sort(l||Sc),i.length>1&&i.sort(l||Sc)}}}function md(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new bc,r.set(e,[i])):t>=n.length?(i=new bc,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function gd(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ce};break;case"SpotLight":t={position:new P,direction:new P,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new P,halfWidth:new P,halfHeight:new P}}return r[e.id]=t,t}}}var _d=0;function vd(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function xd(r,e){let t=new gd,n=(function(){let c={};return{get:function(o){if(c[o.id]!==void 0)return c[o.id];let h;switch(o.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return c[o.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,a=new Le,l=new Le;return{setup:function(c,o){let h=0,d=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,m=0,v=0,f=0,x=0,g=0,_=0,b=0,I=0,w=0,R=0;c.sort(vd);let F=o===!0?Math.PI:1;for(let N=0,B=c.length;N<B;N++){let A=c[N],H=A.color,G=A.intensity,Z=A.distance,ae=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=H.r*G*F,d+=H.g*G*F,u+=H.b*G*F;else if(A.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(A.sh.coefficients[J],G);R++}else if(A.isDirectionalLight){let J=t.get(A);if(J.color.copy(A.color).multiplyScalar(A.intensity*F),A.castShadow){let ee=A.shadow,ie=n.get(A);ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=ae,i.directionalShadowMatrix[p]=A.shadow.matrix,g++}i.directional[p]=J,p++}else if(A.isSpotLight){let J=t.get(A);J.position.setFromMatrixPosition(A.matrixWorld),J.color.copy(H).multiplyScalar(G*F),J.distance=Z,J.coneCos=Math.cos(A.angle),J.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),J.decay=A.decay,i.spot[v]=J;let ee=A.shadow;if(A.map&&(i.spotLightMap[I]=A.map,I++,ee.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[v]=ee.matrix,A.castShadow){let ie=n.get(A);ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=ae,b++}v++}else if(A.isRectAreaLight){let J=t.get(A);J.color.copy(H).multiplyScalar(G),J.halfWidth.set(.5*A.width,0,0),J.halfHeight.set(0,.5*A.height,0),i.rectArea[f]=J,f++}else if(A.isPointLight){let J=t.get(A);if(J.color.copy(A.color).multiplyScalar(A.intensity*F),J.distance=A.distance,J.decay=A.decay,A.castShadow){let ee=A.shadow,ie=n.get(A);ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=ae,i.pointShadowMatrix[m]=A.shadow.matrix,_++}i.point[m]=J,m++}else if(A.isHemisphereLight){let J=t.get(A);J.skyColor.copy(A.color).multiplyScalar(G*F),J.groundColor.copy(A.groundColor).multiplyScalar(G*F),i.hemi[x]=J,x++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let T=i.hash;T.directionalLength===p&&T.pointLength===m&&T.spotLength===v&&T.rectAreaLength===f&&T.hemiLength===x&&T.numDirectionalShadows===g&&T.numPointShadows===_&&T.numSpotShadows===b&&T.numSpotMaps===I&&T.numLightProbes===R||(i.directional.length=p,i.spot.length=v,i.rectArea.length=f,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+I-w,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,T.directionalLength=p,T.pointLength=m,T.spotLength=v,T.rectAreaLength=f,T.hemiLength=x,T.numDirectionalShadows=g,T.numPointShadows=_,T.numSpotShadows=b,T.numSpotMaps=I,T.numLightProbes=R,i.version=_d++)},setupView:function(c,o){let h=0,d=0,u=0,p=0,m=0,v=o.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let g=c[f];if(g.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),h++}else if(g.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),u++}else if(g.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(v),l.identity(),a.copy(g.matrixWorld),a.premultiply(v),l.extractRotation(a),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(l),_.halfHeight.applyMatrix4(l),p++}else if(g.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(v),d++}else if(g.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(v),m++}}},state:i}}function Tc(r,e){let t=new xd(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function yd(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new Tc(r,e),t.set(n,[a])):i>=s.length?(a=new Tc(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var so=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Md(r,e,t){let n=new ki,i=new le,s=new le,a=new it,l=new so({depthPacking:3201}),c=new ao,o={},h=t.maxTextureSize,d={[Un]:At,[At]:Un,2:2},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let x=this.type;function g(w,R){let F=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new xn(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(R,null,F,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(R,null,F,p,v,null)}function _(w,R,F,T){let N=null,B=F.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)N=B;else if(N=F.isPointLight===!0?c:l,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let A=N.uuid,H=R.uuid,G=o[A];G===void 0&&(G={},o[A]=G);let Z=G[H];Z===void 0&&(Z=N.clone(),G[H]=Z,R.addEventListener("dispose",I)),N=Z}return N.visible=R.visible,N.wireframe=R.wireframe,N.side=T===mn?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:d[R.side],N.alphaMap=R.alphaMap,N.alphaTest=R.alphaTest,N.map=R.map,N.clipShadows=R.clipShadows,N.clippingPlanes=R.clippingPlanes,N.clipIntersection=R.clipIntersection,N.displacementMap=R.displacementMap,N.displacementScale=R.displacementScale,N.displacementBias=R.displacementBias,N.wireframeLinewidth=R.wireframeLinewidth,N.linewidth=R.linewidth,F.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(r.properties.get(N).light=F),N}function b(w,R,F,T,N){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===mn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld);let A=e.update(w),H=w.material;if(Array.isArray(H)){let G=A.groups;for(let Z=0,ae=G.length;Z<ae;Z++){let J=G[Z],ee=H[J.materialIndex];if(ee&&ee.visible){let ie=_(w,ee,T,N);w.onBeforeShadow(r,w,R,F,A,ie,J),r.renderBufferDirect(F,null,A,ie,w,J),w.onAfterShadow(r,w,R,F,A,ie,J)}}}else if(H.visible){let G=_(w,H,T,N);w.onBeforeShadow(r,w,R,F,A,G,null),r.renderBufferDirect(F,null,A,G,w,null),w.onAfterShadow(r,w,R,F,A,G,null)}}let B=w.children;for(let A=0,H=B.length;A<H;A++)b(B[A],R,F,T,N)}function I(w){w.target.removeEventListener("dispose",I);for(let R in o){let F=o[R],T=w.target.uuid;T in F&&(F[T].dispose(),delete F[T])}}this.render=function(w,R,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let T=r.getRenderTarget(),N=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),A=r.state;A.setBlending(0),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let H=x!==mn&&this.type===mn,G=x===mn&&this.type!==mn;for(let Z=0,ae=w.length;Z<ae;Z++){let J=w[Z],ee=J.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;i.copy(ee.mapSize);let ie=ee.getFrameExtents();if(i.multiply(ie),s.copy(ee.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,ee.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,ee.mapSize.y=s.y)),ee.map===null||H===!0||G===!0){let $=this.type!==mn?{minFilter:Tt,magFilter:Tt}:{};ee.map!==null&&ee.map.dispose(),ee.map=new xn(i.x,i.y,$),ee.map.texture.name=J.name+".shadowMap",ee.camera.updateProjectionMatrix()}r.setRenderTarget(ee.map),r.clear();let W=ee.getViewportCount();for(let $=0;$<W;$++){let ue=ee.getViewport($);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),A.viewport(a),ee.updateMatrices(J,$),n=ee.getFrustum(),b(R,F,ee.camera,J,this.type)}ee.isPointLightShadow!==!0&&this.type===mn&&g(ee,F),ee.needsUpdate=!1}x=this.type,f.needsUpdate=!1,r.setRenderTarget(T,N,B)}}function Sd(r,e,t){let n=t.isWebGL2,i=new function(){let S=!1,j=new it,V=null,k=new it(0,0,0,0);return{setMask:function(re){V===re||S||(r.colorMask(re,re,re,re),V=re)},setLocked:function(re){S=re},setClear:function(re,de,fe,ge,Me){Me===!0&&(re*=ge,de*=ge,fe*=ge),j.set(re,de,fe,ge),k.equals(j)===!1&&(r.clearColor(re,de,fe,ge),k.copy(j))},reset:function(){S=!1,V=null,k.set(-1,0,0,0)}}},s=new function(){let S=!1,j=null,V=null,k=null;return{setTest:function(re){re?Q(r.DEPTH_TEST):z(r.DEPTH_TEST)},setMask:function(re){j===re||S||(r.depthMask(re),j=re)},setFunc:function(re){if(V!==re){switch(re){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}V=re}},setLocked:function(re){S=re},setClear:function(re){k!==re&&(r.clearDepth(re),k=re)},reset:function(){S=!1,j=null,V=null,k=null}}},a=new function(){let S=!1,j=null,V=null,k=null,re=null,de=null,fe=null,ge=null,Me=null;return{setTest:function(me){S||(me?Q(r.STENCIL_TEST):z(r.STENCIL_TEST))},setMask:function(me){j===me||S||(r.stencilMask(me),j=me)},setFunc:function(me,_e,Ee){V===me&&k===_e&&re===Ee||(r.stencilFunc(me,_e,Ee),V=me,k=_e,re=Ee)},setOp:function(me,_e,Ee){de===me&&fe===_e&&ge===Ee||(r.stencilOp(me,_e,Ee),de=me,fe=_e,ge=Ee)},setLocked:function(me){S=me},setClear:function(me){Me!==me&&(r.clearStencil(me),Me=me)},reset:function(){S=!1,j=null,V=null,k=null,re=null,de=null,fe=null,ge=null,Me=null}}},l=new WeakMap,c=new WeakMap,o={},h={},d=new WeakMap,u=[],p=null,m=!1,v=null,f=null,x=null,g=null,_=null,b=null,I=null,w=new Ce(0,0,0),R=0,F=!1,T=null,N=null,B=null,A=null,H=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ae=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(J)[1]),Z=ae>=1):J.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Z=ae>=2);let ee=null,ie={},W=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),ue=new it().fromArray(W),L=new it().fromArray($);function C(S,j,V,k){let re=new Uint8Array(4),de=r.createTexture();r.bindTexture(S,de),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let fe=0;fe<V;fe++)!n||S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY?r.texImage2D(j+fe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,re):r.texImage3D(j,0,r.RGBA,1,1,k,0,r.RGBA,r.UNSIGNED_BYTE,re);return de}let X={};function Q(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function z(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}X[r.TEXTURE_2D]=C(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=C(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(X[r.TEXTURE_2D_ARRAY]=C(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=C(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Q(r.DEPTH_TEST),s.setFunc(3),E(!1),D(1),Q(r.CULL_FACE),M(0);let Y={[Kn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)Y[103]=r.MIN,Y[104]=r.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(Y[103]=S.MIN_EXT,Y[104]=S.MAX_EXT)}let y={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ha]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Ga]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function M(S,j,V,k,re,de,fe,ge,Me,me){if(S!==0){if(m===!1&&(Q(r.BLEND),m=!0),S===5)re=re||j,de=de||V,fe=fe||k,j===f&&re===_||(r.blendEquationSeparate(Y[j],Y[re]),f=j,_=re),V===x&&k===g&&de===b&&fe===I||(r.blendFuncSeparate(y[V],y[k],y[de],y[fe]),x=V,g=k,b=de,I=fe),ge.equals(w)!==!1&&Me===R||(r.blendColor(ge.r,ge.g,ge.b,Me),w.copy(ge),R=Me),v=S,F=!1;else if(S!==v||me!==F){if(f===Kn&&_===Kn||(r.blendEquation(r.FUNC_ADD),f=Kn,_=Kn),me)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}x=null,g=null,b=null,I=null,w.set(0,0,0),R=0,v=S,F=me}}else m===!0&&(z(r.BLEND),m=!1)}function E(S){T!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),T=S)}function D(S){S!==0?(Q(r.CULL_FACE),S!==N&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):z(r.CULL_FACE),N=S}function O(S,j,V){S?(Q(r.POLYGON_OFFSET_FILL),A===j&&H===V||(r.polygonOffset(j,V),A=j,H=V)):z(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:Q,disable:z,bindFramebuffer:function(S,j){return h[S]!==j&&(r.bindFramebuffer(S,j),h[S]=j,n&&(S===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=j),S===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=j)),!0)},drawBuffers:function(S,j){let V=u,k=!1;if(S)if(V=d.get(j),V===void 0&&(V=[],d.set(j,V)),S.isWebGLMultipleRenderTargets){let re=S.texture;if(V.length!==re.length||V[0]!==r.COLOR_ATTACHMENT0){for(let de=0,fe=re.length;de<fe;de++)V[de]=r.COLOR_ATTACHMENT0+de;V.length=re.length,k=!0}}else V[0]!==r.COLOR_ATTACHMENT0&&(V[0]=r.COLOR_ATTACHMENT0,k=!0);else V[0]!==r.BACK&&(V[0]=r.BACK,k=!0);k&&(t.isWebGL2?r.drawBuffers(V):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(V))},useProgram:function(S){return p!==S&&(r.useProgram(S),p=S,!0)},setBlending:M,setMaterial:function(S,j){S.side===2?z(r.CULL_FACE):Q(r.CULL_FACE);let V=S.side===At;j&&(V=!V),E(V),S.blending===1&&S.transparent===!1?M(0):M(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),s.setFunc(S.depthFunc),s.setTest(S.depthTest),s.setMask(S.depthWrite),i.setMask(S.colorWrite);let k=S.stencilWrite;a.setTest(k),k&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),O(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):z(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:E,setCullFace:D,setLineWidth:function(S){S!==B&&(Z&&r.lineWidth(S),B=S)},setPolygonOffset:O,setScissorTest:function(S){S?Q(r.SCISSOR_TEST):z(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+G-1),ee!==S&&(r.activeTexture(S),ee=S)},bindTexture:function(S,j,V){V===void 0&&(V=ee===null?r.TEXTURE0+G-1:ee);let k=ie[V];k===void 0&&(k={type:void 0,texture:void 0},ie[V]=k),k.type===S&&k.texture===j||(ee!==V&&(r.activeTexture(V),ee=V),r.bindTexture(S,j||X[S]),k.type=S,k.texture=j)},unbindTexture:function(){let S=ie[ee];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,j){let V=c.get(j);V===void 0&&(V=new WeakMap,c.set(j,V));let k=V.get(S);k===void 0&&(k=r.getUniformBlockIndex(j,S.name),V.set(S,k))},uniformBlockBinding:function(S,j){let V=c.get(j).get(S);l.get(j)!==V&&(r.uniformBlockBinding(j,V,S.__bindingPointIndex),l.set(j,V))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ue.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),ue.copy(S))},viewport:function(S){L.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),L.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},ee=null,ie={},h={},d=new WeakMap,u=[],p=null,m=!1,v=null,f=null,x=null,g=null,_=null,b=null,I=null,w=new Ce(0,0,0),R=0,F=!1,T=null,N=null,B=null,A=null,H=null,ue.set(0,0,r.canvas.width,r.canvas.height),L.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function bd(r,e,t,n,i,s,a){let l=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return p?new OffscreenCanvas(L,C):Ms("canvas")}function v(L,C,X,Q){let z=1;if((L.width>Q||L.height>Q)&&(z=Q/Math.max(L.width,L.height)),z<1||C===!0){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let Y=C?ys:Math.floor,y=Y(z*L.width),M=Y(z*L.height);d===void 0&&(d=m(y,M));let E=X?m(y,M):d;return E.width=y,E.height=M,E.getContext("2d").drawImage(L,0,0,y,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+y+"x"+M+")."),E}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L}return L}function f(L){return Ya(L.width)&&Ya(L.height)}function x(L,C){return L.generateMipmaps&&C&&L.minFilter!==Tt&&L.minFilter!==Jt}function g(L){r.generateMipmap(L)}function _(L,C,X,Q,z=!1){if(l===!1)return C;if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=C;if(C===r.RED&&(X===r.FLOAT&&(Y=r.R32F),X===r.HALF_FLOAT&&(Y=r.R16F),X===r.UNSIGNED_BYTE&&(Y=r.R8)),C===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(Y=r.R8UI),X===r.UNSIGNED_SHORT&&(Y=r.R16UI),X===r.UNSIGNED_INT&&(Y=r.R32UI),X===r.BYTE&&(Y=r.R8I),X===r.SHORT&&(Y=r.R16I),X===r.INT&&(Y=r.R32I)),C===r.RG&&(X===r.FLOAT&&(Y=r.RG32F),X===r.HALF_FLOAT&&(Y=r.RG16F),X===r.UNSIGNED_BYTE&&(Y=r.RG8)),C===r.RGBA){let y=z?gs:ke.getTransfer(Q);X===r.FLOAT&&(Y=r.RGBA32F),X===r.HALF_FLOAT&&(Y=r.RGBA16F),X===r.UNSIGNED_BYTE&&(Y=y===qe?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return Y!==r.R16F&&Y!==r.R32F&&Y!==r.RG16F&&Y!==r.RG32F&&Y!==r.RGBA16F&&Y!==r.RGBA32F||e.get("EXT_color_buffer_float"),Y}function b(L,C,X){return x(L,X)===!0||L.isFramebufferTexture&&L.minFilter!==Tt&&L.minFilter!==Jt?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function I(L){return L===Tt||L===hl||L===sa?r.NEAREST:r.LINEAR}function w(L){let C=L.target;C.removeEventListener("dispose",w),(function(X){let Q=n.get(X);if(Q.__webglInit===void 0)return;let z=X.source,Y=u.get(z);if(Y){let y=Y[Q.__cacheKey];y.usedTimes--,y.usedTimes===0&&F(X),Object.keys(Y).length===0&&u.delete(z)}n.remove(X)})(C),C.isVideoTexture&&h.delete(C)}function R(L){let C=L.target;C.removeEventListener("dispose",R),(function(X){let Q=X.texture,z=n.get(X),Y=n.get(Q);if(Y.__webglTexture!==void 0&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),X.depthTexture&&X.depthTexture.dispose(),X.isWebGLCubeRenderTarget)for(let y=0;y<6;y++){if(Array.isArray(z.__webglFramebuffer[y]))for(let M=0;M<z.__webglFramebuffer[y].length;M++)r.deleteFramebuffer(z.__webglFramebuffer[y][M]);else r.deleteFramebuffer(z.__webglFramebuffer[y]);z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer[y])}else{if(Array.isArray(z.__webglFramebuffer))for(let y=0;y<z.__webglFramebuffer.length;y++)r.deleteFramebuffer(z.__webglFramebuffer[y]);else r.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&r.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let y=0;y<z.__webglColorRenderbuffer.length;y++)z.__webglColorRenderbuffer[y]&&r.deleteRenderbuffer(z.__webglColorRenderbuffer[y]);z.__webglDepthRenderbuffer&&r.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(X.isWebGLMultipleRenderTargets)for(let y=0,M=Q.length;y<M;y++){let E=n.get(Q[y]);E.__webglTexture&&(r.deleteTexture(E.__webglTexture),a.memory.textures--),n.remove(Q[y])}n.remove(Q),n.remove(X)})(C)}function F(L){let C=n.get(L);r.deleteTexture(C.__webglTexture);let X=L.source;delete u.get(X)[C.__cacheKey],a.memory.textures--}let T=0;function N(L,C){let X=n.get(L);if(L.isVideoTexture&&(function(Q){let z=a.render.frame;h.get(Q)!==z&&(h.set(Q,z),Q.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){let Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Q.complete!==!1)return void ae(X,L,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+C)}let B={[Wa]:r.REPEAT,[_n]:r.CLAMP_TO_EDGE,[Xa]:r.MIRRORED_REPEAT},A={[Tt]:r.NEAREST,[hl]:r.NEAREST_MIPMAP_NEAREST,[sa]:r.NEAREST_MIPMAP_LINEAR,[Jt]:r.LINEAR,[Nh]:r.LINEAR_MIPMAP_NEAREST,[ps]:r.LINEAR_MIPMAP_LINEAR},H={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function G(L,C,X){if(X?(r.texParameteri(L,r.TEXTURE_WRAP_S,B[C.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,B[C.wrapT]),L!==r.TEXTURE_3D&&L!==r.TEXTURE_2D_ARRAY||r.texParameteri(L,r.TEXTURE_WRAP_R,B[C.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,A[C.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,A[C.minFilter])):(r.texParameteri(L,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(L,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),L!==r.TEXTURE_3D&&L!==r.TEXTURE_2D_ARRAY||r.texParameteri(L,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),C.wrapS===_n&&C.wrapT===_n||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(L,r.TEXTURE_MAG_FILTER,I(C.magFilter)),r.texParameteri(L,r.TEXTURE_MIN_FILTER,I(C.minFilter)),C.minFilter!==Tt&&C.minFilter!==Jt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,H[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===Tt||C.minFilter!==sa&&C.minFilter!==ps||C.type===Ln&&e.has("OES_texture_float_linear")===!1||l===!1&&C.type===mr&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(r.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function Z(L,C){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",w));let Q=C.source,z=u.get(Q);z===void 0&&(z={},u.set(Q,z));let Y=(function(y){let M=[];return M.push(y.wrapS),M.push(y.wrapT),M.push(y.wrapR||0),M.push(y.magFilter),M.push(y.minFilter),M.push(y.anisotropy),M.push(y.internalFormat),M.push(y.format),M.push(y.type),M.push(y.generateMipmaps),M.push(y.premultiplyAlpha),M.push(y.flipY),M.push(y.unpackAlignment),M.push(y.colorSpace),M.join()})(C);if(Y!==L.__cacheKey){z[Y]===void 0&&(z[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),z[Y].usedTimes++;let y=z[L.__cacheKey];y!==void 0&&(z[L.__cacheKey].usedTimes--,y.usedTimes===0&&F(C)),L.__cacheKey=Y,L.__webglTexture=z[Y].texture}return X}function ae(L,C,X){let Q=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Q=r.TEXTURE_3D);let z=Z(L,C),Y=C.source;t.bindTexture(Q,L.__webglTexture,r.TEXTURE0+X);let y=n.get(Y);if(Y.version!==y.__version||z===!0){t.activeTexture(r.TEXTURE0+X);let M=ke.getPrimaries(ke.workingColorSpace),E=C.colorSpace===nn?null:ke.getPrimaries(C.colorSpace),D=C.colorSpace===nn||M===E?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let O=(function(_e){return!l&&(_e.wrapS!==_n||_e.wrapT!==_n||_e.minFilter!==Tt&&_e.minFilter!==Jt)})(C)&&f(C.image)===!1,S=v(C.image,O,!1,i.maxTextureSize);S=ue(C,S);let j=f(S)||l,V=s.convert(C.format,C.colorSpace),k,re=s.convert(C.type),de=_(C.internalFormat,V,re,C.colorSpace,C.isVideoTexture);G(Q,C,j);let fe=C.mipmaps,ge=l&&C.isVideoTexture!==!0&&de!==kc,Me=y.__version===void 0||z===!0,me=b(C,S,j);if(C.isDepthTexture)de=r.DEPTH_COMPONENT,l?de=C.type===Ln?r.DEPTH_COMPONENT32F:C.type===Cn?r.DEPTH_COMPONENT24:C.type===ni?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:C.type===Ln&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===ii&&de===r.DEPTH_COMPONENT&&C.type!==ko&&C.type!==Cn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=Cn,re=s.convert(C.type)),C.format===Hi&&de===r.DEPTH_COMPONENT&&(de=r.DEPTH_STENCIL,C.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=ni,re=s.convert(C.type))),Me&&(ge?t.texStorage2D(r.TEXTURE_2D,1,de,S.width,S.height):t.texImage2D(r.TEXTURE_2D,0,de,S.width,S.height,0,V,re,null));else if(C.isDataTexture)if(fe.length>0&&j){ge&&Me&&t.texStorage2D(r.TEXTURE_2D,me,de,fe[0].width,fe[0].height);for(let _e=0,Ee=fe.length;_e<Ee;_e++)k=fe[_e],ge?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,k.width,k.height,V,re,k.data):t.texImage2D(r.TEXTURE_2D,_e,de,k.width,k.height,0,V,re,k.data);C.generateMipmaps=!1}else ge?(Me&&t.texStorage2D(r.TEXTURE_2D,me,de,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,V,re,S.data)):t.texImage2D(r.TEXTURE_2D,0,de,S.width,S.height,0,V,re,S.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ge&&Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,de,fe[0].width,fe[0].height,S.depth);for(let _e=0,Ee=fe.length;_e<Ee;_e++)k=fe[_e],C.format!==tn?V!==null?ge?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,k.width,k.height,S.depth,V,k.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,_e,de,k.width,k.height,S.depth,0,k.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?t.texSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,k.width,k.height,S.depth,V,re,k.data):t.texImage3D(r.TEXTURE_2D_ARRAY,_e,de,k.width,k.height,S.depth,0,V,re,k.data)}else{ge&&Me&&t.texStorage2D(r.TEXTURE_2D,me,de,fe[0].width,fe[0].height);for(let _e=0,Ee=fe.length;_e<Ee;_e++)k=fe[_e],C.format!==tn?V!==null?ge?t.compressedTexSubImage2D(r.TEXTURE_2D,_e,0,0,k.width,k.height,V,k.data):t.compressedTexImage2D(r.TEXTURE_2D,_e,de,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,k.width,k.height,V,re,k.data):t.texImage2D(r.TEXTURE_2D,_e,de,k.width,k.height,0,V,re,k.data)}else if(C.isDataArrayTexture)ge?(Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,de,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,V,re,S.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,de,S.width,S.height,S.depth,0,V,re,S.data);else if(C.isData3DTexture)ge?(Me&&t.texStorage3D(r.TEXTURE_3D,me,de,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,V,re,S.data)):t.texImage3D(r.TEXTURE_3D,0,de,S.width,S.height,S.depth,0,V,re,S.data);else if(C.isFramebufferTexture){if(Me)if(ge)t.texStorage2D(r.TEXTURE_2D,me,de,S.width,S.height);else{let _e=S.width,Ee=S.height;for(let Xe=0;Xe<me;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,de,_e,Ee,0,V,re,null),_e>>=1,Ee>>=1}}else if(fe.length>0&&j){ge&&Me&&t.texStorage2D(r.TEXTURE_2D,me,de,fe[0].width,fe[0].height);for(let _e=0,Ee=fe.length;_e<Ee;_e++)k=fe[_e],ge?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,V,re,k):t.texImage2D(r.TEXTURE_2D,_e,de,V,re,k);C.generateMipmaps=!1}else ge?(Me&&t.texStorage2D(r.TEXTURE_2D,me,de,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,V,re,S)):t.texImage2D(r.TEXTURE_2D,0,de,V,re,S);x(C,j)&&g(Q),y.__version=Y.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function J(L,C,X,Q,z,Y){let y=s.convert(X.format,X.colorSpace),M=s.convert(X.type),E=_(X.internalFormat,y,M,X.colorSpace);if(!n.get(C).__hasExternalTextures){let D=Math.max(1,C.width>>Y),O=Math.max(1,C.height>>Y);z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?t.texImage3D(z,Y,E,D,O,C.depth,0,y,M,null):t.texImage2D(z,Y,E,D,O,0,y,M,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),$(C)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,z,n.get(X).__webglTexture,0,W(C)):(z===r.TEXTURE_2D||z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,z,n.get(X).__webglTexture,Y),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(L,C,X){if(r.bindRenderbuffer(r.RENDERBUFFER,L),C.depthBuffer&&!C.stencilBuffer){let Q=l===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(X||$(C)){let z=C.depthTexture;z&&z.isDepthTexture&&(z.type===Ln?Q=r.DEPTH_COMPONENT32F:z.type===Cn&&(Q=r.DEPTH_COMPONENT24));let Y=W(C);$(C)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Y,Q,C.width,C.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,Q,C.width,C.height)}else r.renderbufferStorage(r.RENDERBUFFER,Q,C.width,C.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,L)}else if(C.depthBuffer&&C.stencilBuffer){let Q=W(C);X&&$(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,C.width,C.height):$(C)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,L)}else{let Q=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let z=0;z<Q.length;z++){let Y=Q[z],y=s.convert(Y.format,Y.colorSpace),M=s.convert(Y.type),E=_(Y.internalFormat,y,M,Y.colorSpace),D=W(C);X&&$(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,D,E,C.width,C.height):$(C)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,D,E,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,E,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ie(L){let C=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");(function(Q,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,Q),!z.depthTexture||!z.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(z.depthTexture).__webglTexture&&z.depthTexture.image.width===z.width&&z.depthTexture.image.height===z.height||(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),N(z.depthTexture,0);let Y=n.get(z.depthTexture).__webglTexture,y=W(z);if(z.depthTexture.format===ii)$(z)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0);else{if(z.depthTexture.format!==Hi)throw new Error("Unknown depthTexture format");$(z)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0,y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0)}})(C.__webglFramebuffer,L)}else if(X){C.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[Q]),C.__webglDepthbuffer[Q]=r.createRenderbuffer(),ee(C.__webglDepthbuffer[Q],L,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=r.createRenderbuffer(),ee(C.__webglDepthbuffer,L,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(L){return Math.min(i.maxSamples,L.samples)}function $(L){let C=n.get(L);return l&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ue(L,C){let X=L.colorSpace,Q=L.format,z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===ja||X!==vn&&X!==nn&&(ke.getTransfer(X)===qe?l===!1?e.has("EXT_sRGB")===!0&&Q===tn?(L.format=ja,L.minFilter=Jt,L.generateMipmaps=!1):C=Ss.sRGBToLinear(C):Q===tn&&z===ti||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}this.allocateTextureUnit=function(){let L=T;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),T+=1,L},this.resetTextureUnits=function(){T=0},this.setTexture2D=N,this.setTexture2DArray=function(L,C){let X=n.get(L);L.version>0&&X.__version!==L.version?ae(X,L,C):t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+C)},this.setTexture3D=function(L,C){let X=n.get(L);L.version>0&&X.__version!==L.version?ae(X,L,C):t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+C)},this.setTextureCube=function(L,C){let X=n.get(L);L.version>0&&X.__version!==L.version?(function(Q,z,Y){if(z.image.length!==6)return;let y=Z(Q,z),M=z.source;t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+Y);let E=n.get(M);if(M.version!==E.__version||y===!0){t.activeTexture(r.TEXTURE0+Y);let D=ke.getPrimaries(ke.workingColorSpace),O=z.colorSpace===nn?null:ke.getPrimaries(z.colorSpace),S=z.colorSpace===nn||D===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,z.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,z.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let j=z.isCompressedTexture||z.image[0].isCompressedTexture,V=z.image[0]&&z.image[0].isDataTexture,k=[];for(let ve=0;ve<6;ve++)k[ve]=j||V?V?z.image[ve].image:z.image[ve]:v(z.image[ve],!1,!0,i.maxCubemapSize),k[ve]=ue(z,k[ve]);let re=k[0],de=f(re)||l,fe=s.convert(z.format,z.colorSpace),ge=s.convert(z.type),Me=_(z.internalFormat,fe,ge,z.colorSpace),me=l&&z.isVideoTexture!==!0,_e=E.__version===void 0||y===!0,Ee,Xe=b(z,re,de);if(G(r.TEXTURE_CUBE_MAP,z,de),j){me&&_e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,Me,re.width,re.height);for(let ve=0;ve<6;ve++){Ee=k[ve].mipmaps;for(let we=0;we<Ee.length;we++){let Pe=Ee[we];z.format!==tn?fe!==null?me?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,0,0,Pe.width,Pe.height,fe,Pe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,Me,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,0,0,Pe.width,Pe.height,fe,ge,Pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,Me,Pe.width,Pe.height,0,fe,ge,Pe.data)}}}else{Ee=z.mipmaps,me&&_e&&(Ee.length>0&&Xe++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,Me,k[0].width,k[0].height));for(let ve=0;ve<6;ve++)if(V){me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,k[ve].width,k[ve].height,fe,ge,k[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Me,k[ve].width,k[ve].height,0,fe,ge,k[ve].data);for(let we=0;we<Ee.length;we++){let Pe=Ee[we].image[ve].image;me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,0,0,Pe.width,Pe.height,fe,ge,Pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,Me,Pe.width,Pe.height,0,fe,ge,Pe.data)}}else{me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,fe,ge,k[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Me,fe,ge,k[ve]);for(let we=0;we<Ee.length;we++){let Pe=Ee[we];me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,0,0,fe,ge,Pe.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,Me,fe,ge,Pe.image[ve])}}}x(z,de)&&g(r.TEXTURE_CUBE_MAP),E.__version=M.version,z.onUpdate&&z.onUpdate(z)}Q.__version=z.version})(X,L,C):t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+C)},this.rebindTextures=function(L,C,X){let Q=n.get(L);C!==void 0&&J(Q.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&ie(L)},this.setupRenderTarget=function(L){let C=L.texture,X=n.get(L),Q=n.get(C);L.addEventListener("dispose",R),L.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=C.version,a.memory.textures++);let z=L.isWebGLCubeRenderTarget===!0,Y=L.isWebGLMultipleRenderTargets===!0,y=f(L)||l;if(z){X.__webglFramebuffer=[];for(let M=0;M<6;M++)if(l&&C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[M]=[];for(let E=0;E<C.mipmaps.length;E++)X.__webglFramebuffer[M][E]=r.createFramebuffer()}else X.__webglFramebuffer[M]=r.createFramebuffer()}else{if(l&&C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let M=0;M<C.mipmaps.length;M++)X.__webglFramebuffer[M]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Y)if(i.drawBuffers){let M=L.texture;for(let E=0,D=M.length;E<D;E++){let O=n.get(M[E]);O.__webglTexture===void 0&&(O.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&L.samples>0&&$(L)===!1){let M=Y?C:[C];X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let E=0;E<M.length;E++){let D=M[E];X.__webglColorRenderbuffer[E]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[E]);let O=s.convert(D.format,D.colorSpace),S=s.convert(D.type),j=_(D.internalFormat,O,S,D.colorSpace,L.isXRRenderTarget===!0),V=W(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,V,j,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+E,r.RENDERBUFFER,X.__webglColorRenderbuffer[E])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(z){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),G(r.TEXTURE_CUBE_MAP,C,y);for(let M=0;M<6;M++)if(l&&C.mipmaps&&C.mipmaps.length>0)for(let E=0;E<C.mipmaps.length;E++)J(X.__webglFramebuffer[M][E],L,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+M,E);else J(X.__webglFramebuffer[M],L,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+M,0);x(C,y)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){let M=L.texture;for(let E=0,D=M.length;E<D;E++){let O=M[E],S=n.get(O);t.bindTexture(r.TEXTURE_2D,S.__webglTexture),G(r.TEXTURE_2D,O,y),J(X.__webglFramebuffer,L,O,r.COLOR_ATTACHMENT0+E,r.TEXTURE_2D,0),x(O,y)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let M=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(l?M=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(M,Q.__webglTexture),G(M,C,y),l&&C.mipmaps&&C.mipmaps.length>0)for(let E=0;E<C.mipmaps.length;E++)J(X.__webglFramebuffer[E],L,C,r.COLOR_ATTACHMENT0,M,E);else J(X.__webglFramebuffer,L,C,r.COLOR_ATTACHMENT0,M,0);x(C,y)&&g(M),t.unbindTexture()}L.depthBuffer&&ie(L)},this.updateRenderTargetMipmap=function(L){let C=f(L)||l,X=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let Q=0,z=X.length;Q<z;Q++){let Y=X[Q];if(x(Y,C)){let y=L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,M=n.get(Y).__webglTexture;t.bindTexture(y,M),g(y),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(l&&L.samples>0&&$(L)===!1){let C=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],X=L.width,Q=L.height,z=r.COLOR_BUFFER_BIT,Y=[],y=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=n.get(L),E=L.isWebGLMultipleRenderTargets===!0;if(E)for(let D=0;D<C.length;D++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let D=0;D<C.length;D++){Y.push(r.COLOR_ATTACHMENT0+D),L.depthBuffer&&Y.push(y);let O=M.__ignoreDepthValues!==void 0&&M.__ignoreDepthValues;if(O===!1&&(L.depthBuffer&&(z|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&(z|=r.STENCIL_BUFFER_BIT)),E&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[D]),O===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[y]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])),E){let S=n.get(C[D]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,S,0)}r.blitFramebuffer(0,0,X,Q,0,0,X,Q,z,r.NEAREST),o&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Y)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),E)for(let D=0;D<C.length;D++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,M.__webglColorRenderbuffer[D]);let O=n.get(C[D]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,O,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=J,this.useMultisampledRTT=$}function Td(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,l=ke.getTransfer(s);if(i===ti)return r.UNSIGNED_BYTE;if(i===Bc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===ko)return r.UNSIGNED_SHORT;if(i===Fc)return r.INT;if(i===Cn)return r.UNSIGNED_INT;if(i===Ln)return r.FLOAT;if(i===mr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===tn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===ii)return r.DEPTH_COMPONENT;if(i===Hi)return r.DEPTH_STENCIL;if(i===ja)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Hc)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Gc)return r.RG_INTEGER;if(i===Vc)return r.RGBA_INTEGER;if(i===aa||i===oa||i===la||i===ca)if(l===qe){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===aa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===aa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===ul||i===dl||i===pl||i===fl){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===ul)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===kc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===ml||i===gl){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===ml)return l===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===gl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===_l||i===vl||i===xl||i===yl||i===Ml||i===Sl||i===bl||i===Tl||i===El||i===wl||i===Al||i===Rl||i===Cl||i===Ll){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===_l)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===ha||i===Pl||i===Il){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===ha)return l===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Ul||i===Dl||i===Nl){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===ha)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===ni?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var oo=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},je=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),x=this._getHandJoint(o,v);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=o.joints["index-finger-tip"],d=o.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;o.inputState.pinching&&u>p+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&u<=p-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return l!==null&&(l.visible=i!==null),c!==null&&(c.visible=s!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lo=class extends Dn{constructor(e,t){super();let n=this,i=null,s=1,a=null,l="local-floor",c=1,o=null,h=null,d=null,u=null,p=null,m=null,v=t.getContextAttributes(),f=null,x=null,g=[],_=[],b=new le,I=null,w=new Lt;w.layers.enable(1),w.viewport=new it;let R=new Lt;R.layers.enable(2),R.viewport=new it;let F=[w,R],T=new oo;T.layers.enable(1),T.layers.enable(2);let N=null,B=null;function A(W){let $=_.indexOf(W.inputSource);if($===-1)return;let ue=g[$];ue!==void 0&&(ue.update(W.inputSource,W.frame,o||a),ue.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",G);for(let W=0;W<g.length;W++){let $=_[W];$!==null&&(_[W]=null,g[W].disconnect($))}N=null,B=null,e.setRenderTarget(f),p=null,u=null,d=null,i=null,x=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function G(W){for(let $=0;$<W.removed.length;$++){let ue=W.removed[$],L=_.indexOf(ue);L>=0&&(_[L]=null,g[L].disconnect(ue))}for(let $=0;$<W.added.length;$++){let ue=W.added[$],L=_.indexOf(ue);if(L===-1){for(let X=0;X<g.length;X++){if(X>=_.length){_.push(ue),L=X;break}if(_[X]===null){_[X]=ue,L=X;break}}if(L===-1)break}let C=g[L];C&&C.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=g[W];return $===void 0&&($=new ur,g[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=g[W];return $===void 0&&($=new ur,g[W]=$),$.getGripSpace()},this.getHand=function(W){let $=g[W];return $===void 0&&($=new ur,g[W]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(W){o=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",H),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new xn(p.framebufferWidth,p.framebufferHeight,{format:tn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let $=null,ue=null,L=null;v.depth&&(L=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?Hi:ii,ue=v.stencil?ni:Cn);let C={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(C),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new xn(u.textureWidth,u.textureHeight,{format:tn,type:ti,depthTexture:new Ls(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=u.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await i.requestReferenceSpace(l),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let Z=new P,ae=new P;function J(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;T.near=R.near=w.near=W.near,T.far=R.far=w.far=W.far,N===T.near&&B===T.far||(i.updateRenderState({depthNear:T.near,depthFar:T.far}),N=T.near,B=T.far);let $=W.parent,ue=T.cameras;J(T,$);for(let L=0;L<ue.length;L++)J(ue[L],$);ue.length===2?(function(L,C,X){Z.setFromMatrixPosition(C.matrixWorld),ae.setFromMatrixPosition(X.matrixWorld);let Q=Z.distanceTo(ae),z=C.projectionMatrix.elements,Y=X.projectionMatrix.elements,y=z[14]/(z[10]-1),M=z[14]/(z[10]+1),E=(z[9]+1)/z[5],D=(z[9]-1)/z[5],O=(z[8]-1)/z[0],S=(Y[8]+1)/Y[0],j=y*O,V=y*S,k=Q/(-O+S),re=k*-O;C.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(re),L.translateZ(k),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();let de=y+k,fe=M+k,ge=j-re,Me=V+(Q-re),me=E*M/fe*de,_e=D*M/fe*de;L.projectionMatrix.makePerspective(ge,Me,me,_e,de,fe),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()})(T,w,R):T.projectionMatrix.copy(w.projectionMatrix),(function(L,C,X){X===null?L.matrix.copy(C.matrixWorld):(L.matrix.copy(X.matrixWorld),L.matrix.invert(),L.matrix.multiply(C.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*gr*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(W,T,$)},this.getCamera=function(){return T},this.getFoveation=function(){if(u!==null||p!==null)return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)};let ee=null,ie=new Yc;ie.setAnimationLoop((function(W,$){if(h=$.getViewerPose(o||a),m=$,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let L=!1;ue.length!==T.cameras.length&&(T.cameras.length=0,L=!0);for(let C=0;C<ue.length;C++){let X=ue[C],Q=null;if(p!==null)Q=p.getViewport(X);else{let Y=d.getViewSubImage(u,X);Q=Y.viewport,C===0&&(e.setRenderTargetTextures(x,Y.colorTexture,u.ignoreDepthValues?void 0:Y.depthStencilTexture),e.setRenderTarget(x))}let z=F[C];z===void 0&&(z=new Lt,z.layers.enable(C),z.viewport=new it,F[C]=z),z.matrix.fromArray(X.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(X.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Q.x,Q.y,Q.width,Q.height),C===0&&(T.matrix.copy(z.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),L===!0&&T.cameras.push(z)}}for(let ue=0;ue<g.length;ue++){let L=_[ue],C=g[ue];L!==null&&C!==void 0&&C.update(L,$,o||a)}ee&&ee(W,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null})),this.setAnimationLoop=function(W){ee=W},this.dispose=function(){}}};function wd(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===At&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===At&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let l=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*l,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,qc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,l,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(o,h){h.gradientMap&&(o.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(o,h){o.specular.value.copy(h.specular),o.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(o,h){o.metalness.value=h.metalness,h.metalnessMap&&(o.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,o.metalnessMapTransform)),o.roughness.value=h.roughness,h.roughnessMap&&(o.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,o.roughnessMapTransform)),e.get(h).envMap&&(o.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(o,h,d){o.ior.value=h.ior,h.sheen>0&&(o.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),o.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(o.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,o.sheenColorMapTransform)),h.sheenRoughnessMap&&(o.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,o.sheenRoughnessMapTransform))),h.clearcoat>0&&(o.clearcoat.value=h.clearcoat,o.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(o.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,o.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(o.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,o.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(o.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,o.clearcoatNormalMapTransform),o.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===At&&o.clearcoatNormalScale.value.negate())),h.iridescence>0&&(o.iridescence.value=h.iridescence,o.iridescenceIOR.value=h.iridescenceIOR,o.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],o.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(o.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,o.iridescenceMapTransform)),h.iridescenceThicknessMap&&(o.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,o.iridescenceThicknessMapTransform))),h.transmission>0&&(o.transmission.value=h.transmission,o.transmissionSamplerMap.value=d.texture,o.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(o.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,o.transmissionMapTransform)),o.thickness.value=h.thickness,h.thicknessMap&&(o.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,o.thicknessMapTransform)),o.attenuationDistance.value=h.attenuationDistance,o.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(o.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(o.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,o.anisotropyMapTransform))),o.specularIntensity.value=h.specularIntensity,o.specularColor.value.copy(h.specularColor),h.specularColorMap&&(o.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,o.specularColorMapTransform)),h.specularIntensityMap&&(o.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,o.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(o,h){h.matcap&&(o.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(o,h){let d=e.get(h).light;o.referencePosition.value.setFromMatrixPosition(d.matrixWorld),o.nearDistance.value=d.shadow.camera.near,o.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(o,h){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,h.map&&(o.map.value=h.map,t(h.map,o.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(o,h){o.dashSize.value=h.dashSize,o.totalSize.value=h.dashSize+h.gapSize,o.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(o,h,d,u){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,o.size.value=h.size*d,o.scale.value=.5*u,h.map&&(o.map.value=h.map,t(h.map,o.uvTransform)),h.alphaMap&&(o.alphaMap.value=h.alphaMap,t(h.alphaMap,o.alphaMapTransform)),h.alphaTest>0&&(o.alphaTest.value=h.alphaTest)})(i,s,a,l):s.isSpriteMaterial?(function(o,h){o.diffuse.value.copy(h.color),o.opacity.value=h.opacity,o.rotation.value=h.rotation,h.map&&(o.map.value=h.map,t(h.map,o.mapTransform)),h.alphaMap&&(o.alphaMap.value=h.alphaMap,t(h.alphaMap,o.alphaMapTransform)),h.alphaTest>0&&(o.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Ad(r,e,t,n){let i={},s={},a=[],l=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(d,u,p,m){let v=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let x=m[f];if(typeof v=="number"||typeof v=="boolean"){if(x!==v)return m[f]=v,!0}else if(x.equals(v)===!1)return x.copy(v),!0}return!1}function o(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(f){let x=f.uniforms,g=0,_=16;for(let I=0,w=x.length;I<w;I++){let R=Array.isArray(x[I])?x[I]:[x[I]];for(let F=0,T=R.length;F<T;F++){let N=R[F],B=Array.isArray(N.value)?N.value:[N.value];for(let A=0,H=B.length;A<H;A++){let G=o(B[A]),Z=g%_;Z!==0&&_-Z<G.boundary&&(g+=_-Z),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=g,g+=G.storage}}}let b=g%_;b>0&&(g+=_-b),f.__size=g,f.__cache={}})(d),p=(function(f){let x=(function(){for(let I=0;I<l;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=x;let g=r.createBuffer(),_=f.__size,b=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,_,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,g),g})(d),i[d.id]=p,d.addEventListener("dispose",h));let m=u.program;n.updateUBOMapping(d,m);let v=e.render.frame;s[d.id]!==v&&((function(f){let x=i[f.id],g=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let b=0,I=g.length;b<I;b++){let w=Array.isArray(g[b])?g[b]:[g[b]];for(let R=0,F=w.length;R<F;R++){let T=w[R];if(c(T,b,R,_)===!0){let N=T.__offset,B=Array.isArray(T.value)?T.value:[T.value],A=0;for(let H=0;H<B.length;H++){let G=B[H],Z=o(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,N+A,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,A),A+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,T.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=v)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var xr=class{constructor(e={}){let{canvas:t=Oh(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),v=null,f=null,x=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=Pn,this.toneMappingExposure=1;let _=this,b=!1,I=0,w=0,R=null,F=-1,T=null,N=new it,B=new it,A=null,H=new Ce(0),G=0,Z=t.width,ae=t.height,J=1,ee=null,ie=null,W=new it(0,0,Z,ae),$=new it(0,0,Z,ae),ue=!1,L=new ki,C=!1,X=!1,Q=null,z=new Le,Y=new le,y=new P,M={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function E(){return R===null?J:1}let D,O,S,j,V,k,re,de,fe,ge,Me,me,_e,Ee,Xe,ve,we,Pe,Gn,Sn,mi,te,ce,Te,q=n;function ze(U,K){for(let ne=0;ne<U.length;ne++){let oe=U[ne],se=t.getContext(oe,K);if(se!==null)return se}return null}try{let U={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ur,!1),t.addEventListener("webglcontextrestored",on,!1),t.addEventListener("webglcontextcreationerror",Qi,!1),q===null){let K=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&K.shift(),q=ze(K,U),q===null)throw ze(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}function et(){D=new lu(q),O=new ru(q,D,e),D.init(O),te=new Td(q,D,O),S=new Sd(q,D,O),j=new uu(q),V=new pd,k=new bd(q,D,S,V,O,te,j),re=new au(_),de=new ou(_),fe=new eu(q,O),ce=new nu(q,D,fe,O),ge=new cu(q,fe,j,ce),Me=new mu(q,ge,fe,j),Gn=new fu(q,O,k),ve=new su(V),me=new dd(_,re,de,D,O,ce,ve),_e=new wd(_,V),Ee=new md,Xe=new yd(D,O),Pe=new tu(_,re,de,S,Me,u,c),we=new Md(_,Me,O),Te=new Ad(q,j,O,S),Sn=new iu(q,D,j,O),mi=new hu(q,D,j,O),j.programs=me.programs,_.capabilities=O,_.extensions=D,_.properties=V,_.renderLists=Ee,_.shadowMap=we,_.state=S,_.info=j}et();let Ye=new lo(_,q);function Ur(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function on(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let U=j.autoReset,K=we.enabled,ne=we.autoUpdate,oe=we.needsUpdate,se=we.type;et(),j.autoReset=U,we.enabled=K,we.autoUpdate=ne,we.needsUpdate=oe,we.type=se}function Qi(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function er(U){let K=U.target;K.removeEventListener("dispose",er),(function(ne){(function(oe){let se=V.get(oe).programs;se!==void 0&&(se.forEach((function(pe){me.releaseProgram(pe)})),oe.isShaderMaterial&&me.releaseShaderCache(oe))})(ne),V.remove(ne)})(K)}function ln(U,K,ne){U.transparent===!0&&U.side===2&&U.forceSinglePass===!1?(U.side=At,U.needsUpdate=!0,Or(U,K,ne),U.side=Un,U.needsUpdate=!0,Or(U,K,ne),U.side=2):Or(U,K,ne)}this.xr=Ye,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let U=D.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=D.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(U){U!==void 0&&(J=U,this.setSize(Z,ae,!1))},this.getSize=function(U){return U.set(Z,ae)},this.setSize=function(U,K,ne=!0){Ye.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=U,ae=K,t.width=Math.floor(U*J),t.height=Math.floor(K*J),ne===!0&&(t.style.width=U+"px",t.style.height=K+"px"),this.setViewport(0,0,U,K))},this.getDrawingBufferSize=function(U){return U.set(Z*J,ae*J).floor()},this.setDrawingBufferSize=function(U,K,ne){Z=U,ae=K,J=ne,t.width=Math.floor(U*ne),t.height=Math.floor(K*ne),this.setViewport(0,0,U,K)},this.getCurrentViewport=function(U){return U.copy(N)},this.getViewport=function(U){return U.copy(W)},this.setViewport=function(U,K,ne,oe){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,K,ne,oe),S.viewport(N.copy(W).multiplyScalar(J).floor())},this.getScissor=function(U){return U.copy($)},this.setScissor=function(U,K,ne,oe){U.isVector4?$.set(U.x,U.y,U.z,U.w):$.set(U,K,ne,oe),S.scissor(B.copy($).multiplyScalar(J).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(U){S.setScissorTest(ue=U)},this.setOpaqueSort=function(U){ee=U},this.setTransparentSort=function(U){ie=U},this.getClearColor=function(U){return U.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(U=!0,K=!0,ne=!0){let oe=0;if(U){let se=!1;if(R!==null){let pe=R.texture.format;se=pe===Vc||pe===Gc||pe===Hc}if(se){let pe=R.texture.type,ye=pe===ti||pe===Cn||pe===ko||pe===ni||pe===Bc||pe===zc,Se=Pe.getClearColor(),Ie=Pe.getClearAlpha(),Ue=Se.r,De=Se.g,Ne=Se.b;ye?(p[0]=Ue,p[1]=De,p[2]=Ne,p[3]=Ie,q.clearBufferuiv(q.COLOR,0,p)):(m[0]=Ue,m[1]=De,m[2]=Ne,m[3]=Ie,q.clearBufferiv(q.COLOR,0,m))}else oe|=q.COLOR_BUFFER_BIT}K&&(oe|=q.DEPTH_BUFFER_BIT),ne&&(oe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ur,!1),t.removeEventListener("webglcontextrestored",on,!1),t.removeEventListener("webglcontextcreationerror",Qi,!1),Ee.dispose(),Xe.dispose(),V.dispose(),re.dispose(),de.dispose(),Me.dispose(),ce.dispose(),Te.dispose(),me.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",Vn),Ye.removeEventListener("sessionend",tr),Q&&(Q.dispose(),Q=null),mt.stop()},this.renderBufferDirect=function(U,K,ne,oe,se,pe){K===null&&(K=M);let ye=se.isMesh&&se.matrixWorld.determinant()<0,Se=(function(st,Nt,wt,Oe,Fe){Nt.isScene!==!0&&(Nt=M),k.resetTextureUnits();let nr=Nt.fog,ta=Oe.isMeshStandardMaterial?Nt.environment:null,vh=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vn,Fr=(Oe.isMeshStandardMaterial?de:re).get(Oe.envMap||ta),xh=Oe.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,yh=!!wt.attributes.tangent&&(!!Oe.normalMap||Oe.anisotropy>0),Mh=!!wt.morphAttributes.position,Sh=!!wt.morphAttributes.normal,bh=!!wt.morphAttributes.color,al=Pn;Oe.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(al=_.toneMapping));let ol=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,Th=ol!==void 0?ol.length:0,He=V.get(Oe),Eh=f.state.lights;if(C===!0&&(X===!0||st!==T)){let Ot=st===T&&Oe.id===F;ve.setState(Oe,st,Ot)}let Xt=!1;Oe.version===He.__version?He.needsLights&&He.lightsStateVersion!==Eh.state.version||He.outputColorSpace!==vh||Fe.isBatchedMesh&&He.batching===!1?Xt=!0:Fe.isBatchedMesh||He.batching!==!0?Fe.isInstancedMesh&&He.instancing===!1?Xt=!0:Fe.isInstancedMesh||He.instancing!==!0?Fe.isSkinnedMesh&&He.skinning===!1?Xt=!0:Fe.isSkinnedMesh||He.skinning!==!0?Fe.isInstancedMesh&&He.instancingColor===!0&&Fe.instanceColor===null||Fe.isInstancedMesh&&He.instancingColor===!1&&Fe.instanceColor!==null||He.envMap!==Fr||Oe.fog===!0&&He.fog!==nr?Xt=!0:He.numClippingPlanes===void 0||He.numClippingPlanes===ve.numPlanes&&He.numIntersection===ve.numIntersection?(He.vertexAlphas!==xh||He.vertexTangents!==yh||He.morphTargets!==Mh||He.morphNormals!==Sh||He.morphColors!==bh||He.toneMapping!==al||O.isWebGL2===!0&&He.morphTargetsCount!==Th)&&(Xt=!0):Xt=!0:Xt=!0:Xt=!0:Xt=!0:(Xt=!0,He.__version=Oe.version);let Wn=He.currentProgram;Xt===!0&&(Wn=Or(Oe,Nt,Fe));let ll=!1,ir=!1,na=!1,gt=Wn.getUniforms(),Xn=He.uniforms;if(S.useProgram(Wn.program)&&(ll=!0,ir=!0,na=!0),Oe.id!==F&&(F=Oe.id,ir=!0),ll||T!==st){gt.setValue(q,"projectionMatrix",st.projectionMatrix),gt.setValue(q,"viewMatrix",st.matrixWorldInverse);let Ot=gt.map.cameraPosition;Ot!==void 0&&Ot.setValue(q,y.setFromMatrixPosition(st.matrixWorld)),O.logarithmicDepthBuffer&&gt.setValue(q,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(Oe.isMeshPhongMaterial||Oe.isMeshToonMaterial||Oe.isMeshLambertMaterial||Oe.isMeshBasicMaterial||Oe.isMeshStandardMaterial||Oe.isShaderMaterial)&&gt.setValue(q,"isOrthographic",st.isOrthographicCamera===!0),T!==st&&(T=st,ir=!0,na=!0)}if(Fe.isSkinnedMesh){gt.setOptional(q,Fe,"bindMatrix"),gt.setOptional(q,Fe,"bindMatrixInverse");let Ot=Fe.skeleton;Ot&&(O.floatVertexTextures?(Ot.boneTexture===null&&Ot.computeBoneTexture(),gt.setValue(q,"boneTexture",Ot.boneTexture,k)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Fe.isBatchedMesh&&(gt.setOptional(q,Fe,"batchingTexture"),gt.setValue(q,"batchingTexture",Fe._matricesTexture,k));let ia=wt.morphAttributes;(ia.position!==void 0||ia.normal!==void 0||ia.color!==void 0&&O.isWebGL2===!0)&&Gn.update(Fe,wt,Wn),(ir||He.receiveShadow!==Fe.receiveShadow)&&(He.receiveShadow=Fe.receiveShadow,gt.setValue(q,"receiveShadow",Fe.receiveShadow)),Oe.isMeshGouraudMaterial&&Oe.envMap!==null&&(Xn.envMap.value=Fr,Xn.flipEnvMap.value=Fr.isCubeTexture&&Fr.isRenderTargetTexture===!1?-1:1),ir&&(gt.setValue(q,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&(jt=na,(Qt=Xn).ambientLightColor.needsUpdate=jt,Qt.lightProbe.needsUpdate=jt,Qt.directionalLights.needsUpdate=jt,Qt.directionalLightShadows.needsUpdate=jt,Qt.pointLights.needsUpdate=jt,Qt.pointLightShadows.needsUpdate=jt,Qt.spotLights.needsUpdate=jt,Qt.spotLightShadows.needsUpdate=jt,Qt.rectAreaLights.needsUpdate=jt,Qt.hemisphereLights.needsUpdate=jt),nr&&Oe.fog===!0&&_e.refreshFogUniforms(Xn,nr),_e.refreshMaterialUniforms(Xn,Oe,J,ae,Q),Fi.upload(q,rl(He),Xn,k));var Qt,jt;if(Oe.isShaderMaterial&&Oe.uniformsNeedUpdate===!0&&(Fi.upload(q,rl(He),Xn,k),Oe.uniformsNeedUpdate=!1),Oe.isSpriteMaterial&&gt.setValue(q,"center",Fe.center),gt.setValue(q,"modelViewMatrix",Fe.modelViewMatrix),gt.setValue(q,"normalMatrix",Fe.normalMatrix),gt.setValue(q,"modelMatrix",Fe.matrixWorld),Oe.isShaderMaterial||Oe.isRawShaderMaterial){let Ot=Oe.uniformsGroups;for(let ra=0,wh=Ot.length;ra<wh;ra++)if(O.isWebGL2){let cl=Ot[ra];Te.update(cl,Wn),Te.bind(cl,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn})(U,K,ne,oe,se);S.setMaterial(oe,ye);let Ie=ne.index,Ue=1;if(oe.wireframe===!0){if(Ie=ge.getWireframeAttribute(ne),Ie===void 0)return;Ue=2}let De=ne.drawRange,Ne=ne.attributes.position,Ke=De.start*Ue,Wt=(De.start+De.count)*Ue;pe!==null&&(Ke=Math.max(Ke,pe.start*Ue),Wt=Math.min(Wt,(pe.start+pe.count)*Ue)),Ie!==null?(Ke=Math.max(Ke,0),Wt=Math.min(Wt,Ie.count)):Ne!=null&&(Ke=Math.max(Ke,0),Wt=Math.min(Wt,Ne.count));let cn=Wt-Ke;if(cn<0||cn===1/0)return;let kn;ce.setup(se,oe,Se,ne,Ie);let $e=Sn;if(Ie!==null&&(kn=fe.get(Ie),$e=mi,$e.setIndex(kn)),se.isMesh)oe.wireframe===!0?(S.setLineWidth(oe.wireframeLinewidth*E()),$e.setMode(q.LINES)):$e.setMode(q.TRIANGLES);else if(se.isLine){let st=oe.linewidth;st===void 0&&(st=1),S.setLineWidth(st*E()),se.isLineSegments?$e.setMode(q.LINES):se.isLineLoop?$e.setMode(q.LINE_LOOP):$e.setMode(q.LINE_STRIP)}else se.isPoints?$e.setMode(q.POINTS):se.isSprite&&$e.setMode(q.TRIANGLES);if(se.isBatchedMesh)$e.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)$e.renderInstances(Ke,cn,se.count);else if(ne.isInstancedBufferGeometry){let st=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Nt=Math.min(ne.instanceCount,st);$e.renderInstances(Ke,cn,Nt)}else $e.render(Ke,cn)},this.compile=function(U,K,ne=null){ne===null&&(ne=U),f=Xe.get(ne),f.init(),g.push(f),ne.traverseVisible((function(se){se.isLight&&se.layers.test(K.layers)&&(f.pushLight(se),se.castShadow&&f.pushShadow(se))})),U!==ne&&U.traverseVisible((function(se){se.isLight&&se.layers.test(K.layers)&&(f.pushLight(se),se.castShadow&&f.pushShadow(se))})),f.setupLights(_._useLegacyLights);let oe=new Set;return U.traverse((function(se){let pe=se.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){let Se=pe[ye];ln(Se,ne,se),oe.add(Se)}else ln(pe,ne,se),oe.add(pe)})),g.pop(),f=null,oe},this.compileAsync=function(U,K,ne=null){let oe=this.compile(U,K,ne);return new Promise((se=>{function pe(){oe.forEach((function(ye){V.get(ye).currentProgram.isReady()&&oe.delete(ye)})),oe.size!==0?setTimeout(pe,10):se(U)}D.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)}))};let bn=null;function Vn(){mt.stop()}function tr(){mt.start()}let mt=new Yc;function Dr(U,K,ne,oe){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)ne=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||L.intersectsSprite(U)){oe&&y.setFromMatrixPosition(U.matrixWorld).applyMatrix4(z);let pe=Me.update(U),ye=U.material;ye.visible&&v.push(U,pe,ye,ne,y.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||L.intersectsObject(U))){let pe=Me.update(U),ye=U.material;if(oe&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),y.copy(U.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),y.copy(pe.boundingSphere.center)),y.applyMatrix4(U.matrixWorld).applyMatrix4(z)),Array.isArray(ye)){let Se=pe.groups;for(let Ie=0,Ue=Se.length;Ie<Ue;Ie++){let De=Se[Ie],Ne=ye[De.materialIndex];Ne&&Ne.visible&&v.push(U,pe,Ne,ne,y.z,De)}}else ye.visible&&v.push(U,pe,ye,ne,y.z,null)}}let se=U.children;for(let pe=0,ye=se.length;pe<ye;pe++)Dr(se[pe],K,ne,oe)}function gi(U,K,ne,oe){let se=U.opaque,pe=U.transmissive,ye=U.transparent;f.setupLightsView(ne),C===!0&&ve.setGlobalState(_.clippingPlanes,ne),pe.length>0&&(function(Se,Ie,Ue,De){if((Ue.isScene===!0?Ue.overrideMaterial:null)!==null)return;let Ke=O.isWebGL2;Q===null&&(Q=new xn(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")?mr:ti,minFilter:ps,samples:Ke?4:0})),_.getDrawingBufferSize(Y),Ke?Q.setSize(Y.x,Y.y):Q.setSize(ys(Y.x),ys(Y.y));let Wt=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(H),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear();let cn=_.toneMapping;_.toneMapping=Pn,Nr(Se,Ue,De),k.updateMultisampleRenderTarget(Q),k.updateRenderTargetMipmap(Q);let kn=!1;for(let $e=0,st=Ie.length;$e<st;$e++){let Nt=Ie[$e],wt=Nt.object,Oe=Nt.geometry,Fe=Nt.material,nr=Nt.group;if(Fe.side===2&&wt.layers.test(De.layers)){let ta=Fe.side;Fe.side=At,Fe.needsUpdate=!0,il(wt,Ue,De,Oe,Fe,nr),Fe.side=ta,Fe.needsUpdate=!0,kn=!0}}kn===!0&&(k.updateMultisampleRenderTarget(Q),k.updateRenderTargetMipmap(Q)),_.setRenderTarget(Wt),_.setClearColor(H,G),_.toneMapping=cn})(se,pe,K,ne),oe&&S.viewport(N.copy(oe)),se.length>0&&Nr(se,K,ne),pe.length>0&&Nr(pe,K,ne),ye.length>0&&Nr(ye,K,ne),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Nr(U,K,ne){let oe=K.isScene===!0?K.overrideMaterial:null;for(let se=0,pe=U.length;se<pe;se++){let ye=U[se],Se=ye.object,Ie=ye.geometry,Ue=oe===null?ye.material:oe,De=ye.group;Se.layers.test(ne.layers)&&il(Se,K,ne,Ie,Ue,De)}}function il(U,K,ne,oe,se,pe){U.onBeforeRender(_,K,ne,oe,se,pe),U.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),se.onBeforeRender(_,K,ne,oe,U,pe),se.transparent===!0&&se.side===2&&se.forceSinglePass===!1?(se.side=At,se.needsUpdate=!0,_.renderBufferDirect(ne,K,oe,se,U,pe),se.side=Un,se.needsUpdate=!0,_.renderBufferDirect(ne,K,oe,se,U,pe),se.side=2):_.renderBufferDirect(ne,K,oe,se,U,pe),U.onAfterRender(_,K,ne,oe,se,pe)}function Or(U,K,ne){K.isScene!==!0&&(K=M);let oe=V.get(U),se=f.state.lights,pe=f.state.shadowsArray,ye=se.state.version,Se=me.getParameters(U,se.state,pe,K,ne),Ie=me.getProgramCacheKey(Se),Ue=oe.programs;oe.environment=U.isMeshStandardMaterial?K.environment:null,oe.fog=K.fog,oe.envMap=(U.isMeshStandardMaterial?de:re).get(U.envMap||oe.environment),Ue===void 0&&(U.addEventListener("dispose",er),Ue=new Map,oe.programs=Ue);let De=Ue.get(Ie);if(De!==void 0){if(oe.currentProgram===De&&oe.lightsStateVersion===ye)return sl(U,Se),De}else Se.uniforms=me.getUniforms(U),U.onBuild(ne,Se,_),U.onBeforeCompile(Se,_),De=me.acquireProgram(Se,Ie),Ue.set(Ie,De),oe.uniforms=Se.uniforms;let Ne=oe.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(Ne.clippingPlanes=ve.uniform),sl(U,Se),oe.needsLights=(function(Ke){return Ke.isMeshLambertMaterial||Ke.isMeshToonMaterial||Ke.isMeshPhongMaterial||Ke.isMeshStandardMaterial||Ke.isShadowMaterial||Ke.isShaderMaterial&&Ke.lights===!0})(U),oe.lightsStateVersion=ye,oe.needsLights&&(Ne.ambientLightColor.value=se.state.ambient,Ne.lightProbe.value=se.state.probe,Ne.directionalLights.value=se.state.directional,Ne.directionalLightShadows.value=se.state.directionalShadow,Ne.spotLights.value=se.state.spot,Ne.spotLightShadows.value=se.state.spotShadow,Ne.rectAreaLights.value=se.state.rectArea,Ne.ltc_1.value=se.state.rectAreaLTC1,Ne.ltc_2.value=se.state.rectAreaLTC2,Ne.pointLights.value=se.state.point,Ne.pointLightShadows.value=se.state.pointShadow,Ne.hemisphereLights.value=se.state.hemi,Ne.directionalShadowMap.value=se.state.directionalShadowMap,Ne.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ne.spotShadowMap.value=se.state.spotShadowMap,Ne.spotLightMatrix.value=se.state.spotLightMatrix,Ne.spotLightMap.value=se.state.spotLightMap,Ne.pointShadowMap.value=se.state.pointShadowMap,Ne.pointShadowMatrix.value=se.state.pointShadowMatrix),oe.currentProgram=De,oe.uniformsList=null,De}function rl(U){if(U.uniformsList===null){let K=U.currentProgram.getUniforms();U.uniformsList=Fi.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function sl(U,K){let ne=V.get(U);ne.outputColorSpace=K.outputColorSpace,ne.batching=K.batching,ne.instancing=K.instancing,ne.instancingColor=K.instancingColor,ne.skinning=K.skinning,ne.morphTargets=K.morphTargets,ne.morphNormals=K.morphNormals,ne.morphColors=K.morphColors,ne.morphTargetsCount=K.morphTargetsCount,ne.numClippingPlanes=K.numClippingPlanes,ne.numIntersection=K.numClipIntersection,ne.vertexAlphas=K.vertexAlphas,ne.vertexTangents=K.vertexTangents,ne.toneMapping=K.toneMapping}mt.setAnimationLoop((function(U){bn&&bn(U)})),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(U){bn=U,Ye.setAnimationLoop(U),U===null?mt.stop():mt.start()},Ye.addEventListener("sessionstart",Vn),Ye.addEventListener("sessionend",tr),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(K),K=Ye.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,K,R),f=Xe.get(U,g.length),f.init(),g.push(f),z.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),L.setFromProjectionMatrix(z),X=this.localClippingEnabled,C=ve.init(this.clippingPlanes,X),v=Ee.get(U,x.length),v.init(),x.push(v),Dr(U,K,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(ee,ie),this.info.render.frame++,C===!0&&ve.beginShadows();let ne=f.state.shadowsArray;if(we.render(ne,U,K),C===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),Pe.render(v,U),f.setupLights(_._useLegacyLights),K.isArrayCamera){let oe=K.cameras;for(let se=0,pe=oe.length;se<pe;se++){let ye=oe[se];gi(v,U,ye,ye.viewport)}}else gi(v,U,K);R!==null&&(k.updateMultisampleRenderTarget(R),k.updateRenderTargetMipmap(R)),U.isScene===!0&&U.onAfterRender(_,U,K),ce.resetDefaultState(),F=-1,T=null,g.pop(),f=g.length>0?g[g.length-1]:null,x.pop(),v=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(U,K,ne){V.get(U.texture).__webglTexture=K,V.get(U.depthTexture).__webglTexture=ne;let oe=V.get(U);oe.__hasExternalTextures=!0,oe.__hasExternalTextures&&(oe.__autoAllocateDepthBuffer=ne===void 0,oe.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,K){let ne=V.get(U);ne.__webglFramebuffer=K,ne.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(U,K=0,ne=0){R=U,I=K,w=ne;let oe=!0,se=null,pe=!1,ye=!1;if(U){let Se=V.get(U);Se.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(q.FRAMEBUFFER,null),oe=!1):Se.__webglFramebuffer===void 0?k.setupRenderTarget(U):Se.__hasExternalTextures&&k.rebindTextures(U,V.get(U.texture).__webglTexture,V.get(U.depthTexture).__webglTexture);let Ie=U.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);let Ue=V.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(se=Array.isArray(Ue[K])?Ue[K][ne]:Ue[K],pe=!0):se=O.isWebGL2&&U.samples>0&&k.useMultisampledRTT(U)===!1?V.get(U).__webglMultisampledFramebuffer:Array.isArray(Ue)?Ue[ne]:Ue,N.copy(U.viewport),B.copy(U.scissor),A=U.scissorTest}else N.copy(W).multiplyScalar(J).floor(),B.copy($).multiplyScalar(J).floor(),A=ue;if(S.bindFramebuffer(q.FRAMEBUFFER,se)&&O.drawBuffers&&oe&&S.drawBuffers(U,se),S.viewport(N),S.scissor(B),S.setScissorTest(A),pe){let Se=V.get(U.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se.__webglTexture,ne)}else if(ye){let Se=V.get(U.texture),Ie=K||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,ne||0,Ie)}F=-1},this.readRenderTargetPixels=function(U,K,ne,oe,se,pe,ye){if(!U||!U.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=V.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){S.bindFramebuffer(q.FRAMEBUFFER,Se);try{let Ie=U.texture,Ue=Ie.format,De=Ie.type;if(Ue!==tn&&te.convert(Ue)!==q.getParameter(q.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ne=De===mr&&(D.has("EXT_color_buffer_half_float")||O.isWebGL2&&D.has("EXT_color_buffer_float"));if(!(De===ti||te.convert(De)===q.getParameter(q.IMPLEMENTATION_COLOR_READ_TYPE)||De===Ln&&(O.isWebGL2||D.has("OES_texture_float")||D.has("WEBGL_color_buffer_float"))||Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=U.width-oe&&ne>=0&&ne<=U.height-se&&q.readPixels(K,ne,oe,se,te.convert(Ue),te.convert(De),pe)}finally{let Ie=R!==null?V.get(R).__webglFramebuffer:null;S.bindFramebuffer(q.FRAMEBUFFER,Ie)}}},this.copyFramebufferToTexture=function(U,K,ne=0){let oe=Math.pow(2,-ne),se=Math.floor(K.image.width*oe),pe=Math.floor(K.image.height*oe);k.setTexture2D(K,0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,U.x,U.y,se,pe),S.unbindTexture()},this.copyTextureToTexture=function(U,K,ne,oe=0){let se=K.image.width,pe=K.image.height,ye=te.convert(ne.format),Se=te.convert(ne.type);k.setTexture2D(ne,0),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,ne.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,ne.unpackAlignment),K.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,oe,U.x,U.y,se,pe,ye,Se,K.image.data):K.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,oe,U.x,U.y,K.mipmaps[0].width,K.mipmaps[0].height,ye,K.mipmaps[0].data):q.texSubImage2D(q.TEXTURE_2D,oe,U.x,U.y,ye,Se,K.image),oe===0&&ne.generateMipmaps&&q.generateMipmap(q.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(U,K,ne,oe,se=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let pe=U.max.x-U.min.x+1,ye=U.max.y-U.min.y+1,Se=U.max.z-U.min.z+1,Ie=te.convert(oe.format),Ue=te.convert(oe.type),De;if(oe.isData3DTexture)k.setTexture3D(oe,0),De=q.TEXTURE_3D;else{if(!oe.isDataArrayTexture&&!oe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");k.setTexture2DArray(oe,0),De=q.TEXTURE_2D_ARRAY}q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,oe.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,oe.unpackAlignment);let Ne=q.getParameter(q.UNPACK_ROW_LENGTH),Ke=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Wt=q.getParameter(q.UNPACK_SKIP_PIXELS),cn=q.getParameter(q.UNPACK_SKIP_ROWS),kn=q.getParameter(q.UNPACK_SKIP_IMAGES),$e=ne.isCompressedTexture?ne.mipmaps[se]:ne.image;q.pixelStorei(q.UNPACK_ROW_LENGTH,$e.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,$e.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,U.min.x),q.pixelStorei(q.UNPACK_SKIP_ROWS,U.min.y),q.pixelStorei(q.UNPACK_SKIP_IMAGES,U.min.z),ne.isDataTexture||ne.isData3DTexture?q.texSubImage3D(De,se,K.x,K.y,K.z,pe,ye,Se,Ie,Ue,$e.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(De,se,K.x,K.y,K.z,pe,ye,Se,Ie,$e.data)):q.texSubImage3D(De,se,K.x,K.y,K.z,pe,ye,Se,Ie,Ue,$e),q.pixelStorei(q.UNPACK_ROW_LENGTH,Ne),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ke),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Wt),q.pixelStorei(q.UNPACK_SKIP_ROWS,cn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,kn),se===0&&oe.generateMipmaps&&q.generateMipmap(De),S.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?k.setTextureCube(U,0):U.isData3DTexture?k.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?k.setTexture2DArray(U,0):k.setTexture2D(U,0),S.unbindTexture()},this.resetState=function(){I=0,w=0,R=null,S.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wo?"display-p3":"srgb",t.unpackColorSpace=ke.workingColorSpace===Xs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?ri:Wc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ri?dt:vn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},co=class extends xr{};co.prototype.isWebGL1Renderer=!0;var Ps=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var hp=new P;var up=new P,dp=new P,pp=new P,fp=new le,mp=new le,gp=new Le,_p=new P,vp=new P,xp=new P,yp=new le,Mp=new le,Sp=new le;var bp=new P,Tp=new P;var Ep=new P,wp=new it,Ap=new it,Rp=new P,Cp=new Le,Lp=new P,Pp=new sn,Ip=new Le,Up=new si;var Dp=new Le,Np=new Le;var Op=new Le,Fp=new Le;var Bp=new Pt,zp=new Le,Hp=new Ve,Gp=new sn;var ho=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Vp=new Le,kp=new Le,Wp=new Le,Xp=new Le,jp=new ki,qp=new Pt,Yp=new sn,Zp=new P,Jp=new ho,Kp=new Ve;var $p=new P,Qp=new P,ef=new Le,tf=new si,nf=new sn;var rf=new P,sf=new P;var af=new Le,of=new si,lf=new sn,cf=new P;var zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let l,c=0,o=s-1;for(;c<=o;)if(i=Math.floor(c+(o-c)/2),l=n[i]-a,l<0)c=i+1;else{if(!(l>0)){o=i;break}o=i-1}if(i=o,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),l=this.getPoint(s),c=t||(a.isVector2?new le:new P);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],s=[],a=[],l=new P,c=new Le;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new P)}s[0]=new P,a[0]=new P;let o=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=o&&(o=h,n.set(1,0,0)),d<=o&&(o=d,n.set(0,1,0)),u<=o&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(i[p-1],i[p]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(ht(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(l,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends zt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let n=t||new le,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let l=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=o-this.aY;c=u*h-p*d+this.aX,o=u*d+p*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends yr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jo(){let r=0,e=0,t=0,n=0;function i(s,a,l,c){r=s,e=l,t=-3*s+3*a-2*l-c,n=2*s-2*a+l+c}return{initCatmullRom:function(s,a,l,c,o){i(a,l,o*(l-s),o*(c-a))},initNonuniformCatmullRom:function(s,a,l,c,o,h,d){let u=(a-s)/o-(l-s)/(o+h)+(l-a)/h,p=(l-a)/h-(c-a)/(h+d)+(c-l)/d;u*=h,p*=h,i(a,l,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var as=new P,Da=new jo,Na=new jo,Oa=new jo,po=class extends zt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,l,c,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:h===0&&o===s-1&&(o=s-2,h=1),this.closed||o>0?l=i[(o-1)%s]:(as.subVectors(i[0],i[1]).add(i[0]),l=as);let d=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?c=i[(o+2)%s]:(as.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=as),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(c),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Da.initNonuniformCatmullRom(l.x,d.x,u.x,c.x,m,v,f),Na.initNonuniformCatmullRom(l.y,d.y,u.y,c.y,m,v,f),Oa.initNonuniformCatmullRom(l.z,d.z,u.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(l.x,d.x,u.x,c.x,this.tension),Na.initCatmullRom(l.y,d.y,u.y,c.y,this.tension),Oa.initCatmullRom(l.z,d.z,u.z,c.z,this.tension));return n.set(Da.calc(h),Na.calc(h),Oa.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ec(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),l=r*r;return(2*t-2*n+s+a)*(r*l)+(-3*t+3*n-2*s-a)*l+s*r+t}function dr(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function pr(r,e,t,n,i){return(function(s,a){let l=1-s;return l*l*l*a})(r,e)+(function(s,a){let l=1-s;return 3*l*l*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Is=class extends zt{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(pr(e,i.x,s.x,a.x,l.x),pr(e,i.y,s.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends zt{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2,l=this.v3;return n.set(pr(e,i.x,s.x,a.x,l.x),pr(e,i.y,s.y,a.y,l.y),pr(e,i.z,s.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Us=class extends zt{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends zt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends zt{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,i.x,s.x,a.x),dr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends zt{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,i.x,s.x,a.x),dr(e,i.y,s.y,a.y),dr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),l=s-a,c=i[a===0?a:a-1],o=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Ec(l,c.x,o.x,h.x,d.x),Ec(l,c.y,o.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Fs=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:po,CubicBezierCurve:Is,CubicBezierCurve3:fo,EllipseCurve:yr,LineCurve:Us,LineCurve3:mo,QuadraticBezierCurve:Ds,QuadraticBezierCurve3:Ns,SplineCurve:Os}),go=class extends zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,l=this.curves[s],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],l=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Fs[i.type]().fromJSON(i))}return this}},Mr=class extends go{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Us(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ds(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let l=new Is(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Os(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,i,s,a,l,c),this}absellipse(e,t,n,i,s,a,l,c){let o=new yr(e,t,n,i,s,a,l,c);if(this.curves.length>0){let d=o.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bs=class r extends Je{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,2*Math.PI);let s=[],a=[],l=[],c=[],o=[],h=1/t,d=new P,u=new le,p=new P,m=new P,v=new P,f=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let g=0;g<=t;g++){let _=n+g*h*i,b=Math.sin(_),I=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*b,d.y=e[w].y,d.z=e[w].x*I,a.push(d.x,d.y,d.z),u.x=g/t,u.y=w/(e.length-1),l.push(u.x,u.y);let R=c[3*w+0]*b,F=c[3*w+1],T=c[3*w+0]*I;o.push(R,F,T)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let b=_+g*e.length,I=b,w=b+e.length,R=b+e.length+1,F=b+1;s.push(I,w,F),s.push(R,F,w)}this.setIndex(s),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(l,2)),this.setAttribute("normal",new xe(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},_o=class r extends Bs{constructor(e=1,t=1,n=4,i=8){let s=new Mr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Sr=class r extends Je{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],l=[],c=[],o=new P,h=new le;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;o.x=e*Math.cos(p),o.y=e*Math.sin(p),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class r extends Je{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,l=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};let o=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,v=[],f=n/2,x=0;function g(_){let b=m,I=new le,w=new P,R=0,F=_===!0?e:t,T=_===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,f*T,0),u.push(0,T,0),p.push(.5,.5),m++;let N=m;for(let B=0;B<=i;B++){let A=B/i*c+l,H=Math.cos(A),G=Math.sin(A);w.x=F*G,w.y=f*T,w.z=F*H,d.push(w.x,w.y,w.z),u.push(0,T,0),I.x=.5*H+.5,I.y=.5*G*T+.5,p.push(I.x,I.y),m++}for(let B=0;B<i;B++){let A=b+B,H=N+B;_===!0?h.push(H,H+1,A):h.push(H+1,H,A),R+=3}o.addGroup(x,R,_===!0?1:2),x+=R}(function(){let _=new P,b=new P,I=0,w=(t-e)/n;for(let R=0;R<=s;R++){let F=[],T=R/s,N=T*(t-e)+e;for(let B=0;B<=i;B++){let A=B/i,H=A*c+l,G=Math.sin(H),Z=Math.cos(H);b.x=N*G,b.y=-T*n+f,b.z=N*Z,d.push(b.x,b.y,b.z),_.set(G,w,Z).normalize(),u.push(_.x,_.y,_.z),p.push(A,1-T),F.push(m++)}v.push(F)}for(let R=0;R<i;R++)for(let F=0;F<s;F++){let T=v[F][R],N=v[F+1][R],B=v[F+1][R+1],A=v[F][R+1];h.push(T,N,A),h.push(N,B,A),I+=6}o.addGroup(x,I,0),x+=I})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vo=class r extends Ht{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,l=2*Math.PI){super(0,e,t,n,i,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ai=class r extends Je{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function l(u,p,m,v){let f=v+1,x=[];for(let g=0;g<=f;g++){x[g]=[];let _=u.clone().lerp(m,g/f),b=p.clone().lerp(m,g/f),I=f-g;for(let w=0;w<=I;w++)x[g][w]=w===0&&g===f?_:_.clone().lerp(b,w/I)}for(let g=0;g<f;g++)for(let _=0;_<2*(f-g)-1;_++){let b=Math.floor(_/2);_%2==0?(c(x[g][b+1]),c(x[g+1][b]),c(x[g][b])):(c(x[g][b+1]),c(x[g+1][b+1]),c(x[g+1][b]))}}function c(u){s.push(u.x,u.y,u.z)}function o(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,v){v<0&&u.x===1&&(a[p]=u.x-1),m.x===0&&m.z===0&&(a[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new P,m=new P,v=new P;for(let f=0;f<t.length;f+=3)o(t[f+0],p),o(t[f+1],m),o(t[f+2],v),l(p,m,v,u)})(i),(function(u){let p=new P;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(u),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(n),(function(){let u=new P;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let v=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-f)}var p;(function(){let m=new P,v=new P,f=new P,x=new P,g=new le,_=new le,b=new le;for(let I=0,w=0;I<s.length;I+=9,w+=6){m.set(s[I+0],s[I+1],s[I+2]),v.set(s[I+3],s[I+4],s[I+5]),f.set(s[I+6],s[I+7],s[I+8]),g.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),b.set(a[w+4],a[w+5]),x.copy(m).add(v).add(f).divideScalar(3);let R=d(x);h(g,w+0,m,R),h(_,w+2,v,R),h(b,w+4,f,R)}})(),(function(){for(let m=0;m<a.length;m+=6){let v=a[m+0],f=a[m+2],x=a[m+4],g=Math.max(v,f,x),_=Math.min(v,f,x);g>.9&&_<.1&&(v<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),x<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(s.slice(),3)),this.setAttribute("uv",new xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},xo=class r extends ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},os=new P,ls=new P,Fa=new P,cs=new ei,yo=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Ni*t),a=e.getIndex(),l=e.getAttribute("position"),c=a?a.count:l.count,o=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<c;m+=3){a?(o[0]=a.getX(m),o[1]=a.getX(m+1),o[2]=a.getX(m+2)):(o[0]=m,o[1]=m+1,o[2]=m+2);let{a:v,b:f,c:x}=cs;if(v.fromBufferAttribute(l,o[0]),f.fromBufferAttribute(l,o[1]),x.fromBufferAttribute(l,o[2]),cs.getNormal(Fa),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let _=(g+1)%3,b=d[g],I=d[_],w=cs[h[g]],R=cs[h[_]],F=`${b}_${I}`,T=`${I}_${b}`;T in u&&u[T]?(Fa.dot(u[T].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(R.x,R.y,R.z)),u[T]=null):F in u||(u[F]={index0:o[g],index1:o[_],normal:Fa.clone()})}}for(let m in u)if(u[m]){let{index0:v,index1:f}=u[m];os.fromBufferAttribute(l,v),ls.fromBufferAttribute(l,f),p.push(os.x,os.y,os.z),p.push(ls.x,ls.y,ls.z)}this.setAttribute("position",new xe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zs=class extends Mr{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Mr().fromJSON(i))}return this}},Rd=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=wc(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let l,c,o,h,d,u,p;if(n&&(s=(function(m,v,f,x){let g=[],_,b,I,w,R;for(_=0,b=v.length;_<b;_++)I=v[_]*x,w=_<b-1?v[_+1]*x:m.length,R=wc(m,I,w,x,!1),R===R.next&&(R.steiner=!0),g.push(Od(R));for(g.sort(Ud),_=0;_<g.length;_++)f=Dd(g[_],f);return f})(r,e,s,t)),r.length>80*t){l=o=r[0],c=h=r[1];for(let m=t;m<i;m+=t)d=r[m],u=r[m+1],d<l&&(l=d),u<c&&(c=u),d>o&&(o=d),u>h&&(h=u);p=Math.max(o-l,h-c),p=p!==0?32767/p:0}return br(s,a,t,l,c,p,0),a};function wc(r,e,t,n,i){let s,a;if(i===(function(l,c,o,h){let d=0;for(let u=c,p=o-h;u<o;u+=h)d+=(l[p]-l[u])*(l[u+1]+l[p+1]),p=u;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Ac(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Ac(s,r[s],r[s+1],a);return a&&qs(a,a.next)&&(Er(a),a=a.next),a}function oi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!qs(n,n.next)&&Qe(n.prev,n,n.next)!==0)n=n.next;else{if(Er(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function br(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=Mo(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,x,g,_,b,I,w,R,F=1;do{for(x=v,v=null,b=null,I=0;x;){for(I++,g=x,w=0,f=0;f<F&&(w++,g=g.nextZ,g);f++);for(R=F;w>0||R>0&&g;)w!==0&&(R===0||!g||x.z<=g.z)?(_=x,x=x.nextZ,w--):(_=g,g=g.nextZ,R--),b?b.nextZ=_:v=_,_.prevZ=b,b=_;x=g}b.nextZ=null,F*=2}while(I>1)})(m)})(r,n,i,s);let l,c,o=r;for(;r.prev!==r.next;)if(l=r.prev,c=r.next,s?Ld(r,n,i,s):Cd(r))e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Er(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?br(r=Pd(oi(r),e,t),e,t,n,i,s,2):a===2&&Id(r,e,t,n,i,s):br(oi(r),e,t,n,i,s,1);break}}function Cd(r){let e=r.prev,t=r,n=r.next;if(Qe(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=i<s?i<a?i:a:s<a?s:a,d=l<c?l<o?l:o:c<o?c:o,u=i>s?i>a?i:a:s>a?s:a,p=l>c?l>o?l:o:c>o?c:o,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Di(i,l,s,c,a,o,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ld(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Qe(i,s,a)>=0)return!1;let l=i.x,c=s.x,o=a.x,h=i.y,d=s.y,u=a.y,p=l<c?l<o?l:o:c<o?c:o,m=h<d?h<u?h:u:d<u?d:u,v=l>c?l>o?l:o:c>o?c:o,f=h>d?h>u?h:u:d>u?d:u,x=Mo(p,m,e,t,n),g=Mo(v,f,e,t,n),_=r.prevZ,b=r.nextZ;for(;_&&_.z>=x&&b&&b.z<=g;){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=f&&_!==i&&_!==a&&Di(l,h,c,d,o,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==i&&b!==a&&Di(l,h,c,d,o,u,b.x,b.y)&&Qe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=f&&_!==i&&_!==a&&Di(l,h,c,d,o,u,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=g;){if(b.x>=p&&b.x<=v&&b.y>=m&&b.y<=f&&b!==i&&b!==a&&Di(l,h,c,d,o,u,b.x,b.y)&&Qe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Pd(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!qs(i,s)&&eh(i,n,n.next,s)&&Tr(i,s)&&Tr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Er(n),Er(n.next),n=r=s),n=n.next}while(n!==r);return oi(n)}function Id(r,e,t,n,i,s){let a=r;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Fd(a,l)){let c=th(a,l);return a=oi(a,a.next),c=oi(c,c.next),br(a,e,t,n,i,s,0),void br(c,e,t,n,i,s,0)}l=l.next}a=a.next}while(a!==r)}function Ud(r,e){return r.x-e.x}function Dd(r,e){let t=(function(i,s){let a,l=s,c=-1/0,o=i.x,h=i.y;do{if(h<=l.y&&h>=l.next.y&&l.next.y!==l.y){let f=l.x+(h-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(f<=o&&f>c&&(c=f,a=l.x<l.next.x?l:l.next,f===o))return a}l=l.next}while(l!==s);if(!a)return null;let d=a,u=a.x,p=a.y,m,v=1/0;l=a;do o>=l.x&&l.x>=u&&o!==l.x&&Di(h<p?o:c,h,u,p,h<p?c:o,h,l.x,l.y)&&(m=Math.abs(h-l.y)/(o-l.x),Tr(l,i)&&(m<v||m===v&&(l.x>a.x||l.x===a.x&&Nd(a,l)))&&(a=l,v=m)),l=l.next;while(l!==d);return a})(r,e);if(!t)return e;let n=th(t,r);return oi(n,n.next),oi(t,t.next)}function Nd(r,e){return Qe(r.prev,r,e.prev)<0&&Qe(e.next,r,r.next)<0}function Mo(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Od(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Di(r,e,t,n,i,s,a,l){return(i-a)*(e-l)>=(r-a)*(s-l)&&(r-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(s-l)>=(i-a)*(n-l)}function Fd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&eh(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Tr(r,e)&&Tr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,l=(t.y+n.y)/2;do i.y>l!=i.next.y>l&&i.next.y!==i.y&&a<(i.next.x-i.x)*(l-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Qe(r.prev,r,e.prev)||Qe(r,e.prev,e))||qs(r,e)&&Qe(r.prev,r,r.next)>0&&Qe(e.prev,e,e.next)>0)}function Qe(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function qs(r,e){return r.x===e.x&&r.y===e.y}function eh(r,e,t,n){let i=us(Qe(r,e,t)),s=us(Qe(r,e,n)),a=us(Qe(t,n,r)),l=us(Qe(t,n,e));return i!==s&&a!==l||!(i!==0||!hs(r,t,e))||!(s!==0||!hs(r,n,e))||!(a!==0||!hs(t,r,n))||!(l!==0||!hs(t,e,n))}function hs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function us(r){return r>0?1:r<0?-1:0}function Tr(r,e){return Qe(r.prev,r,r.next)<0?Qe(r,e,r.next)>=0&&Qe(r,r.prev,e)>=0:Qe(r,e,r.prev)<0||Qe(r,r.next,e)<0}function th(r,e){let t=new So(r.i,r.x,r.y),n=new So(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ac(r,e,t,n){let i=new So(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Er(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function So(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var In=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Rc(e),Cc(n,e);let a=e.length;t.forEach(Rc);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Cc(n,t[c]);let l=Rd(n,i);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};function Rc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Cc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var bo=class r extends Je{constructor(e=new zs([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let l=0,c=e.length;l<c;l++)a(e[l]);function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Bd,_,b,I,w,R,F=!1;x&&(_=x.getSpacedPoints(h),F=!0,u=!1,b=x.computeFrenetFrames(h,!1),I=new P,w=new P,R=new P),u||(f=0,p=0,m=0,v=0);let T=l.extractPoints(o),N=T.shape,B=T.holes;if(!In.isClockWise(N)){N=N.reverse();for(let y=0,M=B.length;y<M;y++){let E=B[y];In.isClockWise(E)&&(B[y]=E.reverse())}}let A=In.triangulateShape(N,B),H=N;for(let y=0,M=B.length;y<M;y++){let E=B[y];N=N.concat(E)}function G(y,M,E){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),y.clone().addScaledVector(M,E)}let Z=N.length,ae=A.length;function J(y,M,E){let D,O,S,j=y.x-M.x,V=y.y-M.y,k=E.x-y.x,re=E.y-y.y,de=j*j+V*V,fe=j*re-V*k;if(Math.abs(fe)>Number.EPSILON){let ge=Math.sqrt(de),Me=Math.sqrt(k*k+re*re),me=M.x-V/ge,_e=M.y+j/ge,Ee=((E.x-re/Me-me)*re-(E.y+k/Me-_e)*k)/(j*re-V*k);D=me+j*Ee-y.x,O=_e+V*Ee-y.y;let Xe=D*D+O*O;if(Xe<=2)return new le(D,O);S=Math.sqrt(Xe/2)}else{let ge=!1;j>Number.EPSILON?k>Number.EPSILON&&(ge=!0):j<-Number.EPSILON?k<-Number.EPSILON&&(ge=!0):Math.sign(V)===Math.sign(re)&&(ge=!0),ge?(D=-V,O=j,S=Math.sqrt(de)):(D=j,O=V,S=Math.sqrt(de/2))}return new le(D/S,O/S)}let ee=[];for(let y=0,M=H.length,E=M-1,D=y+1;y<M;y++,E++,D++)E===M&&(E=0),D===M&&(D=0),ee[y]=J(H[y],H[E],H[D]);let ie=[],W,$=ee.concat();for(let y=0,M=B.length;y<M;y++){let E=B[y];W=[];for(let D=0,O=E.length,S=O-1,j=D+1;D<O;D++,S++,j++)S===O&&(S=0),j===O&&(j=0),W[D]=J(E[D],E[S],E[j]);ie.push(W),$=$.concat(W)}for(let y=0;y<f;y++){let M=y/f,E=p*Math.cos(M*Math.PI/2),D=m*Math.sin(M*Math.PI/2)+v;for(let O=0,S=H.length;O<S;O++){let j=G(H[O],ee[O],D);C(j.x,j.y,-E)}for(let O=0,S=B.length;O<S;O++){let j=B[O];W=ie[O];for(let V=0,k=j.length;V<k;V++){let re=G(j[V],W[V],D);C(re.x,re.y,-E)}}}let ue=m+v;for(let y=0;y<Z;y++){let M=u?G(N[y],$[y],ue):N[y];F?(w.copy(b.normals[0]).multiplyScalar(M.x),I.copy(b.binormals[0]).multiplyScalar(M.y),R.copy(_[0]).add(w).add(I),C(R.x,R.y,R.z)):C(M.x,M.y,0)}for(let y=1;y<=h;y++)for(let M=0;M<Z;M++){let E=u?G(N[M],$[M],ue):N[M];F?(w.copy(b.normals[y]).multiplyScalar(E.x),I.copy(b.binormals[y]).multiplyScalar(E.y),R.copy(_[y]).add(w).add(I),C(R.x,R.y,R.z)):C(E.x,E.y,d/h*y)}for(let y=f-1;y>=0;y--){let M=y/f,E=p*Math.cos(M*Math.PI/2),D=m*Math.sin(M*Math.PI/2)+v;for(let O=0,S=H.length;O<S;O++){let j=G(H[O],ee[O],D);C(j.x,j.y,d+E)}for(let O=0,S=B.length;O<S;O++){let j=B[O];W=ie[O];for(let V=0,k=j.length;V<k;V++){let re=G(j[V],W[V],D);F?C(re.x,re.y+_[h-1].y,_[h-1].x+E):C(re.x,re.y,d+E)}}}function L(y,M){let E=y.length;for(;--E>=0;){let D=E,O=E-1;O<0&&(O=y.length-1);for(let S=0,j=h+2*f;S<j;S++){let V=Z*S,k=Z*(S+1);Q(M+D+V,M+O+V,M+O+k,M+D+k)}}}function C(y,M,E){c.push(y),c.push(M),c.push(E)}function X(y,M,E){z(y),z(M),z(E);let D=i.length/3,O=g.generateTopUV(n,i,D-3,D-2,D-1);Y(O[0]),Y(O[1]),Y(O[2])}function Q(y,M,E,D){z(y),z(M),z(D),z(M),z(E),z(D);let O=i.length/3,S=g.generateSideWallUV(n,i,O-6,O-3,O-2,O-1);Y(S[0]),Y(S[1]),Y(S[3]),Y(S[1]),Y(S[2]),Y(S[3])}function z(y){i.push(c[3*y+0]),i.push(c[3*y+1]),i.push(c[3*y+2])}function Y(y){s.push(y.x),s.push(y.y)}(function(){let y=i.length/3;if(u){let M=0,E=Z*M;for(let D=0;D<ae;D++){let O=A[D];X(O[2]+E,O[1]+E,O[0]+E)}M=h+2*f,E=Z*M;for(let D=0;D<ae;D++){let O=A[D];X(O[0]+E,O[1]+E,O[2]+E)}}else{for(let M=0;M<ae;M++){let E=A[M];X(E[2],E[1],E[0])}for(let M=0;M<ae;M++){let E=A[M];X(E[0]+Z*h,E[1]+Z*h,E[2]+Z*h)}}n.addGroup(y,i.length/3-y,0)})(),(function(){let y=i.length/3,M=0;L(H,M),M+=H.length;for(let E=0,D=B.length;E<D;E++){let O=B[E];L(O,M),M+=O.length}n.addGroup(y,i.length/3-y,1)})()}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let l=t[s];i.shapes.push(l.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let l=t[e.shapes[s]];n.push(l)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Fs[i.type]().fromJSON(i)),new r(n,e.options)}},Bd={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],l=e[3*n],c=e[3*n+1],o=e[3*i],h=e[3*i+1];return[new le(s,a),new le(l,c),new le(o,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],l=e[3*t+1],c=e[3*t+2],o=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],m=e[3*i+2],v=e[3*s],f=e[3*s+1],x=e[3*s+2];return Math.abs(l-h)<Math.abs(a-o)?[new le(a,1-c),new le(o,1-d),new le(u,1-m),new le(v,1-x)]:[new le(l,1-c),new le(h,1-d),new le(p,1-m),new le(f,1-x)]}},li=class r extends ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},wr=class r extends ai{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ji=class r extends Je{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let l=[],c=[],o=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new P,m=new le;for(let v=0;v<=i;v++){for(let f=0;f<=n;f++){let x=s+f/n*a;p.x=d*Math.cos(x),p.y=d*Math.sin(x),c.push(p.x,p.y,p.z),o.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<i;v++){let f=v*(n+1);for(let x=0;x<n;x++){let g=x+f,_=g,b=g+n+1,I=g+n+2,w=g+1;l.push(_,b,w),l.push(b,I,w)}}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},To=class r extends Je{constructor(e=new zs([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],l=0,c=0;if(Array.isArray(e)===!1)o(e);else for(let h=0;h<e.length;h++)o(e[h]),this.addGroup(l,c,h),l+=c,c=0;function o(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;In.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=m.length;f<x;f++){let g=m[f];In.isClockWise(g)===!0&&(m[f]=g.reverse())}let v=In.triangulateShape(p,m);for(let f=0,x=m.length;f<x;f++){let g=m[f];p=p.concat(g)}for(let f=0,x=p.length;f<x;f++){let g=p[f];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,x=v.length;f<x;f++){let g=v[f],_=g[0]+d,b=g[1]+d,I=g[2]+d;n.push(_,b,I),c+=3}}this.setIndex(n),this.setAttribute("position",new xe(i,3)),this.setAttribute("normal",new xe(s,3)),this.setAttribute("uv",new xe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},ci=class r extends Je{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],d=new P,u=new P,p=[],m=[],v=[],f=[];for(let x=0;x<=n;x++){let g=[],_=x/n,b=0;x===0&&a===0?b=.5/t:x===n&&c===Math.PI&&(b=-.5/t);for(let I=0;I<=t;I++){let w=I/t;d.x=-e*Math.cos(i+w*s)*Math.sin(a+_*l),d.y=e*Math.cos(a+_*l),d.z=e*Math.sin(i+w*s)*Math.sin(a+_*l),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(w+b,1-_),g.push(o++)}h.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let _=h[x][g+1],b=h[x][g],I=h[x+1][g],w=h[x+1][g+1];(x!==0||a>0)&&p.push(_,b,w),(x!==n-1||c<Math.PI)&&p.push(b,I,w)}this.setIndex(p),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Eo=class r extends ai{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ar=class r extends Je{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],o=[],h=new P,d=new P,u=new P;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let v=m/i*s,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(v),d.y=(e+t*Math.cos(f))*Math.sin(v),d.z=t*Math.sin(f),l.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),o.push(m/i),o.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let v=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,x=(i+1)*(p-1)+m,g=(i+1)*p+m;a.push(v,f,g),a.push(f,x,g)}this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},wo=class r extends Je{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],o=[],h=[],d=new P,u=new P,p=new P,m=new P,v=new P,f=new P,x=new P;for(let _=0;_<=n;++_){let b=_/n*s*Math.PI*2;g(b,s,a,e,p),g(b+.01,s,a,e,m),f.subVectors(m,p),x.addVectors(m,p),v.crossVectors(f,x),x.crossVectors(v,f),v.normalize(),x.normalize();for(let I=0;I<=i;++I){let w=I/i*Math.PI*2,R=-t*Math.cos(w),F=t*Math.sin(w);d.x=p.x+(R*x.x+F*v.x),d.y=p.y+(R*x.y+F*v.y),d.z=p.z+(R*x.z+F*v.z),c.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),o.push(u.x,u.y,u.z),h.push(_/n),h.push(I/i)}}for(let _=1;_<=n;_++)for(let b=1;b<=i;b++){let I=(i+1)*(_-1)+(b-1),w=(i+1)*_+(b-1),R=(i+1)*_+b,F=(i+1)*(_-1)+b;l.push(I,w,F),l.push(w,R,F)}function g(_,b,I,w,R){let F=Math.cos(_),T=Math.sin(_),N=I/b*_,B=Math.cos(N);R.x=w*(2+B)*.5*F,R.y=w*(2+B)*T*.5,R.z=w*Math.sin(N)*.5}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ao=class r extends Je{constructor(e=new Ns(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new P,c=new P,o=new le,h=new P,d=[],u=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let x=a.normals[f],g=a.binormals[f];for(let _=0;_<=i;_++){let b=_/i*Math.PI*2,I=Math.sin(b),w=-Math.cos(b);c.x=w*x.x+I*g.x,c.y=w*x.y+I*g.y,c.z=w*x.z+I*g.z,c.normalize(),u.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,d.push(l.x,l.y,l.z)}}(function(){for(let f=0;f<t;f++)v(f);v(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let x=0;x<=i;x++)o.x=f/t,o.y=x/i,p.push(o.x,o.y)})(),(function(){for(let f=1;f<=t;f++)for(let x=1;x<=i;x++){let g=(i+1)*(f-1)+(x-1),_=(i+1)*f+(x-1),b=(i+1)*f+x,I=(i+1)*(f-1)+x;m.push(g,_,I),m.push(_,b,I)}})()})(),this.setIndex(m),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Fs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ro=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,s=new P;if(e.index!==null){let a=e.attributes.position,l=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:l.count,materialIndex:0}]);for(let o=0,h=c.length;o<h;++o){let d=c[o],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let v=0;v<3;v++){let f=l.getX(p+v),x=l.getX(p+(v+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,x),Lc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let l=0,c=a.count/3;l<c;l++)for(let o=0;o<3;o++){let h=3*l+o,d=3*l+(o+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Lc(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Lc(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var hf=Object.freeze({__proto__:null,BoxGeometry:xt,CapsuleGeometry:_o,CircleGeometry:Sr,ConeGeometry:vo,CylinderGeometry:Ht,DodecahedronGeometry:xo,EdgesGeometry:yo,ExtrudeGeometry:bo,IcosahedronGeometry:li,LatheGeometry:Bs,OctahedronGeometry:wr,PlaneGeometry:Wi,PolyhedronGeometry:ai,RingGeometry:ji,ShapeGeometry:To,SphereGeometry:ci,TetrahedronGeometry:Eo,TorusGeometry:Ar,TorusKnotGeometry:wo,TubeGeometry:Ao,WireframeGeometry:Ro}),Hs=class extends Nn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ce(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var pt=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ds(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function zd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let l=t[1];e<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,l=i[s],c=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Fl:s=e,l=2*t-n;break;case Bl:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fl:a=e,c=2*n-t;break;case Bl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let o=.5*(n-t),h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),v=m*m,f=v*m,x=-u*f+2*u*v-u*m,g=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*m+1,_=(-1-p)*f+(1.5+p)*v+.5*m,b=p*f-p*v;for(let I=0;I!==l;++I)s[I]=x*a[h+I]+g*a[o+I]+_*a[c+I]+b*a[d+I];return s}},Lo=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==l;++u)s[u]=a[o+u]*d+a[c+u]*h;return s}},Po=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},$t=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(i!==void 0&&zd(i))for(let l=0,c=i.length;l!==c;++l){let o=i[l];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,s=e.length-1,a=1;for(let l=1;l<s;++l){let c=!1,o=e[l];if(o!==e[l+1]&&(l!==1||o!==e[0]))if(i)c=!0;else{let h=l*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let h=l*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};$t.prototype.TimeBufferType=Float32Array,$t.prototype.ValueBufferType=Float32Array,$t.prototype.DefaultInterpolation=ms;var $n=class extends $t{};$n.prototype.ValueTypeName="bool",$n.prototype.ValueBufferType=Array,$n.prototype.DefaultInterpolation=fs,$n.prototype.InterpolantFactoryMethodLinear=void 0,$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends $t{};Io.prototype.ValueTypeName="color";var Uo=class extends $t{};Uo.prototype.ValueTypeName="number";var Do=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(i-t),o=e*l;for(let h=o+l;o!==h;o+=4)rn.slerpFlat(s,0,a,o-l,a,o,c);return s}},fr=class extends $t{InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion",fr.prototype.DefaultInterpolation=ms,fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends $t{};Qn.prototype.ValueTypeName="string",Qn.prototype.ValueBufferType=Array,Qn.prototype.DefaultInterpolation=fs,Qn.prototype.InterpolantFactoryMethodLinear=void 0,Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends $t{};No.prototype.ValueTypeName="vector";var Oo=class{constructor(e,t,n){let i=this,s,a=!1,l=0,c=0,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,l,c),a=!0},this.itemEnd=function(h){l++,i.onProgress!==void 0&&i.onProgress(h,l,c),l===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return o.push(h,d),this},this.removeHandler=function(h){let d=o.indexOf(h);return d!==-1&&o.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=o.length;d<u;d+=2){let p=o[d],m=o[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Hd=new Oo,Fo=class{constructor(e){this.manager=e!==void 0?e:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Vs=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ba=new Le,Pc=new P,Ic=new P,Bo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pc),Ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ic),t.updateMatrixWorld(),Ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var uf=new Le,df=new P,pf=new P;var zo=class extends Bo{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new zo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ff=new Le,mf=new Le,gf=new Le;var _f=new P,vf=new rn,xf=new P,yf=new P;var Mf=new P,Sf=new rn,bf=new P,Tf=new P;var qo="\\[\\]\\.:\\/",Gd=new RegExp("["+qo+"]","g"),za="[^"+qo+"]",Vd="[^"+qo.replace("\\.","")+"]",kd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",za)+/(WCOD+)?/.source.replace("WCOD",Vd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",za)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",za)+"$"),Wd=["material","materials","bones","map"],Ze=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gd,"")}static parseTrackName(e){let t=kd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(o!==void 0){if(e[o]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[o]}}let a=e[i];if(a===void 0){let o=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=class{constructor(r,e,t){let n=t||Ze.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray],Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ef=new Float32Array(1);var ks=class{constructor(e,t,n=0,i=1/0){this.ray=new si(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Ho(e,this,n,t),n.sort(Uc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ho(e[i],this,n,t);return n.sort(Uc),n}};function Uc(r,e){return r.distance-e.distance}function Ho(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)Ho(i[s],e,t,!0)}}var wf=new le;var Af=new P,Rf=new P;var Cf=new P;var Lf=new P,Pf=new Le,If=new Le;var Uf=new P,Df=new Ce,Nf=new Ce;var Of=new P,Ff=new P,Bf=new P;var zf=new P,Hf=new vr;var Gf=new Pt;var Vf=new P;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ft=14997444,Fn=16773595,Cr=12286018,Ji=14855277,Ys=8934712,an=6574919,Xd=9404525,ui=3622724,nh=[5467707,9217092,6916668,10270545],jd={education:3.58,research:3.08,projects:2.85};function ih(r){let e=new je;e.name=r;let t=r==="education",n=r==="research",i=jd[r],s=new Map,a=new pt({color:11394273,opacity:.19,transparent:!0,depthWrite:!1,roughness:.2}),l=new pt({color:16772543,emissive:16761453,emissiveIntensity:1.2}),c=new xt,o=new li(1,0),h=new Ht(1,1,1,12);function d(T,N,B,A,H,G,Z,ae){!N.isMaterial&&!s.has(N)&&s.set(N,new pt({color:N,roughness:.81}));let J=new Ve(T,N.isMaterial?N:s.get(N));return J.position.set(B,A,H),J.scale.set(G,Z,ae),J.castShadow=J.receiveShadow=!J.material.transparent,e.add(J),J}let u=(...T)=>d(c,...T);function p(T,N,B,A,H,G,Z){let ae=Math.hypot(G-A,Z-H),J=u(T,(A+G)/2,(H+Z)/2,N,ae+B/2,B,.018);J.rotation.z=Math.atan2(Z-H,G-A)}function m(T,N,B,A,H){u(ft,T,N+.09,B,A,.18,H),u(5260848,T,N+.18,B,A-.07,.025,H-.07);let G=Math.ceil(A*6);for(let Z=0;Z<G;Z++){let ae=.13+.055*Math.cos(Z*4);d(o,nh[Z%4],T-A/2+(Z+.5)*A/G,N+.21,B+.06*Math.cos(Z*3),.185,ae,H*.45).rotation.z=Z*2.3}}function v(T,N,B,A){for(let H=0;H<A;H++)d(o,nh[H%4],T+.048*(H%2?1:-1),N-H*.086,B,.105-H*.004,.052,.077).rotation.z=H%2?-.71:.71}function f(){let T=t?2.74:n?2.46:2.35;u(t?6717527:n?4618346:6715481,0,T,1.49,.98,.92,.065);let B=(...A)=>A.slice(1).forEach(([H,G],Z)=>{let[ae,J]=A[Z];p(16776934,1.53,.029,ae,T+J,H,T+G)});if(t){for(let A of[-1,1])B([0,.14],[A*.13,.2],[A*.27,.2],[A*.27,-.15],[A*.13,-.15],[0,-.21]),B([A*.33,.14],[A*.33,-.21],[A*.15,-.21],[0,-.26]);B([0,.14],[0,-.21])}else n?(B([-.12,.255],[.12,.255]),B([-.078,.255],[-.078,.08],[-.26,-.21],[-.24,-.25],[.24,-.25],[.26,-.21],[.078,.08],[.078,.255]),B([-.165,-.065],[.165,-.065])):(B([0,.28],[-.25,.14],[-.25,-.14],[0,-.28],[.25,-.14],[.25,.14],[0,.28]),B([-.25,.14],[0,0],[.25,.14]),B([0,0],[0,-.28]))}function x(){u(Ys,0,.9,1.425,1.3,1.8,.2);for(let T of[-1,1])u(Cr,T*.28,.86,1.54,.53,1.65,.06),u(5860968,T*.28,.91,1.58,.44,1.42,.034),u(8955293,T*.28,1.34,1.6,.44,.56,.008),u(Ji,T*.07,.86,1.625,.035,.34,.045),u(ft,T*.678,.92,1.45,.166,1.84,.26),u(l,T*.675,1.03,1.603,.06,.47,.04);u(Fn,0,1.857,1.41,1.68,.11,.58),u(l,0,1.767,1.585,1.077,.067,.045),u(ft,0,.035,1.53,1.22,.07,.25),f()}function g(){u(ft,0,.046,0,5.3,.092,3.28),u(15389356,0,.097,0,5.13,.031,3),u(14267012,0,i/2,-1.498,5.08,i,.16);for(let T=-2;T<=2;T++)u(8165522,T,i*.56,-1.585,.86,i*.56,.04),u(Ji,T,i*.56,-1.613,.037,i*.56,.045),u(an,T,i*.57,-1.616,.86,.045,.045);u(Fn,0,i*.28,-1.608,5,.08,.11);for(let T of[-1,1]){for(let N of[-1.5,1.5])u(ft,2.53*T,i/2,N,.21,i,.22);u(ft,T*2.52,i/2,-1.13,.16,i,.59),u(a,T*2.497,i/2,.28,.022,i-.22,2.25);for(let N of[-.8,-.06,.68,1.365])u(an,T*2.506,i/2,N,.062,i,.046);u(an,T*2.51,t?1.85:2.02,.28,.05,.054,2.3),u(a,T*1.58,i/2,1.393,1.75,i-.2,.03);for(let N of[.76,1.31,1.89,2.42])u(an,T*N,i/2,1.418,.041,i,.068);u(an,T*1.6,t?1.46:2.03,1.424,1.69,.052,.048),u(ft,T*1.6,.19,1.45,1.72,.23,.14),u(l,T*1.58,i-.195,1.21,1.52,.054,.06)}t||u(Cr,0,(i+1.84)/2,1.33,1.5,i-1.84,.2),x()}function _(T,N,B,A,H,G=!1){u(G?Fn:Ji,T,N+.61,B,A,.076,H);for(let Z of[-1,1])u(G?ft:Ys,T+Z*(A/2-.07),N+.29,B,.08,.58,H-.07)}function b(T,N,B){u(ui,T,N+.28,B,.69,.428,.06),u(3102034,T,N+.284,B+.034,.621,.36,.016),u(ui,T,N+.053,B,.081,.104,.075),u(ui,T,N+.014,B,.33,.028,.18);for(let A=0;A<5;A++){let H=[.1,.07,.19,.128,.24][A];u(A%2?16235376:10212277,T-.225+A*.102,N+.15+H/2,B+.048,.057,H,.008)}}function I(T,N,B,A,H){for(let G=0;G<H;G++)u(Cr,T+G*.155,N,B,.075,A,.23),u(Ji,T+G*.155,N,B+.116,.075,A,.016)}function w(){u(ft,0,1.893,0,5.26,.153,3.24),u(Cr,0,2.75,1.34,1.1,1.61,.12);for(let T of[-1,1])u(an,T*1.575,3.145,1.424,1.69,.045,.048),u(l,T*1.58,1.677,1.19,1.52,.052,.059);for(let T of[.11,1.98]){u(Ys,.44,T+.86,-1.335,2.76,.97,.09),u(4481360,.44,T+.86,-1.276,2.64,.85,.04);for(let N of[-1.93,-1.15,1.11,1.93])for(let B of[-.43,.754])_(N,T,B,.629,.42),u(6717019,N,T+.607,B+.493,.39,.263,.065),u(Cr,N,T+.39,B+.37,.39,.077,.315),u(an,N,T+.18,B+.37,.07,.36,.07)}I(-2.31,2.74,1.52,1.54,5),I(1.95,.96,1.52,1.72,4),u(ft,0,3.61,0,5.38,.235,3.35),u(Xd,0,3.731,0,4.99,.01,2.99);for(let T of[-1,1])u(Fn,T*2.58,3.79,0,.2,.133,3.32),u(Fn,0,3.79,T*1.57,5,.133,.18);u(ft,.24,3.795,-.065,2.64,.13,1.54);for(let T=0;T<4;T++)u(10731199,-.695+T*.621,3.877,-.065,.56,.038,1.4);m(-1.69,3.73,-.06,1.04,2.04),m(1.38,3.73,1.161,2.15,.63),v(1.75,3.94,1.59,8),v(2.02,3.94,1.59,5)}function R(){_(-1.44,.11,.79,1.78,.66,!0),u(ft,-1.45,.395,.79,1.6,.57,.53),u(ui,-1.92,.82,.815,.43,.096,.31),u(Fn,-2.052,1.105,.815,.1,.55,.167).rotation.z=-.15,u(ui,-1.874,1.002,.822,.32,.06,.23),u(Fn,-1.928,1.377,.817,.31,.16,.169),d(h,an,-1.84,1.222,.817,.063,.159,.063),d(h,ui,-1.932,1.551,.817,.065,.259,.065).rotation.z=-.55,b(-1.107,.758,.665),_(1.49,.11,.455,1.74,.76,!0);for(let T=0;T<5;T++){let N=.98+T*.224,B=.2+T%3*.081;d(h,10536139,N,.76+B/2,.536,.085,B,.085),d(h,4744822,N,.785+B,.536,.062,.052,.062)}for(let T=0;T<3;T++)u(Fn,-1.36+T*1.47,1.061,-1.104,1.42,1.9,.57),u(7639438,-1.36+T*1.47,1.438,-.811,1.31,.94,.037);u(ft,0,3.123,0,5.36,.21,3.32),u(12236195,0,3.236,0,5,.026,3.04),u(7837849,-.38,3.524,-.372,3.522,.557,1.99);for(let T=0;T<6;T++)u(an,-2.12+T*.697,3.531,.626,.059,.563,.061);u(ft,-.38,3.862,-.372,3.765,.17,2.19),u(l,-.38,3.744,.655,3.47,.038,.06),I(1.68,1.56,1.511,2.94,5),m(1.994,3.23,.043,.86,2.35),m(-1.455,3.23,1.164,2.02,.734),v(-1.87,3.42,1.58,9),v(-2.15,3.42,1.58,6),v(2.41,3.43,1.54,14)}function F(){_(1.52,.11,.8,1.77,.68),_(-1.5,.11,.33,1.61,.85),b(1.21,.76,.72),u(Ji,1.52,1.377,-.807,1.755,1.16,.123);for(let B=0;B<5;B++){let A=.88+B*.299;u(Ys,A,1.34,-.715,.043,.4,.073),u(ui,A,1.55,-.715,.181,.07,.078)}for(let B=0;B<3;B++){let A=B===1?.505:.271;u(B===0?ft:Ji,-1.83+B*.325,.76+A/2,.422,.319,A,.366)}d(o,14651728,1.981,.975,.811,.24,.24,.24),I(-2.42,1.44,1.517,2.74,6);let T=.241,N=Math.tan(T);u(7706002,0,3.249,-1.51,5.14,.821,.161);for(let B of[-1,1]){for(let A=0;A<6;A++){let H=-1.25+A*.5,G=.414-H*N;u(10073781,B*2.506,2.833+G/2,H,.065,G,.502),u(an,B*2.506,2.85+G/2,H-.237,.08,G+.061,.042)}u(ft,B*2.566,3.293,0,.231,.275,3.41).rotation.x=T,u(ft,0,3.293-B*1.54*N,B*1.54,5.12,.275,.254).rotation.x=T}for(let B=0;B<6;B++){let A=-2.028+B*.81;u(B%2?9548220:10665671,A,3.273,0,.806,.1,3.024).rotation.x=T,u(6451309,A-.388,3.341,0,.052,.083,3.047).rotation.x=T,u(12571601,A,3.349-.68*N,.68,.711,.016,.34).rotation.x=T}u(6451309,0,3.341,0,4.92,.083,.062).rotation.x=T,m(1.925,.105,1.387,.881,.39),v(-2.39,2.973,1.569,6)}return g(),t?w():n?R():F(),e}var Gt=14130018,It=15716513,Ut=9788477,Ge=16775662,Vt=15786962,kt=7903617,Be=2505280,be=5464681,lt=14252626,ut=5801634,qd=6394183,rh=10533971,Ki=[kt,lt,It,ut,Ut,10405314,15776856,Vt];function Yo(r,e){let t=new je;t.name=r+"-station-"+e;let n=new xt,i=new Map,s=new ci(1,8,5),a=new Map,l=new P(0,1,0);function c(y,M,E,D,O,S,j,V){if(!a.has(M)){let re=new pt({color:M,roughness:.8});M===16767633&&re.emissive.setHex(16756040),a.set(M,re)}let k=new Ve(y,a.get(M));return k.position.set(E,D,O),k.scale.set(S,j,V),k.castShadow=k.receiveShadow=!0,t.add(k),k}let o=(y,M,E,D,O,S,j)=>c(n,y,M,E,D,O,S,j);function h(y,M,E,D,O,S,j=1){return i.has(j)||i.set(j,new Ht(1,j,1,12)),c(i.get(j),y,M,E,D,O,S,O)}function d(y,M,E,D){let O=new P(...M).lerp(new P(...E),.5),S=new P(...E).sub(new P(...M)),j=h(y,O.x,O.y,O.z,D,S.length());return j.quaternion.setFromUnitVectors(l,S.normalize()),j}let u=(y,M,E,D,O,S,j)=>c(s,y,M,E,D,O,S,j),p=new Ar(1,.12,6,22);function m(y,M,E,D,O,S=1){return c(p,y,M,E,D,O,O*S,O)}function v(y,M,E=.02){for(let D=1;D<M.length;D++)d(y,M[D-1],M[D],E)}function f(y,M,E,D,O,S){let j=t.children.length;o(Ut,y,M,-1.335,E+.08,D+.08,.1),o(O,y,M,-1.268,E,D,.046),S(y,M,-1.225);for(let V of t.children.slice(j))V.userData.backWall=!0}function x(y,M,E=1,D=0){h(Ge,y,D+.21*E,M,.25*E,.42*E,.74),h(Ut,y,D+.425*E,M,.214*E,.012);for(let O=0;O<8;O++){let S=O*2.4,j=E*(.58+O%3*.18),V=Math.cos(S)*.32*E,k=Math.sin(S)*.32*E;u([qd,rh,3765580][O%3],y+V/2,D+.39*E+j/2,M+k/2,E*.105,j*.55,E*.09).quaternion.setFromUnitVectors(l,new P(V,j,k).normalize())}}function g(y,M){let E=t.children.length;for(let k of[-2.51,2.51])o(Vt,k,1.28,-1.49,.19,2.56,.24);o(Vt,0,2.48,-1.42,5.22,.2,.52),o(It,y,1.19,-1.5,M,2.38,.12);let D=r==="projects"?Ut:Gt;for(let k of[-1,1])for(let re=0;re<3;re++){let de=y+k*(M/2-.05-re*.11);o(D,de,1.19,-1.42,.072,2.38,.11)}o(16767633,y,2.346,-1.226,M*.6,.058,.083);let O=y<0?1:-1,S=y+O*M/2,j=Math.abs(2.48*O-S),V=S+O*j/2;o(be,V,1.18,-1.52,.045,2.36,.05);for(let k of[.64,1.92])o(be,V,k,-1.52,j,.045,.05);for(let k of t.children.slice(E))k.userData.backWall=!0;x(O*2.08,-.95,1.12)}function _(y,M,E,D,O=.7,S=Gt,j=be){o(S,y,O-.045,M,E,.09,D);for(let V of[-1,1])for(let k of[-1,1])o(j,y+V*(E/2-.09),(O-.09)/2,M+k*(D/2-.085),.065,O-.09,.065)}function b(y,M,E,D=0,O=!1){o(E,y,D+.405,M,.43,.075,.39),o(E,y,D+.61,M+.18,.43,.37,.065).rotation.x=.1,h(be,y,D+.19,M,.048,.38),o(be,y,D+.037,M,.39,.065,.066),O&&o(be,y,D+.037,M,.065,.065,.39)}function I(y,M,E,D){for(let O=0;O<D;O++){let S=Math.sin(O*4.1)*.21;o(Ki[(O+1)%Ki.length],y,M+.028+O*.06,E,.36,.056,.265).rotation.y=S,o(Ge,y,M+.028+O*.06,E+.008,.35,.036,.265).rotation.y=S}}function w(y,M,E){h(be,y,E+.027,M,.145,.054),d(be,[y,E+.05,M],[y,E+.54,M-.1],.022),d(be,[y,E+.54,M-.1],[y+.25,E+.62,M],.022),h(kt,y+.25,E+.565,M,.075,.125,2.15),h(16767633,y+.25,E+.5,M,.115,.015)}function R(y,M,E,D){for(let O=0;O<5;O++){let S=[.13,.24,.17,.28,.35][O]*D;o(O<3?kt:ut,y+(O-2)*.165*D,M+S/2,E,.115*D,S,.012)}}function F(){g(-.53,3.65),o(Ut,-.53,1.53,-1.325,2.83,1.19,.09),o(3496016,-.53,1.53,-1.265,2.725,1.085,.045),o(Gt,-.53,.94,-1.19,2.86,.064,.22);let y=[[-1.61,1.31,-1.233],[-1.25,1.83,-1.233],[-.91,1.31,-1.233]];y.forEach((M,E)=>d(Ge,M,y[(E+1)%3],.025));for(let M=0;M<3;M++)o(Ge,-.16,1.78-M*.15,-1.23,1-M*.15,.028,.018);for(let M of[-1.55,-.28,.99])for(let E of[-.365,.825])_(M,E,.99,.56,.65,It),b(M,E+.54,kt),I(M-.15,.65,E,1)}function T(){g(.52,3.72),o(be,.52,1.53,-1.29,2.95,1.37,.09),o(Ge,.52,1.53,-1.23,2.82,1.25,.04),R(.95,1.125,-1.2,1.86);for(let y=0;y<3;y++)o(y?be:lt,-.39,1.85-y*.16,-1.2,y?.44:.61,.053,.015);o(Ut,-1.38,.403,-.62,.52,.806,.48),o(Gt,-1.38,.82,-.62,.68,.08,.55).rotation.x=-.15;for(let y of[0,1]){let M=.21+y*.22,E=.18+y*.88;o(Vt,.39,M/2,E,3.48,M,.91),o(It,.39,M-.015,E,3.51,.04,.92);for(let D=0;D<5;D++)b(-.87+D*.635,E,y?kt:5403761,M);o(Vt,-1.76,M/3,E,.73,M*.66,.89)}}function N(){g(-.53,3.71),o(Ut,-.54,1.1,-1.31,3.06,2.2,.18);for(let y of[-2.05,-.54,.97])o(Gt,y,1.1,-1.16,.065,2.2,.46);for(let y=0;y<5;y++){let M=.13+y*.5;if(o(It,-.54,M,-1.15,3.12,.065,.49),y===4)break;if(y!==2)for(let E=0;E<18;E++){let D=.26+.055*((y*3+E*7)%4);o(Ki[(E*3+y)%Ki.length],-1.913+E*.156+(E>8?.094:0),M+.033+D/2,-1.068,.139,D,.228)}}for(let y=0;y<4;y++){let M=-1.66+y*.741;for(let E of[-1,1])d(y%2?ut:lt,[M,1.34,-1.013],[M+E*.16,1.578,-1.013],.034);h(16103740,M,1.311,-1.006,.103,.055).rotation.x=Math.PI/2}for(let y of[-1,0,1]){let M=y*1.19,E=y===0?.88:.6,D=[14064224,15381560,12044500][y+1];o(Vt,M,E/2,.345,1.027,E,.916),o(Gt,M,E,.345,1.071,.073,.963),o(Be,M,E+.108,.345,.451,.145,.389),h(D,M,E+.288,.345,.07,.26,1.6),h(D,M,E+.548,.345,.267,.35,.44);for(let O of[-1,1])m(D,M+O*.23,E+.558,.345,.122,1.08);m(D,M,E+.718,.345,.264).rotation.x=Math.PI/2}}function B(y,M,E,D,O){let S=[0,.03,-.059,.169,-.142,.039,0,-.014,.078,-.074,.016,0];v(O,S.map((j,V)=>[y+D*(V/(S.length-1)-.5),M+j*D,E]),.014*D)}function A(y,M,E,D,O){for(let S of[-1,1])if(u(9743543,y+S*.208*D,M,E,.209*D,.478*D,.024),u(5465461,y+S*.198*D,M,E+.025,.151*D,.361*D,.014),O)for(let j=0;j<3;j++){let V=[[.026,-.29],[.11,-.042],[.281,j*.095+.027],[.218-j*.062,.354]];v([16759147,6548924,8962815][j],V.map(([k,re])=>[y+S*(k+j*.019)*D,M+re*D,E+.055]),D*.021)}else for(let j=0;j<3;j++)u([16742213,16761168,8113151][j],y+S*D*(j===1?.276:.137),M+D*(S*.036+.19*(j-1)),E+.048,D*.075,D*.103,.017)}function H(y,M,E,D,O){let S=M+.19+.31*D,j=E+.075;if(o(be,y,M+.023,E,D*.41,.046,.25),o(be,y,M+.18,E,.099,.36,.063),o(Be,y,S,E,D,D*.611,.096),o(1521212,y,S,E+.051,D*.924,D*.524,.016),O==="tracts"||O==="maps")A(y,S,j+.01,.51*D,O==="tracts");else if(O==="wave")for(let V=0;V<15;V++){let k=.03+.357*Math.abs(Math.sin(V*.89)*Math.sin(V*.224));o(V<8?16690819:16766070,y+(V-7)*D*.054,S,j,D*.035,k*D,.016)}else if(O==="signal")B(y,S,j,D*.82,7400890);else if(O==="code")for(let V=0;V<7;V++){let k=(.24+3*V%5*.092)*D;o([15777653,9360823,10339309][V%3],y+k/2-D*(.38-V%3*.06),S+(3-V)*D*.058,j,k,D*.026,.016)}}function G(y=!1){g(.51,3.74),_(.26,-.235,3.87,1.23,.73,y?It:Gt),o(Vt,1.68,.32,-.24,.68,.64,1.09);for(let M of[.19,.41,.58])o(be,1.68,M,.312,.25,.031,.046);H(-.62,.73,-.54,1.31,"code"),H(.801,.73,-.54,1.31,y?"wave":"signal"),o(Be,.067,.756,.107,.77,.045,.27);for(let M=0;M<3;M++)o(be,.067,.785,.04+M*.068,.713,.008,.036);u(Be,.68,.76,.113,.081,.047,.12),b(.31,.918,y?lt:be,0,!0),x(1.822,-.501,.523,.73),y?(h(Be,-1.14,.764,.134,.213,.067),h(be,-1.14,.97,.134,.034,.36),m(lt,-1.14,1.3,.134,.188,1.19),u(Be,-1.14,1.409,.134,.123,.242,.132),h(be,-1.14,1.385,.134,.132,.052)):(I(-1.267,.73,.047,2),f(.486,1.953,2.93,.55,Be,(M,E,D)=>{for(let O=0;O<3;O++)B(M+(O-1)*.87,E,D,.88,[7855286,16758890,7855286][O])}))}function Z(y,M,E){o(be,y,.355,M,E-.18,.71,.86);for(let D=0;D<4;D++){let O=y+(D-1.5)*(E-.14)/4;o(Ge,O,.401,M,(E-.14)/4-.018,.658,.947),o(be,O,.62,M+.502,.258,.028,.049)}o(Vt,y,.78,M,E,.102,1.064)}function ae(){g(-.45,3.95),Z(0,.328,4.21);for(let y=0;y<2;y++){let M=.975+y*.628;o(Ge,-.53,M,-1.1,2.919,.078,.534);for(let E=0;E<6;E++){let D=-1.729+E*.481,O=E%2?.26:.34;h([13689055,Ge,13426664][E%3],D,M+.04+O/2,-1.05,.128,O),h(E%3?ut:lt,D,M+O+.083,-1.05,.083,.086)}}o(be,1.378,.842,.421,.906,.027,.574),o(Be,1.378,.862,.421,.789,.02,.463),d(be,[1.38,.83,.039],[1.38,1.17,.039],.03),d(be,[1.38,1.17,.039],[1.38,1.17,.32],.03),o(ut,-.042,.905,.486,1.044,.124,.406);for(let y=0;y<6;y++)h(y%2?lt:15776612,-.451+y*.162,1.011,.405,.059,.167);o(Be,-1.269,.874,.331,.886,.081,.369),o(Be,-1.269,1.074,.216,.086,.48,.086),o(Be,-1.269,1.314,.295,.897,.059,.202);for(let y=0;y<4;y++){let M=-1.599+y*.217;d(Ge,[M,1.005,.559],[M,1.543,.281],.039),d(ut,[M,1.316,.402],[M,1.536,.287],.067)}}function J(){g(-.48,3.89),Z(-.31,.122,3.862),H(.736,.831,-.122,1.404,"tracts"),o(be,.746,.852,.402,.699,.047,.187),b(1.293,1.06,be,0,!0),o(Ge,-.977,.915,.115,1.018,.162,.761),o(Be,-.98,.845,.12,.975,.036,.754),d(Ge,[-1.217,1,-.024],[-1.388,1.664,-.035],.141),d(Ge,[-1.388,1.664,-.035],[-.875,1.793,.109],.13),d(Be,[-1.31,1.253,.075],[-1.31,1.253,.264],.122),o(Be,-.906,1.243,.132,.712,.084,.486),h(16767633,-.83,1.043,.13,.185,.079),h(be,-.849,1.623,.12,.179,.119);for(let y of[-.14,0,.14])d(Be,[-.85+y,1.567,.12],[-.85+1.45*y,1.398,.132],.054);h(Ge,-.851,1.793,.124,.195,.232);for(let y of[-.962,-.745])d(be,[y,1.855,.174],[y,2.092,.364],.082),d(Be,[y,2.08,.355],[y,2.198,.449],.098)}function ee(){g(.51,3.74),_(.32,.036,3.97,1.43,.746,It,be),b(.497,1.147,ut,0,!0),o(Vt,-.594,1.216,-.132,1.751,.942,.801),o(Be,-.825,1.225,.286,1.07,.74,.052),B(-.829,1.218,.327,.979,9956486);for(let y=0;y<3;y++)h([ut,lt,be][y],-.042,1.49-y*.27,.313,.092,.098).rotation.x=Math.PI/2;o(3437917,1.118,.79,.22,1.335,.095,.791),o(Be,1.01,.865,.227,.43,.094,.301);for(let y=0;y<5;y++)o(14070893,.85+y*.083,.84,.242,.04,.037,.55),h(y%2?ut:15971140,1.516,.903,.012+y*.115,.047,.153);for(let y of[-1,1])v(y===1?lt:Be,[[.15,.9,.29],[.29,1.093,.447],[.53,1.085,.35+y*.11],[.773,.833,.263+y*.11]],.021);f(.57,1.668,2.83,1.128,2643029,(y,M,E)=>{for(let D of[-1,0,1])v(Ge,[[y-1.2,M+D*.28,E],[y+D*.422,M+D*.28,E],[y+D*.422+.21,M+D*.28+.154,E],[y+1.2,M+D*.28+.154,E]]),m(16303194,y+D*.422,M+D*.28,E+.02,.081)})}function ie(){g(-.49,3.801),f(-.48,1.53,3.044,1.2,2709073,(M,E,D)=>{for(let O of[0,1.047,-1.047])m(Ge,M-.673,E,D,.487,.375).rotation.z=O;u(16107897,M-.673,E,D+.015,.098,.098,.028),B(M+.608,E,D,1.18,Ge);for(let O of[-1,1])o(Ge,M+.621,E+O*.31,D,.918,.033,.019)}),_(-.219,-.22,3.318,.877,.755,Gt),I(-1.414,.755,-.1,3);for(let M=0;M<3;M++)_(-1.405+M*1.431,.886,1.038,.53,.629,It),b(-1.405+M*1.431,1.35,lt);let y=[[.3,1.334,-.177],[-.219,1.054,-.21],[.849,1.052,-.229],[.322,1.777,-.205]];for(let[M,E]of y.entries())M&&d(be,y[0],E,.042),u([ut,Ge,lt,Ge][M],...E,.18,.18,.18);h(be,.3,.954,-.177,.051,.391)}function W(){g(.483,3.743),_(.177,.055,3.829,1.461,.748,Gt),o(Be,.473,.854,.081,1.726,.212,1.211);for(let y of[-1,1])o(be,.473+y*.799,1.578,.003,.098,1.348,.167),o(lt,.473+y*.799,1.578,.096,.083,.251,.086);o(Be,.473,2.211,.003,1.735,.096,.192),o(be,.473,1.598,.084,1.668,.054,.062),o(lt,.507,1.569,.158,.292,.232,.224),h(Be,.507,1.399,.158,.072,.129,.32),o(Ge,.473,.981,.147,1.243,.061,.885);for(let y=0;y<6;y++)h(3710366,.475,1.035+.054*y,.136,.281-y*.028,.056);h(ut,-1.056,1.067,.054,.273,.416).rotation.x=Math.PI/2;for(let y of[-.172,.279])h(be,-1.056,1.067,y,.325,.045).rotation.x=Math.PI/2;h(Ge,-1.056,1.067,.308,.095,.021).rotation.x=Math.PI/2,I(1.692,.748,.281,3)}function $(){g(-.475,3.825),Z(-.093,.201,4.241),f(-.506,1.539,2.968,1.212,2443346,(y,M,E)=>{for(let D of[-1,1]){let O=D<0?16096363:8641500;v(O,[[y-1.14,M+.346*D,E],[y-.568,M+.346*D,E],[y-.234,M,E]],.047),u(O,y-1.14,M+.346*D,E,.11,.11,.022)}v(Ge,[[y-.234,M,E],[y+.177,M,E],[y+.177,M+.312,E],[y+.523,M+.312,E],[y+.523,M-.312,E],[y+.899,M-.312,E],[y+.899,M,E],[y+1.181,M,E]],.042)}),o(be,.1,.927,.21,1.938,.19,.86),o(12312286,.1,1.022,.21,1.775,.084,.758);for(let y of[-1,1]){let M=y<0?15630929:3510203;h(Ge,y*1.481,1.159,.132,.236,.659),h(M,y*1.481,1.431,.132,.248,.159),v(M,[[y*1.481,1.494,.132],[y*1.25,1.739,.132],[y*.638,1.577,.191],[y*.494,1.068,.251],[0,1.068,.251]],.031)}}function ue(){g(-.48,3.813),o(Vt,-.533,.312,-.431,2.25,.622,1.201);let y=(M,E,D,O)=>{h(M,-.533,1.146,D,E,O).rotation.x=Math.PI/2};y(Ge,1.156,-.448,1.328),y(8105652,.84,.254,.105),y(Vt,.751,.322,.064),y(Be,.607,.381,.073),o(Ge,-.533,.417,.908,.735,.832,1.143),o(ut,-.533,.846,.909,.804,.105,1.314),o(Ge,-.533,.947,.91,.91,.109,1.48),o(10931663,-.533,1.039,.891,.805,.094,1.462),_(1.543,.219,1.35,.891,.741,Ge),H(1.531,.741,.148,1.112,"maps")}function L(){g(-.485,3.806),Z(-.093,.047,4.311),h(be,-.832,.978,.107,.909,.293),h(Ge,-.832,1.127,.107,.832,.04),h(13361614,-.832,1.149,.107,.758,.018),m(ut,-.83,1.164,.107,.235).rotation.x=Math.PI/2;for(let y of[-1,1])h(Be,-.829+y*.964,1.515,-.217,.043,1.37);o(be,-.829,2.184,-.217,2.025,.086,.081),o(Be,-.829,2.073,-.061,.388,.213,.492),h(be,-.829,1.867,.048,.109,.257),H(1.139,.831,-.045,1.421,"signal")}function C(){g(-.45,3.85),_(0,.08,4.24,1.4,.78,Gt,Ut),w(-1.78,-.18,.78),f(-.45,1.73,2.98,1.03,Ge,(M,E,D)=>{v(kt,[[M-1.15,E,D],[M-.66,E+.32,D],[M-.11,E,D],[M-.66,E-.32,D],[M-1.15,E,D]],.035),u(Be,M-.66,E,D,.14,.14,.03);for(let O=0;O<4;O++)o([kt,lt,ut,It][O],M+.27+O%2*.45,E+.19-Math.floor(O/2)*.4,D,.39,.34,.03)});let y=-.56;h(be,y,.82,.04,.53,.08),h(It,y,1.16,.04,.36,.61,.82),u(Vt,y,1.55,.04,.48,.59,.45);for(let M of[-1,1])m(Be,y+M*.24,1.63,.46,.214,.82),o(be,y+M*.45,1.63,.21,.04,.07,.52),u(ut,y+M*.24,1.63,.45,.087,.08,.07);o(Be,y,1.63,.47,.12,.042,.038),H(1.01,.78,-.16,1.32,"symbols");for(let M=0;M<3;M++)o([rh,lt,ut][M],.65+M*.36,1.37,-.08,.29,.31,.024);o(Be,1.01,.813,.51,.83,.061,.34)}function X(){g(.46,3.73),f(.45,1.702,3.18,1.31,Be,(y,M,E)=>{for(let D of[-1,0,1])A(y+D,M,E+.033,1.05,!1)}),_(-.28,.22,3.98,1.17,.745,It),H(-1.14,.745,0,1.39,"maps"),H(.35,.745,0,1.39,"signal"),o(Be,-.47,.78,.55,.89,.062,.29),b(-.54,1.16,ut,0,!0),I(1.41,.745,.34,2),x(2.02,.32,.9)}function Q(){g(-.49,3.8),f(-.49,1.8,2.83,.91,Ge,(M,E,D)=>{for(let O=0;O<9;O++)o(O<6?kt:lt,M+(O-4)*.27,E,0+D,.19,.32+.2*Math.sin(O),.04)});let y=-.98;for(let M of[-1,1]){for(let E of[-1,1])o(be,y+M*.57,.4,.28+E*.52,.09,.8,.09);o(Ut,y+M*.66,1.06,.29,.12,.085,1.2),o(be,y+M*.66,.84,.76,.07,.46,.07)}o(Be,y,.7,.29,1.37,.14,1.24),o(ut,y,1.315,-.27,1.28,1.31,.22).rotation.x=-.1;for(let M=0;M<16;M++)o([kt,kt,kt,lt][M%4],y+(M%4-1.5)*.304,.832,.31+(Math.floor(M/4)-1.5)*.274,.293,.116,.264);_(1.07,.04,1.99,1.23,.79,It),H(1.12,.79,-.157,1.54,"signal"),h(be,.51,.888,.43,.138,.18),u(16742226,.51,1.02,.43,.129,.116,.129),I(1.61,.79,.47,2)}function z(){if(e===3){o(Ut,0,.08,0,1.32,.16,.89),o(Gt,0,.575,0,.72,1.03,.54),o(Ut,0,1.11,0,1.59,.126,.97).rotation.x=.3;for(let y of[-1,1]){o(Ge,y*.312,1.206,.021,.606,.095,.76).rotation.x=.3;for(let M=0;M<5;M++)o(M?be:kt,y*.31,1.273-M*.035,-.208+M*.11,.41,.015,.023).rotation.x=.3}}else if(e===4)h(Be,0,.083,0,.46,.16),h(be,0,.621,0,.104,1.18),o(lt,0,1.32,0,1.03,.89,.81),o(Ut,0,1.791,0,1.145,.094,.92),o(Be,0,1.479,.41,.77,.086,.028),o(Ge,0,1.25,.419,.49,.255,.024),v(lt,[[-.24,1.37,.436],[0,1.228,.436],[.24,1.37,.436]],.015);else{o(Ut,0,.7,0,1.72,1.4,.62);for(let y of[.11,.73]){for(let M=0;M<10;M++){let E=.29+M*7%4*.06;o(Ki[(M+(y<.5?3:0))%Ki.length],(M-4.5)*.148,y+E/2,.152,.127,E,.426)}o(Gt,0,y-.04,.043,1.72,.086,.697)}o(It,0,1.42,0,1.82,.1,.76),x(.494,0,.56,1.47),I(-.399,1.47,.02,2)}}return{hub:[null,null,null,z,z,z],education:[F,T,ee,ie,W,N],research:[ae,G,J,$,ue,L],projects:[C,()=>G(!0),X,Q]}[r][e](),t}var Dt=new xt,Lr=new li(1,0),Yd=new wr(1),Zd=new Ht(.69,1,1,7),Jd=new P(0,1,0),Zo=new Map,sh=14997444,Kd=16181201,Zs=6640450,Pr=[5467707,7047746,8954952,10400843,12043359],$d=new pt({color:16773059,emissive:16764022,emissiveIntensity:1.3});function rt(r,e,t,n,i,s,a,l,c){!t.isMaterial&&!Zo.has(t)&&Zo.set(t,new pt({color:t,roughness:.84}));let o=new Ve(e,t.isMaterial?t:Zo.get(t));return o.position.set(n,i,s),o.scale.set(a,l,c),o.castShadow=o.receiveShadow=!0,r.add(o),o}function ah(r){let e=(Math.floor(r*7919)^151447482)>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function oh(r,e){let t=new je;return rt(t,Dt,10785401,0,.027,0,r-.09,.054,e-.09),rt(t,Dt,sh,0,.146,0,r-.015,.198,e-.015),rt(t,Dt,Kd,0,.257,0,r,.037,e),rt(t,Dt,5393711,0,.277,0,r-.112,.012,e-.112),t}function Jo(r=0){let e=oh(.94,.94),t=ah(r),n=t()*Math.PI*2,i=(t()-.5)*.13;function s(o,h,d){let u=h.clone().sub(o),p=o.clone().lerp(h,.5);rt(e,Zd,7950643,p.x,p.y,p.z,d,u.length(),d).quaternion.setFromUnitVectors(Jd,u.normalize())}let a=new P(0,.27,0),l=new P(i,1.07,-.057),c=new P(-i,1.59,.046);s(a,l,.099),s(l,c,.073);for(let o=0;o<10;o++){let h=n+o*2.4,d=o<6?.48+t()*.062:o<9?.3:.056,u=Math.sin(h)*d,p=Math.cos(h)*d,m=(o<6?1.69:o<9?1.94:2.16)+t()*.113,v=o<6?l:c,f=new P(u*.77,m-.296,p*.77);s(v,f,o<6?.048:.034),s(f,new P(u,m,p),.031);let x=(o<6?0:1)+Math.floor(t()*2);rt(e,Lr,Pr[x],u,m,p,.33,.19,.318).rotation.y=h;for(let g=0;g<4;g++){let _=h+g*Math.PI/2,b=u+Math.sin(_)*.169,I=p+Math.cos(_)*.169,w=m+.039+t()*.067;rt(e,Lr,Pr[x+1+g%2],b,w,I,.192,.108,.164).rotation.set(.14,_,t()*.3-.15)}}for(let o=0;o<10;o++){let h=n+o*.628,d=rt(e,Lr,Pr[o%3],.283*Math.cos(h),.319,.283*Math.sin(h),.161,.075+t()*.061,.161);d.rotation.y=h}return e}function di(r=2,e=0){let t=oh(r,.55),n=ah(e),i=Math.ceil(r*4.5);for(let s=0;s<i;s++){let a=i===1?0:(s/(i-1)-.5)*Math.max(0,r-.365),l=(n()-.5)*.092,c=.083+n()*.084,o=Math.floor(n()*3);rt(t,Lr,Pr[o],a,.31,l,.16,c,.206);for(let h=0;h<4;h++){let d=h*Math.PI*.5+n()*.79;rt(t,Yd,Pr[o+1+h%2],a+Math.sin(d)*.085,.344+c*.24,l+Math.cos(d)*.1,.059,c*.94,.059).rotation.set(.62*Math.cos(d),0,-.62*Math.sin(d))}if(s%3!==1)for(let h=0;h<3;h++){let d=h*2.09+n(),u=(s+h)%4===0?15971147:16774362;rt(t,Lr,u,a+Math.cos(d)*.078,.319+c+n()*.036,l+Math.sin(d)*.074,.042,.04,.042)}}return t}function Js(){let r=new je;for(let e of[-.58,.58])rt(r,Dt,sh,e,.153,0,.165,.306,.417),rt(r,Dt,Zs,e,.329,0,.179,.053,.442),rt(r,Dt,Zs,e,.527,-.192,.049,.431,.05).rotation.x=-.122;for(let e=0;e<4;e++)rt(r,Dt,e%2?13405266:14261597,0,.39,e*.116-.174,1.6,.07,.099);for(let e=0;e<2;e++)rt(r,Dt,e?14261597:13208399,0,.579+e*.121,-.155-e*.015,1.6,.107,.054).rotation.x=-.122;return r}function Ko(){let r=new je;return rt(r,Dt,Zs,0,.032,0,.21,.064,.21),rt(r,Dt,9402198,0,.292,0,.16,.476,.16),rt(r,Dt,$d,0,.63,0,.149,.208,.149),rt(r,Dt,Zs,0,.755,0,.181,.05,.181),r}var Qd=Math.PI/9,ep=Math.PI/2,zn=r=>(r%4+4)%4,Bn=r=>Qd+ep*r,$o=[0,0,3];function pi(...r){let e=[{p:$o}],t=[0,0,0];for(let n of r)if(Array.isArray(n))e.push({p:n.map((i,s)=>i+t[s])});else{let{turn:i,depth:s}=n,a=[Math.sin(Bn(i))*s,.76*s,Math.cos(Bn(i))*s];t=t.map((l,c)=>l+a[c]),e.push({p:e.at(-1).p.map((l,c)=>l+a[c]),turn:i})}return e}var Ir=(r,e=1.9)=>({turn:r,depth:e});function Mt(r,e,t,{rise:n=0,bridge:i=!1,approach:s=1.45}={}){let[,a,l]=r.at(-1)??$o,c=[...r];if(n&&c.push([e*1.17,a,l],[e*(1.17+n*2),a+n,l]),i){let o=e<0?3:1,h=1.68;c.push([e*1.83,a,l],Ir(o,h)),t-=Math.abs(Math.sin(Bn(o))*h),s+=Math.cos(Bn(o))*h}return pi(...c,[e*t,a+n,l],[e*t,a+n,l-s])}function lh(r){switch(r){case"hub":{let e=[0,0,5.65];return[pi([-6.8,0,3],[-6.8,0,1]),pi([0,0,1.85],[0,1.05,-.15],[0,1.05,-1.15],Ir(1),[0,1.05,-4.15]),pi([6.8,0,3],[6.8,0,1]),pi(e,[-4.7,0,5.65]),pi(e,[4.7,0,5.65]),pi(e,[0,0,7.35])]}case"education":{let e=[[0,0,1.67],[0,1.55,-1.43],[0,1.55,-4.06]],t=[...e,[0,1.55,-5.06],[0,2.4,-6.76],[0,2.4,-7.52],Ir(2,1.66),[0,2.4,-9.76]];return[Mt([],-1,5.58),Mt([],1,5.58,{rise:.78}),Mt(e,-1,5.09,{bridge:!0}),Mt(e,1,5.09,{bridge:!0}),Mt(t,-1,4.76),Mt(t,1,5.63,{rise:.68})]}case"research":{let e=[[0,0,1.65],[0,1.1,-.55],[0,1.1,-1.31],Ir(2,1.72),[0,1.1,-2.72]],t=[...e,[0,1.1,-3.93],[0,2.85,-7.43],[0,2.85,-9.99]];return[Mt([],-1,5.87),Mt([],1,5.1,{bridge:!0}),Mt(e,1,5.89,{rise:.73}),Mt(e,-1,4.68),Mt(t,-1,5.42,{bridge:!0}),Mt(t,1,5.04)]}case"projects":{let e=[[0,0,1.75],[0,1.28,-.81],[0,1.28,-1.8],Ir(2,1.78),[0,1.28,-3.27]];return[Mt([],1,5.79),Mt([],-1,5.12,{bridge:!0}),Mt(e,-1,4.78,{rise:.68}),Mt(e,1,6.07,{bridge:!0})]}default:throw new Error("Unknown room")}}function ch(r){let e={p:$o,edges:[]},t=[],n=[],i=new Map;for(let[s,a]of r.entries()){let l=e;for(let[c,{p:o,turn:h}]of a.entries()){if(c===0)continue;i.has(l)||i.set(l,new Map);let d=i.get(l),u=o.join(",");if(d.has(u)){l=d.get(u);continue}let p=l.p;n.push({from:p,to:o,turn:h,before:a[c-2]?.p});let m=Math.hypot(o[0]-p[0],o[2]-p[2]),v=h===void 0?Math.max(1,Math.round(m/.84)):1;for(let f=1;f<=v;f++){let x={p:p.map((g,_)=>g+(o[_]-g)*f/v),edges:[]};l.edges.push({to:x,turn:h}),x.edges.push({to:l,turn:h}),l=x}d.set(u,l)}l.index=s,t.push(l)}return{start:e,ends:t,segments:n}}function Qo(r,e,t=null){if(r===e)return[];for(let n of r.edges){if(n.to===t)continue;let i=Qo(n.to,e,r);if(i)return[n,...i]}}function hh(r,e,t,n){let i=null,s=.68;for(let a of r.edges){let l=a.to.p[0]-r.p[0],c=a.to.p[2]-r.p[2];if(a.turn!==void 0){let d=r.edges.find(u=>u!==a).to;l=r.p[0]-d.p[0],c=r.p[2]-d.p[2]}let o=Bn(e),h=((l*Math.cos(o)-c*Math.sin(o))*t+(l*Math.sin(o)+c*Math.cos(o))*n)/Math.hypot(l,c);h>s&&(i=a,s=h)}return i}var $s=15655634,uh=13877162,Ks=16774887,tp=5276773,tl=new xt,Mn=new Ht(1,1,1,48);function tt(r,e,t,n,i,s=0){return e.position.set(t,n,i),e.rotation.y=s,r.add(e),e}function We(r,e,t,n,i,s,a,l,c=tl){let o=new Ve(c,new pt({color:e,roughness:.88}));return o.scale.set(s,a,l),tt(r,o,t,n,i)}function $i(r){let e=new je,t=new Map;r.updateMatrixWorld(!0);let n=new P,i=new Re;r.traverse(s=>{if(!s.isMesh)return;let{geometry:a,material:l}=s,c=s.userData.backWall?"wall":l.transparent?"glass":l.emissive.getHex()?"light":"stone";t.has(c)||t.set(c,{material:l,positions:[],normals:[],colors:[],indices:[]});let{positions:o,normals:h,colors:d,indices:u}=t.get(c),{position:p,normal:m}=a.attributes,v=o.length/3;i.getNormalMatrix(s.matrixWorld);for(let f=0;f<p.count;f++)n.fromBufferAttribute(p,f).applyMatrix4(s.matrixWorld),o.push(n.x,n.y,n.z),n.fromBufferAttribute(m,f).applyMatrix3(i).normalize(),h.push(n.x,n.y,n.z),d.push(l.color.r,l.color.g,l.color.b);if(a.index)for(let f of a.index.array)u.push(f+v);else for(let f=0;f<p.count;f++)u.push(v+f)});for(let[s,a]of t){let l=new Je;for(let[h,d]of[["position",a.positions],["normal",a.normals],["color",a.colors]])l.setAttribute(h,new xe(d,3));l.setIndex(a.indices);let c=a.material.clone();c.vertexColors=!0,c.color.set(16777215);let o=new Ve(l,c);o.name=s,o.castShadow=o.receiveShadow=s!=="glass",e.add(o)}return e}function el(r,e,t,n,i,s){We(r,uh,e,t-.33,n,i-.15,.36,s-.15),We(r,$s,e,t-.133,n,i,.26,s);let a=Math.ceil(i/1.07),l=Math.ceil(s/1.07);for(let c=0;c<a;c++)for(let o=0;o<l;o++)We(r,(c+o)%3===0?16050650:16313823,e-i/2+(c+.5)*i/a,t-.02,n-s/2+(o+.5)*s/l,i/a-.016,.04,s/l-.016)}function dh(r,e,t){let[n,i,s]=e,a=t[0]-n,l=t[2]-s,c=t[1]-i,o=Math.hypot(a,l),h=tt(r,new je,n,i,s,Math.atan2(a,l)),d=c?Math.ceil(c/.16):1;for(let u=1;u<=d;u++){let p=u*c/d,m=(u-.5)*o/d,v=o/d,f=c?.36:.27;We(h,$s,0,p-f/2-.008,m,1.52,f,v+.002),We(h,Ks,0,p-.03,m,1.56,.085,v),We(h,tp,0,p+.024,m,.53,.028,v+.002),c&&We(h,6786934,0,p-c/d/2+.01,m-v/2-.004,.53,c/d+.042,.012)}}function np(r,e,t,n,i){let s=[],a=new pt({color:16757852,emissive:12740375,emissiveIntensity:.4});for(let[o,h]of[[e,-1],[t,1]]){let d=tt(r,new je,...o,n),u=new Ve(tl,a);u.scale.set(1.54,.092,.14),tt(d,u,0,.026,.065*h);for(let p of[-1,1]){let m=new Ve(tl,a);m.scale.set(.085,.065,.38),tt(d,m,.72*p,.025,.19*h)}s.push(d)}let l=new je;dh(l,e,t);let c=$i(l);return c.visible=!1,c.traverse(o=>{o.castShadow=!1}),r.add(c),{turn:i,material:a,ends:s,bridge:c}}function Qs(r,e,t=null){for(let n of r.seams){let i=n.turn===zn(e)||n.turn===t;n.bridge.visible=i,n.material.color.setHex(i?9628592:16756036),n.material.emissive.setHex(i?2338133:13913856)}}function ip(r,e){let t=e?2.84:2.65;We(r,uh,0,-.335,3,t-.12,.36,t-.12,Mn),We(r,$s,0,-.144,3,t,.267,t,Mn),We(r,Ks,0,-.035,3,t-.13,.07,t-.13,Mn);for(let n of[-1,1])e?(tt(r,Js(),n*1.48,0,4.34,Math.PI+n*.67),tt(r,di(1.72,n+2),n*1.79,0,4.65,n*.74),tt(r,Ko(),n*.64,0,4.94)):(tt(r,Js(),n*1.34,0,4.36,Math.PI+n*.68),We(r,11765595,n*.5,.015,5.1,.82,.04,.09)),tt(r,e?Jo(n+5):di(1.12,n+1),n*1.65,0,1.81,n*.37);We(r,5210210,0,.038,3,.85,.025,.85,Mn),We(r,15002842,0,.056,3,.73,.016,.73,Mn),We(r,9285785,0,.066,3,.67,.014,.67,Mn)}function rp(r,e,t){let n=t===1?1:-1,i=e==="research"?12109762:e==="projects"?8939593:10719614,s=new pt({color:9617866,transparent:!0,opacity:.21,depthWrite:!1}),a=n*2.77;for(let c of[-1.51,1.47])We(r,$s,a,1.31,c,.24,2.62,.22);We(r,Ks,a,2.54,0,.29,.19,3.24);let l=We(r,16777215,a,1.2,0,.024,2.4,2.84);l.material=s;for(let c of[-.51,.51])We(r,i,a,1.2,c,.063,2.4,.055);for(let c of[.35,1.82])We(r,i,a,c,0,.065,.045,2.83);if(e==="projects"){for(let o=0;o<6;o++)We(r,i,o-2.5,2.56,-.98,.06,.065,1.18);let c=We(r,16777215,0,2.545,-.98,5.14,.02,1.17);c.material=s,We(r,Ks,0,2.55,-.41,5.25,.12,.12)}for(let c of[-1,1]){let o=c*1.91,h=We(r,16777215,o,.32,2.75,2.17,.61,.04);h.material=s,We(r,i,o,.645,2.75,2.22,.045,.064);for(let d of[-1.07,1.07])We(r,i,o+d,.32,2.75,.045,.65,.055)}}function ph(r){let e=r==="hub",t=lh(r),n=ch(t),i=new je,s=new je,a=[],l=[];ip(s,e);for(let{from:o,to:h,turn:d,before:u}of n.segments)d===void 0?dh(s,o,h):l.push(np(i,o,h,Math.atan2(o[0]-u[0],o[2]-u[2]),d));for(let[o,h]of t.entries()){let[d,u,p]=h.at(-1).p;if(e&&o>=3){let b=o===5?Math.PI:0,I=tt(i,$i(Yo(r,o)),d,u,p-Math.cos(b)*1.05,b),w=new je;el(w,0,0,-.57,3.19,2.82),We(w,6522218,0,.039,.06,.49,.053,.49,Mn),tt(w,di(.97,o),o===3?-1.19:1.19,0,-.8,Math.PI/2);let R=tt(i,$i(w),d,u,p,b);a.push({index:o,model:I,floorModel:R,angle:b,small:!0,anchor:new P(d,u+2.22,I.position.z),floor:new P(d,u,p)});continue}let m=Math.abs(d)>4?Math.sign(d):0,v=-m*.16,f=e?ih(["education","research","projects"][o]):Yo(r,o);e||rp(f,r,m);let x=$i(f);tt(i,x,d-Math.sin(v)*2.29,u,p-Math.cos(v)*2.29,v);let g=new je;el(g,0,0,-1.87,6.85,5.2),We(g,5273182,0,.044,0,.59,.04,.59,Mn),We(g,13689012,0,.067,0,.49,.015,.49,Mn);for(let b of[-1,1]){if(!e){tt(g,di(1.21,o+b+4),b*2.31,0,.02);continue}tt(g,di(1.63,o+b+5),b*2.02,0,.29),tt(g,Ko(),b*.91,0,.32),tt(g,Jo(3+o+b),b*2.91,0,-.99)}if(m){let b=h.at(-2).p;el(s,d,u,(b[2]+p+.8)/2,3.95,b[2]-p+1.68),tt(s,di(2,o+4),d+m*1.62,u,b[2]-.58,Math.PI/2),e&&tt(s,Js(),d,u,b[2]+.78,Math.PI)}let _=tt(i,$i(g),d,u,p,v);a.push({model:x,floorModel:_,anchor:new P(x.position.x,u+(e?4.85:3.42),x.position.z),floor:new P(d,u,p),angle:v,index:o})}let c=$i(s);return i.add(c),{scene:i,map:n,rooms:a,seams:l,pathsModel:c}}function fi(r,e,t){let n=[],i=[],s=[],a=[];function l(u,p,m,v,f,x=0){let g=new Ce(p);u.rotateZ(x).translate(m,v,f);let _=n.length/3,{position:b,normal:I}=u.attributes;n.push(...b.array),i.push(...I.array);for(let w=0;w<b.count;w++)s.push(g.r,g.g,g.b);for(let w of u.index.array)a.push(_+w);u.dispose()}function c(u,p,m,v,f,x,g,_,b=Math.PI){let I=new ci(1,16,10,0,Math.PI*2,0,b);l(I.scale(f,x,g),u,p,m,v,_)}function o(u,p,m,v,f,x,g,_,b){let I=new xt(f,x,g,4,4,4),{position:w,normal:R}=I.attributes,F=new P,T=new P,N=new P(f/2-_,x/2-_,g/2-_),B=N.clone().negate();for(let A=0;A<w.count;A++)F.fromBufferAttribute(w,A),T.copy(F).clamp(B,N),F.sub(T).normalize(),R.setXYZ(A,F.x,F.y,F.z),F.multiplyScalar(_).add(T),w.setXYZ(A,F.x,F.y,F.z);l(I,u,p,m,v,b)}t(c,o);let h=new Je;h.setAttribute("position",new xe(n,3)),h.setAttribute("normal",new xe(i,3)),h.setAttribute("color",new xe(s,3)),h.setIndex(a);let d=new Ve(h,e);d.castShadow=!0,r.add(d)}function Hn(r,e,t,n){let i=new je;return i.position.set(e,t,n),r.add(i),i}function fh(){let r=new je;r.name="Visitor";let e=new pt({vertexColors:!0,roughness:.83}),t=13075540,n=3154212,i=2234657,s=16773849,a=2699588,l=16776176,c=9848097,o=14972454,h=Hn(r,0,.539,0),d=Hn(h,0,0,0),u=Hn(d,0,.568,.015);fi(d,e,(g,_)=>{_(a,0,.017,0,.32,.14,.216,.057),_(s,0,.19,0,.36,.38,.27,.08),g(t,0,.383,0,.089,.078,.085),g(14799799,0,.373,.01,.118,.028,.105),_(c,0,.204,-.163,.324,.348,.136,.063),_(o,0,.21,-.192,.31,.341,.151,.065),_(15635261,0,.15,-.264,.25,.138,.056,.027),_(c,0,.201,-.292,.208,.013,.009,.004),_(16296270,0,.298,-.254,.29,.104,.05,.024),_(s,0,.289,-.281,.069,.033,.007,.003);for(let b of[-1,1])_(o,b*.132,.261,.123,.042,.241,.043,.018,-b*.08),_(o,b*.135,.373,.002,.045,.043,.277,.021),_(c,b*.139,.197,.144,.047,.035,.014,.007)}),fi(u,e,g=>{g(t,0,0,.008,.206,.201,.191);for(let _ of[-1,1])g(t,_*.199,-.014,0,.038,.047,.029),g(i,_*.077,-.015,.186,.015,.024,.011),g(l,_*.077-.003,-.009,.197,.004,.005,.003),g(11295038,_*.113,-.056,.163,.023,.009,.006);g(8865584,0,-.08,.182,.025,.006,.004),g(n,0,.025,-.016,.221,.212,.214,0,1.65),g(n,0,.018,-.071,.212,.192,.163),g(3877159,-.069,.133,.116,.154,.075,.087,.36),g(n,.127,.119,.108,.105,.069,.081,-.64),g(c,0,.118,-.176,.094,.059,.067),g(n,0,.135,-.217,.115,.096,.105)});let p=[-1,1].map(g=>{let _=Hn(h,g*.087,0,0),b=Hn(_,0,-.22,0),I=Hn(b,0,-.22,0),w=Hn(d,g*.206,.312,0),R=Hn(w,0,-.176,0);return fi(_,e,(F,T)=>{T(a,0,-.104,0,.148,.302,.172,.071)}),fi(b,e,(F,T)=>{T(a,0,-.08,0,.13,.285,.149,.061),T(4015963,0,-.177,0,.135,.041,.15,.018),T(s,0,-.216,0,.11,.06,.123,.02)}),fi(I,e,(F,T)=>{T(l,0,-.047,.039,.144,.09,.245,.043),T(14470575,0,-.082,.039,.148,.034,.252,.016),T(11560505,g*.071,-.041,.018,.009,.023,.089,.004)}),fi(w,e,(F,T)=>{T(s,0,-.078,0,.128,.275,.151,.062)}),fi(R,e,(F,T)=>{T(s,0,-.059,0,.115,.219,.134,.055),T(14931645,0,-.148,0,.113,.04,.118,.019),F(t,0,-.194,0,.051,.068,.055)}),{side:g,thigh:_,shin:b,foot:I,arm:w,elbow:R}}),m,v=0,f=0;function x(g,_){let b=Math.max(0,Math.min(.1,g-(m??g)));m=g,v=yt.damp(v,_?1:0,18,b),f+=b*11.8*v;let I=Math.sin(f)*v,w=Math.sin(g*2.6)*(1-v);h.position.y=.539-.044*I*I,d.position.y=.006*w,d.rotation.y=-.094*I,u.rotation.y=.05*I+.053*w,u.rotation.x=.027*w;for(let{side:R,thigh:F,shin:T,foot:N,arm:B,elbow:A}of p){let H=R*I*.19,G=Math.max(0,R*Math.cos(f))*.085*v,Z=h.position.y-.099-G,ae=Math.acos(Math.min(1,Math.hypot(H,Z)/.44));F.rotation.x=-Math.atan2(H,Z)-ae,T.rotation.x=2*ae,N.rotation.x=-F.rotation.x-T.rotation.x,B.rotation.x=.09+R*I*.54,B.rotation.z=R*(.12+.018*w),A.rotation.x=-.19-.28*v}}return x(0,!1),{group:r,update:x}}function mh(r,e,t,n,i){let s=new P,a=(d,u,p)=>(s.set(d,u,p).project(e),{x:(1+s.x)*t/2,y:(1-s.y)*n/2}),l=[];for(let{from:d,to:u}of r.map.segments){let p=Math.ceil(Math.hypot(...u.map((m,v)=>m-d[v]))/.5);for(let m=0;m<=p;m++){let[v,f,x]=d.map((_,b)=>yt.lerp(_,u[b],m/p)),g=a(v,f,x);l.push({x:g.x,top:a(v,f+1.96,x).y-i*.26,bottom:g.y+i*.57})}}let c=r.rooms.map(({bounds:{min:d,max:u},button:p})=>{let m=[];for(let x of[d.x,u.x])for(let g of[d.y,u.y])for(let _ of[d.z,u.z])m.push(a(x,g,_));let v=m.map(x=>x.x),f=m.map(x=>x.y);return{left:Math.min(...v),right:Math.max(...v),top:Math.min(...f),bottom:Math.max(...f),button:p,bw:p.offsetWidth,bh:p.offsetHeight}}),o=[],h=(d,u,p)=>d.left<u.right+p&&d.right>u.left-p&&d.top<u.bottom+p&&d.bottom>u.top-p;for(let d of c){let w=function(R,F,T,N){let B=yt.clamp(R-p/2,5,t-p-5),A=yt.clamp(F-m/2,5,n-m-5),H={left:B,right:B+p,top:A,bottom:A+m,side:T};N+=Math.hypot(B+p/2-R,A+m/2-F);for(let G of o)h(H,G,5)&&(N+=1e4);for(let G of l)G.x>B-i*.55&&G.x<H.right+i*.55&&G.top<H.bottom&&G.bottom>A&&(N+=100);for(let G of c)if(G!==d&&h(H,G,0)){let Z=Math.min(H.right,G.right)-Math.max(H.left,G.left),ae=Math.min(H.bottom,G.bottom)-Math.max(H.top,G.top);N+=150*Z*ae/(p*m)}(!I||N<I.cost)&&(I={...H,cost:N})},{button:u,bw:p,bh:m,left:v,right:f,top:x,bottom:g}=d,_=(v+f)/2,b=(x+g)/2,I;for(let R of[0,-.16,.16,-.35,.35,-.55,.55]){let F=Math.abs(R)*36;w(_+R*p,x-m/2+3,"top",F),w(_+R*p,g+m/2-3,"bottom",F+6),w(v-p/2+4,b+R*m,"left",F+(_<t/2?9:22)),w(f+p/2-4,b+R*m,"right",F+(_>t/2?9:22))}o.push(I),u.dataset.side=I.side,u.style.setProperty("--stem-offset",Math.round(yt.clamp(_-I.left,18,p-18))+"px"),u.style.transform="translate("+Math.round(I.left)+"px,"+Math.round(I.top)+"px)"}}var ea=r=>document.querySelector(r),nl=r=>new P(...r),gh={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]},_h="portfolio-campus/visited-cv-v2";function ap(){try{return new Set(JSON.parse(localStorage.getItem(_h)||"[]"))}catch{return new Set}}function op(r){let e=new xr({antialias:!0,alpha:!0,powerPreference:"low-power"});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.shadowMap.enabled=!0,e.shadowMap.type=Go,e.shadowMap.autoUpdate=!1,r.prepend(e.domElement);let t=new Ps,n=new Xi(-12,12,8,-8,.1,110),i=new Rr(16773076,2.15);i.position.set(-8,17,9),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.1,far:50}),i.shadow.mapSize.set(2048,2048),i.shadow.normalBias=.024,i.shadow.bias=-14e-5;let s=new Rr(16775661,.75);s.position.set(7,5,-6);let a=new Vs(16776438,16376774,1.62);t.add(a,i,s);for(let c of[a,i,s])c.layers.enable(1);let l=new Ve(new Wi(120,120),new Hs({opacity:.115,color:4799280}));return l.rotation.x=-Math.PI/2,l.position.y=-1.2,l.receiveShadow=!0,t.add(l),{renderer:e,scene:t,camera:n}}function lp(r){let e=[];for(let t of r.rooms){let{x:n,y:i,z:s}=t.floor,a=t.small?[-1.7,1.7]:[-3.8,3.8],l=t.small?[-2,2]:[-5.05,.95];for(let o of a)for(let h of l)e.push(new P(n+o,i-.45,s+h));let c=new Pt().setFromObject(t.model);t.bounds=c;for(let o of[c.min.x,c.max.x])for(let h of[c.min.z,c.max.z])e.push(new P(o,c.max.y,h));e.push(t.anchor)}for(let t of[-2.85,2.85])e.push(new P(t,-.5,5.85));for(let t of[-8.75,8.75])e.push(new P(t,-.5,4.2));return e}function am({sections:r,openItem:e,extras:t,onTilt:n,onMarkers:i,onProgress:s,onHint:a}){let l=ea("#scene"),c=ea("#markers"),o={min:38,max:75,defaultValue:50},{renderer:h,scene:d,camera:u}=op(l),p=fh(),m=ap(),v=new Map,f=new Ve(new ji(.41,.48,48),new On({color:16775920,side:Vo}));f.rotation.x=-Math.PI/2,f.position.y=.018,p.group.add(f);let x=new Ve(new ji(.47,.54,48),new On({color:2314299,side:Vo}));x.rotation.x=-Math.PI/2,x.position.y=.018,p.group.add(x),d.add(p.group);let g=new Ve(new Sr(.34,28),new On({color:4796453,opacity:.23,transparent:!0}));g.rotation.x=-Math.PI/2,g.position.y=.01,p.group.add(g),p.group.traverse(te=>{te.castShadow=!1,te.layers.set(1)}),h.autoClear=!1;let _=matchMedia("(prefers-reduced-motion: reduce)"),b=Object.keys(r),I=new ks,w=new Set,R,F,T,N,B=[],A=null,H=!1,G=0,Z=0,ae=null,J=null,ee=0,ie=0,W,$,ue,L=0,C=null,X=0,Q=!0,z=null,Y=Number(o.defaultValue);function y(te){Y=yt.clamp(te,Number(o.min),Number(o.max)),n(Math.round(Y)),Q=!0}y(Y);let M=()=>!H||!!document.querySelector("[role=dialog]"),E=()=>R==="hub",D=te=>E()?r[b[te]]?.location??t[te-3].name:r[R].items[te].name,O=te=>R+"/"+te,S=a;function j(){Q=!0;let te=E()?b:[R],ce=0,Te=0;for(let q of te)for(let ze of r[q].items.keys())ce++,m.has(q+"/"+ze)&&Te++;s({count:Te,total:ce}),i(F.rooms.map(q=>{let ze=q.index;return{room:q,title:D(ze),done:m.has(O(ze)),chosen:A===ze||!N&&T.index===ze,choose:()=>Me(ze)}}))}function V(){H&&(W=h.domElement.clientWidth,$=h.domElement.clientHeight,!(!W||!$)&&(h.setSize(W,$,!1),Q=!0))}new ResizeObserver(V).observe(h.domElement);function k(){let te=z?Bn(0)+z.angle:Bn(G),ce=z?Math.atan(.76):yt.degToRad(Y);u.position.setFromSphericalCoords(48,Math.PI/2-ce,te),u.lookAt(0,0,0),u.updateMatrixWorld();let Te=-1/0,q=1/0,ze=1/0,et=-1/0;for(let ln of z?z.frame:F.frame){let{x:bn,y:Vn}=ln.clone().applyMatrix4(u.matrixWorldInverse);Te=Math.max(Te,Vn),q=Math.min(q,Vn),ze=Math.min(ze,bn),et=Math.max(et,bn)}let Ye=getComputedStyle(c).display==="grid",Ur=z||Ye?32:92,on=Math.min((W-Math.min(W*.07,74))/(et-ze),($-Math.min(Ur,$*.24))/(Te-q)),Qi=(et+ze)/2,er=(Te+q)/2;u.left=Qi-W/on/2,u.right=Qi+W/on/2,u.top=er+$/on/2,u.bottom=er-$/on/2,u.updateProjectionMatrix(),p.group.scale.setScalar(z?1:yt.clamp(26/on,1.14,1.4)),!z&&!Ye&&mh(F,u,W,$,on);for(let ln of F.rooms){Ye&&ln.button.style.removeProperty("transform");let bn=Math.cos(te-ln.angle),Vn=yt.smoothstep(-bn,.06,.72);for(let tr of ln.model.children){let mt=tr.material,Dr=mt.userData.base??=mt.opacity;if(ln.small||!E()&&tr.name!=="wall")continue;mt.opacity=Dr*(1-(E()?.64:.94)*Vn);let gi=mt.opacity<.999;mt.transparent!==gi&&(mt.transparent=gi,mt.depthWrite=!gi,mt.needsUpdate=!0)}}Q=!1}function re(te){z=te,F.pathsModel.visible=!te;for(let ce of F.seams){for(let Te of ce.ends)Te.visible=!te;ce.bridge.visible=!te&&ce.turn===zn(Z)}for(let ce of F.rooms)ce.model.visible=ce.floorModel.visible=!te||te===ce;if(te&&!te.frame){let ce=new Pt().setFromObject(te.floorModel).expandByObject(te.model);te.frame=[];for(let Te of[ce.min.x,ce.max.x])for(let q of[ce.min.y,ce.max.y])for(let ze of[ce.min.z,ce.max.z])te.frame.push(new P(Te,q,ze))}h.shadowMap.needsUpdate=!0,Q=!0}function de(){z&&re(null)}function fe(){z&&re(null),H=!1,cancelAnimationFrame(ue),Xe(),ae=null,l.classList.remove("dragging")}function ge(te){if(fe(),F&&d.remove(F.scene),R=te,!v.has(R)){let ce=ph(R);ce.frame=lp(ce),v.set(R,ce)}F=v.get(R),d.add(F.scene),h.shadowMap.needsUpdate=!0,T=F.map.start,G=Z=ee=0,J=N=A=null,B=[],p.group.position.copy(nl(T.p)),p.group.position.y+=.08,p.group.rotation.y=Math.PI,j(),Qs(F,Z),S(E()?"Walk to a building or select its name.":"Visit a station. Rotate to connect the gold edges."),H=!0,L=performance.now(),V(),ue=requestAnimationFrame(Gn)}function Me(te){M()||J||ae||(Xe(),A=te,B=Qo(N?.to??T,F.map.ends[te]),j(),!B.length&&!N?me():S("Walking to "+D(te)+"\u2026"))}function me(){let te=T.index;if(te!==void 0){m.add(O(te));try{localStorage.setItem(_h,JSON.stringify([...m]))}catch{}A=null,B=[],Xe(),p.group.rotation.y=Math.PI+F.rooms[te].angle,j(),E()&&b[te]?location.hash="campus/"+b[te]:(S(E()?"Select a building or visit another stop.":"Choose another station or return to campus."),re(F.rooms[te]),e(R,te,!0))}}function _e(te){if(te.turn===void 0||te.turn===zn(Z))return!0;let ce=zn(te.turn-Z);return S((ce===2?"Rotate twice":ce===1?"Rotate right":"Rotate left")+" to line up the gold edges."),!1}function Ee(te){let ce=C||[...w].at(-1);C=null;let Te=B[0];if(ce&&(Te=hh(T,Z,...gh[ce])),!Te||!_e(Te))return;B.length&&B.shift();let q=nl(T.p),ze=nl(Te.to.p),et=ze.clone().sub(q);p.group.rotation.y=Math.atan2(et.x,et.z),N={from:q,dest:ze,to:Te.to,crossing:Te.turn,time:te,duration:_.matches?40:Math.max(100,et.length()*196)},N.crossing!==void 0&&S("Crossing the stairs\u2026"),T.index!==void 0&&j(),ce&&N.crossing===void 0&&S("Walk along the green paths.")}function Xe(){w.clear(),C=null}function ve(te){M()||J||ae||(B=[],A=null,j(),w.add(te),C=te)}for(let te of document.querySelectorAll("[data-walk]")){let ce=te.dataset.walk;te.onpointerdown=Te=>{te.setPointerCapture(Te.pointerId),ve(ce)},te.onlostpointercapture=()=>w.delete(ce),te.onclick=Te=>{Te.detail||(ve(ce),w.delete(ce))}}function we(te){if(!(M()||ae||!te)){if(J){ee=Math.sign(te);return}Xe(),Z+=te,J={from:G,start:performance.now()},S("Rotating\u2026")}}function Pe(){G=Z,J=null,Qs(F,Z,N?.crossing);let te=B[0]||T.edges.find(ce=>ce.turn!==void 0);if(!te||_e(te)){let ce=F.seams.some(Te=>Te.turn===zn(Z));S(ce?"Path connected. Walk across the green stairs.":"Turn until the gold edges line up.")}if(ee){let ce=ee;ee=0,we(ce)}}function Gn(te){if(!H||(ue=requestAnimationFrame(Gn),!W||!$||document.hidden))return;let ce=N||J||w.size||C||ae,Te=B[0]?.turn!==void 0&&B[0].turn!==zn(Z);if(M()&&!Q||!Q&&!ce&&(!B.length||Te)&&(_.matches||te-X<48))return;X=te;let q=Math.min(70,te-L);if(L=te,M())Xe(),N&&(N.time+=q),J&&(J.start+=q);else if(J){let ze=_.matches?1:yt.clamp((te-J.start)/450,0,1);G=yt.lerp(J.from,Z,ze*ze*(3-2*ze)),Q=!0,ze===1&&Pe(),N&&(N.time+=q)}else if(ae)N&&(N.time+=q);else{if(N){let ze=Math.min(1,(te-N.time)/N.duration);p.group.position.lerpVectors(N.from,N.dest,ze),p.group.position.y+=.08,ze>=1&&(T=N.to,N.crossing!==void 0&&(Qs(F,Z),S("Keep walking along the green path.")),N=null,T.index!==void 0&&!B.length?me():T.edges.length===2&&T.edges.some(et=>et.turn!==void 0)&&_e(T.edges.find(et=>et.turn!==void 0)))}!N&&!M()&&Ee(te)}Q&&k(),p.update(_.matches?0:te/1e3,!!N&&!J&&!ae),h.clear(),u.layers.set(0),h.render(d,u),h.clearDepth(),u.layers.set(1),h.render(d,u),u.layers.set(0)}function Sn(te){if(M()||te.metaKey||te.ctrlKey||te.altKey)return;let ce=te.key.toLowerCase();if(ce==="pageup"||ce==="pagedown"||ce==="home"){te.preventDefault(),y(ce==="home"?Number(o.defaultValue):Y+(ce==="pageup"?5:-5));return}te.target.matches("input[type=range]")&&ce.startsWith("arrow")||(ce in gh?(te.preventDefault(),te.repeat||ve(ce)):!te.repeat&&(ce==="q"||ce==="e")?we(ce==="e"?1:-1):ce==="escape"?location.hash=E()?"welcome":"campus":ce==="enter"&&te.target===l&&!N&&T.index!==void 0&&me())}window.addEventListener("keydown",Sn),window.addEventListener("keyup",te=>w.delete(te.key.toLowerCase())),window.addEventListener("blur",Xe),ea("#ccw").onclick=()=>we(-1),ea("#cw").onclick=()=>we(1),l.onpointerdown=te=>{M()||J||ae||te.target.closest("button,[role=button]")||te.button!==0||(ae={id:te.pointerId,x:te.clientX,y:te.clientY,pitch:Y,moved:!1},l.setPointerCapture(te.pointerId),l.classList.add("dragging"),Xe())},l.onpointermove=te=>{if(ae?.id!==te.pointerId)return;let ce=ae.x-te.clientX,Te=ae.y-te.clientY;if(!ae.moved&&Math.hypot(ce,Te)<6)return;ae.moved=!0;let q=ce/Math.min(320,W*.54);G=Z+yt.clamp(q,-1,1),y(ae.pitch+Te*(o.max-o.min)/yt.clamp($*.47,135,290))};function mi(te){if(ae?.id!==te.pointerId)return;let ce=ae.x-te.clientX,Te=ae.y-te.clientY,q=ae.moved;if(ae=null,l.classList.remove("dragging"),te.type==="pointerup"&&Math.abs(ce)>Math.max(Math.min(42,W*.1),Math.abs(Te)*.44))we(Math.sign(ce));else if(G=Z,Q=!0,te.type==="pointerup"&&!q&&Math.hypot(ce,Te)<6){let ze=h.domElement.getBoundingClientRect();I.setFromCamera(new le(2*(te.clientX-ze.left)/W-1,1-2*(te.clientY-ze.top)/$),u);let et=I.intersectObjects(F.rooms.map(Ye=>Ye.model),!0)[0];et&&Me(F.rooms.findIndex(Ye=>Ye.model===et.object.parent))}}return l.onpointerup=l.onpointercancel=l.onlostpointercapture=mi,l.addEventListener("wheel",te=>{if(M()||te.ctrlKey||te.metaKey||ae)return;if(te.preventDefault(),Math.abs(te.deltaY)>Math.abs(te.deltaX)){let Te=te.deltaMode===1?16:te.deltaMode===2?$:1;y(Y-te.deltaY*Te*.06);return}let ce=performance.now();ce-ie>240&&Math.abs(te.deltaX)>2&&we(Math.sign(te.deltaX)),Math.abs(te.deltaX)>2&&(ie=ce)},{passive:!1}),{show:ge,pause:fe,resume:de,setTilt:y}}export{am as createGame};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
