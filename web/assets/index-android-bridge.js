const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pool-DNbJjOFX.js","./engine-CEso3FrM.js","./geometry-BBNZXyrf.js","./textiles-C-hr_vtY.js"])))=>i.map(i=>d[i]);
import{W as Ho}from"./engine-CEso3FrM.js";import{F as Yo,G as Xo,H as Ko,I as $o,J as Zo,K as Jo,L as Qo,M as ea,N as ta,O as na,P as oa,Q as aa,R as ra,S as io,T as on,U as so,D as ia,V as sa,X as xt,Y as yt,Z as Ft,_ as ca,$ as la,W as an,a0 as da,a1 as fa,a2 as nt}from"./pool-DNbJjOFX.js";import{b as ua,a as pa,c as ha,d as ma,e as va,f as ga}from"./debris-B8AB8Ast.js";import{b as xa,a as ya,c as wa,d as ba,e as za,g as Ma}from"./wing-BO8XVcsT.js";import{f as L,cC as fe,cg as mn,h as Se,ap as co,C as at,au as ve,x as vn,z as ge,c6 as gn,q as Ct,cb as Pa,S as ka,J as Sa,ac as At,cD as Ta,cE as La,cF as lo,i as rt,cG as fo,a as it,H as uo,g as xn,u as yn,k as te,j as qa,b$ as Da,ag as kt,aQ as wn,aa as rn,a9 as St,bA as bn,bD as zn,cH as Mn,V as ue,M as O,F as Ye,cf as Xe,P as Nt,al as Pn,D as Re,cI as kn,cJ as Ra,cK as Tt,cL as Fa,cM as po,aq as Ca,O as ho,o as st,K as Aa,a8 as Na,cu as Ea,d as Va,aI as Et,az as Ba,L as Vt,X as ja,cN as Ia,cw as sn}from"./geometry-BBNZXyrf.js";import{g as cn,f as ln,W as Ua,a as Gt}from"./acoustics-C9QIldX4.js";import{G as Wa,H as Ga,I as _a,J as Oa,K as Ha,w as Ya,s as Xa,L as Le,r as Ka,c as $a,T as Za,N as mo,O as Ja}from"./teaching-eHA2CYsn.js";import{b as Qa,a as er,c as tr,d as nr,e as or,f as ar}from"./iris-MHN2Q0_A.js";import"./textiles-C-hr_vtY.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=n(o);fetch(o.href,r)}})();const rr="modulepreload",ir=function(e,t){return new URL(e,t).href},Vn={},sr=function(t,n,s){let o=Promise.resolve();if(n&&n.length>0){let i=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=i(n.map(d=>{if(d=ir(d,s),d in Vn)return;Vn[d]=!0;const f=d.endsWith(".css"),p=f?'[rel="stylesheet"]':"";if(s)for(let v=a.length-1;v>=0;v--){const m=a[v];if(m.href===d&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${p}`))return;const u=document.createElement("link");if(u.rel=f?"stylesheet":rr,f||(u.as="script"),u.crossOrigin="",u.href=d,c&&u.setAttribute("nonce",c),document.head.appendChild(u),f)return new Promise((v,m)=>{u.addEventListener("load",v),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return o.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return t().catch(r)})},vo=new L(-.873,.29,-.405).normalize(),cr={x:-3.18,y:1.58,z:15.28,yaw:.412,pitch:-.089};function lr(){const e=new fe,t=io(),n={shell:aa,basin:oa,roof:na,gallery:ta,services:ea,squat:Qo,poolProps:Jo,annex:Zo,north:$o,foyer:za,lockers:ba,showers:wa,infirmary:ya,filtration:xa,rubble:Ko,drifts:va,overflow:ma,wreckage:ha,abandon:pa,leftovers:ua,marks:Xo,yard:Yo};for(const[s,o]of Object.entries(n)){const r=new mn;r.name=s,o(r,t),s==="north"&&Ma(r,t),s==="yard"&&(ra(r,t),ga(r,t)),e.add(r)}return e.updateMatrixWorld(!0),{scene:e,blockers:t.blockers}}const Bn=4096,Je=2,_t=(e,t,n)=>new L().fromBufferAttribute(e,t).applyMatrix4(n);function dr(e,t){const n=[];e.traverse(a=>{const l=a.userData;if(!l.chart)return;const c=a.geometry.attributes.position;l.charts=[];for(let i=0;i<6;i++){if(Array.isArray(l.chart)&&!l.chart.includes(i))continue;const d=_t(c,i*4,a.matrixWorld);let f=_t(c,i*4+1,a.matrixWorld).sub(d),p=_t(c,i*4+2,a.matrixWorld).sub(d);const u=d.clone().addScaledVector(f,.5).addScaledVector(p,.5),v=f.length(),m=p.length();if(v*m<.025||v<.045||m<.045||u.x<-14.87||u.x>10.59||u.z>17.85||u.z<-31.92)continue;const g=new L().crossVectors(p,f).normalize(),x=l.density??(l.wet?32:g.y<-.9||u.y>4.5?14:l.pillar?26:21);if(m>v){d.add(p);const z=f;f=p.negate(),p=z}const y=Math.max(2,Math.ceil(f.length()*x)),b=Math.max(2,Math.ceil(p.length()*x)),P={origin:d,u:f,v:p,w:y,h:b,normal:g};l.charts[i]=P,n.push(P)}});for(const[a,{x:l,z:c,width:i,length:d,density:f}]of on.entries())n.push({court:a,origin:new L(l,-1.5,c),normal:new L(0,1,0),u:new L(0,0,d),v:new L(-i,0,0),w:Math.ceil(d*f),h:Math.ceil(i*f)});if(t){const a=new Map(t.charts);let l=0;for(const f of n){const p=[...f.origin,...f.u,...f.v].map(v=>Math.round(Math.fround(v)*1e4)).join(","),u=a.get(p);if(!u){f.missing=!0,l++;continue}[f.x,f.y,f.w,f.h]=u}const{width:c,height:i,signature:d}=t;return{charts:n,width:c,height:i,signature:d,missing:l}}let s=0,o=0,r=0;for(const a of n.sort((l,c)=>c.h-l.h||c.w-l.w))s+a.w+2*Je>Bn&&(s=0,o=r),a.x=s+Je,a.y=o+Je,s+=a.w+2*Je,r=Math.max(r,o+a.h+2*Je);return{charts:n,width:Bn,height:Math.ceil(r/4)*4}}function fr(e,t){const n=new L().setFromMatrixPosition(e.matrixWorld),s=new L(0,0,1).transformDirection(e.matrixWorld),o=new L;for(const r of t.charts){if(r.normal.dot(s)<.999||(o.subVectors(n,r.origin),Math.abs(o.dot(r.normal))>.011))continue;const a=o.dot(r.u)/r.u.lengthSq(),l=o.dot(r.v)/r.v.lengthSq();if(a>=0&&a<=1&&l>=0&&l<=1)return r}return null}function ur(e,t){let n=0,s=0;for(const b of e.list){const P=b.geometry;n+=P.attributes.position.count,s+=P.index?.count??P.attributes.position.count}const o=new Se,r=new Float32Array(n*3),a=new Float32Array(n*3),l=new Float32Array(n*3),c=new Float32Array(n*2),i=new Float32Array(n*3),d=n>=65535?new Uint32Array(s):new Uint16Array(s),f=new co,p=new L,u=new L,v=new L,m=new at;let g=0,x=0;const y=[];for(const b of e.list){const P=b.userData.renderSector??e.sector;y.at(-1)?.sector!==P&&y.push({sector:P,start:x,end:x});const z=b.geometry,k=b.userData,T=b.material,M=z.attributes,S=M.position.count;M.normal||z.computeVertexNormals();const A=T.userData.size,N=k.uvOffset?.[0]??0,q=k.uvOffset?.[1]??0,E=T.name.startsWith("graf")||k.decal?fr(b,t):null;f.getNormalMatrix(b.matrixWorld);for(let R=0;R<S;R++){const j=g+R;p.fromBufferAttribute(M.position,R).applyMatrix4(b.matrixWorld).toArray(r,j*3),u.fromBufferAttribute(M.normal,R).applyNormalMatrix(f),u.lengthSq()<.5&&u.set(0,1,0),u.toArray(a,j*3),M.color?m.fromBufferAttribute(M.color,R).multiply(T.color).toArray(l,j*3):T.color.toArray(l,j*3),c[j*2]=((M.uv?.getX(R)??0)+N)/A,c[j*2+1]=((M.uv?.getY(R)??0)+q)/A;const w=k.charts?.[Math.floor(R/4)]??E;if(w&&!w.missing){v.subVectors(p,w.origin);const F=Math.max(0,Math.min(1,v.dot(w.u)/w.u.lengthSq())),B=Math.max(0,Math.min(1,v.dot(w.v)/w.v.lengthSq()));i[j*3]=(w.x+w.w*F)/t.width,i[j*3+1]=(w.y+w.h*B)/t.height}else i[j*3]=-1;i[j*3+2]=k.coating||0}const U=b.matrixWorld.determinant()<0,I=z.index?.count??S;for(let R=0;R<I;R+=3){d[x++]=g+(z.index?z.index.getX(R):R);const j=R+(U?2:1),w=R+(U?1:2);d[x++]=g+(z.index?z.index.getX(j):j),d[x++]=g+(z.index?z.index.getX(w):w)}y.at(-1).end=x,g+=S}for(const[b,P,z]of[["position",r,3],["normal",a,3],["color",l,3],["uv",c,2],["lightData",i,3]])o.setAttribute(b,new ve(P,z));return o.setIndex(new ve(d,1)),o.computeBoundingBox(),o.computeBoundingSphere(),e.optimize&&(e.ranges=so(o,y)),o}function pr(e=null,t=!!e){const{scene:n,blockers:s}=lr(),o=dr(n,e),r=new Map,a={},l=new Set(["shell","north","annex","foyer","lockers","showers","infirmary","filtration","yard"]);for(const i of n.children){const d=l.has(i.name)?i.name:"hall";let f=0;i.traverseVisible(p=>{if(!p.isMesh)return;const u=p.material,v=p.userData.sector??d,m=i.name==="yard"&&!p.userData.interior,g=t&&!u.transparent;g&&(p.userData.renderSector=v);const y=[g?"*":v,!!p.userData.coating,u.name,u.userData.map,u.userData.normalMap,u.userData.bump,u.side,u.transparent,u.opacity,u.roughness,u.metalness,u.alphaTest,u.depthWrite,p.renderOrder,!!p.userData.noShadow,!!p.userData.noBake,p.userData.wet||0,m].join("/");r.has(y)||r.set(y,{list:[],material:u,sector:v,optimize:g,finished:!1,order:p.renderOrder,shadow:!p.userData.noShadow&&!u.transparent,bake:!p.userData.noBake&&!u.transparent,wet:p.userData.wet||0,outside:m});const b=r.get(y);b.list.push(p),p.userData.coating&&(b.finished=!0),f+=(p.geometry.index?.count??p.geometry.attributes.position.count)/3}),a[i.name]=f}const c=[];for(const i of r.values()){const d=ur(i,o);delete i.list,c.push({...i,geometry:d})}return{batches:c,blockers:s,atlas:o,summary:a}}function hr(e=384){const t=new Uint8Array(4*e*e),n=(s,o,r)=>{const a=Math.max(0,Math.min(1,(s-o)/(r-o)));return a*a*(3-2*a)};for(let s=0;s<e;s++)for(let o=0;o<e;o++){const r=(o+.5)*2/e-1,a=(s+.5)*2/e-1,l=Math.atan2(a,r),c=Math.sin(l*19)*.003+Math.cos(l*7)*.006+.012*Math.sin(3*l+.61),i=Math.hypot(r,a)*(1+c),d=(s*e+o)*4,f=Math.exp(-((i/.276)**3))*.67+.23*Math.exp(-2.44*i*i),p=Math.exp(-(((i-.438-.005*Math.sin(l*4))/.029)**2)),u=Math.exp(-(((i-.81-c)/.051)**2)),v=(.042+.016*Math.cos(21*i+.2*Math.cos(l*7)))*Math.min(1,i*2),m=.986+.014*Math.cos(37*l)*Math.min(1,i*4),g=(.74*n(1-i,.025,.395)+.26*n(1-i,.104,.184))*m,x=f+v,y=[.872*x+.041*p+.009*u,.964*x+.036*p+.014*u,1.076*x+.022*p+.025*u];for(let b=0;b<3;b++)t[d+b]=Math.min(255,Math.round(255*g*y[b]));t[d+3]=255}return t}function mr(e,t){if(t&&t.byteLength!==128*256*4)throw Error("Incorrect shadow ranks");if(e.byteLength!==16384*4)throw Error("Incorrect glaze table size");const n=hr(),s=new Uint8Array(512*384*4);for(let r=0;r<384;r++)s.set(n.subarray(r*1536,(r+1)*1536),r*2048),r>=128&&t&&s.set(t.subarray((r-128)*512,(r-127)*512),r*2048+1536),r<128&&s.set(e.subarray(r*512,(r+1)*512),r*2048+1536);const o=new vn(s,512,384);return o.magFilter=o.minFilter=ge,o.needsUpdate=!0,o}const wt={size:[119,41,151],origin:[-17.35,-3.3,-97.42],pitch:.45},vr=[-.251,.929,-.271],gr=[...[-65.3,-77.1,-88.43].flatMap(e=>[-12.02,-3.2,6.42].map(t=>[t,1.67,e])),[7.23,-1.23,-72.25],[7.23,-1.23,-83.3],[20.44,1.43,-72.58],[20.44,1.55,-80.6],[-2.885,1.05,-36.9],[-2.8,1.64,-45.88],[-2.57,1.69,-52.7],[16.87,1.85,-61.9],[20.5,1.64,-52.3],[20.5,1.26,-44.5],[20.5,1.64,-36.66],[-17.62,1.53,-66.8],[-17.63,1.53,-88.2],[-3.13,1.63,-97.68],[29.44,1.63,-76.3],[-11.26,1.81,-47.54]],go=e=>!["gardens","east","floats","littleToys"].includes(e.part),Lt=e=>!e.transparent&&!e.dynamic,Ot=2048,xo=e=>Lt(e)&&e.shadow&&(!e.map||!!e.normalMap)&&go(e),yo=e=>Lt(e)&&(e.part==="gardens"||e.part==="east");function xr(e,t,n,s,o){const r=s.length(),a=o.length(),l=Math.min(r,a);if(l<.133||r*a<.176)return 0;const{x:c,y:i,z:d}=t;if(e==="hall"){if(c>=11.98&&n.x>.5||c<=-15.98&&n.x<-.5||d>=-58.03&&n.z>.5||d<=-95.97&&n.z<-.5||i<-.135&&n.y<-.5&&(c<5.24||c>11.5||d<-88||d>-62)||i>7.6&&n.y>.4||i<-2.732||i>13.86)return 0;if(i>6)return l<.24?4.6:6.5}else if(e==="play"){if(c>=27.99&&n.x>.5||d>=-67.01&&n.z>.5||d<=-84.99&&n.z<-.5||n.y<-.5&&i<-.08||n.y>.2&&i>5.1)return 0}else if(e==="court"||e==="basin"){if(c<=8.01&&n.x<-.5||c>=32.99&&n.x>.5||d<=-56.99&&n.z<-.5||d>=-32.01&&n.z>.5||i<-.18&&n.y<-.5||n.y>.3&&i>9.52)return 0;if(i>5.7)return 7.3}else if(e==="gallery"){if(n.y<-.65&&i<-2.72||n.y>.65&&i>-.29||c>9.49&&n.x>.5||d>=-67.89&&n.z>.5||d<-88.02&&n.z<-.5)return 0}else if(["passage","changing","showers","link"].includes(e)&&(n.y<-.5&&i<(e==="passage"?-.678:-.06)||n.y>.2&&i>3.5||c<-9.78&&n.x<-.5||c>5.795&&c<6&&n.x>.5))return 0;return l<.26?8:n.y<-.6&&i>2.9?8.5:e==="hall"||e==="play"?11.5:15}function yr(e){const t=[];let n=0,s=0,o=2166136261;const r=g=>{o=Math.imul(o^g,16777619)>>>0},a=new L,l=new L,c=new L,i=new L,d=new L;for(const g of e){const x=g.geometry,{position:y,extent:b,normal:P}=x.attributes;if(Lt(g)){r(y.count),r(x.index.count);for(let z=0;z<y.array.length;z+=97)r(Math.round(y.array[z]*1e4))}if(xo(g)&&(n+=y.count),yo(g)&&(s+=y.count),!(!Lt(g)||!go(g)))for(let z=0;z<y.count;){if(b.getX(z)<1){z++;continue}a.fromBufferAttribute(y,z),l.fromBufferAttribute(y,z+1).sub(a),c.fromBufferAttribute(y,z+2).sub(a),i.fromBufferAttribute(P,z).normalize(),d.copy(a).addScaledVector(l,.5).addScaledVector(c,.5);const k=xr(g.part,d,i,l,c);if(k){const T=Math.ceil(k*l.length())+1,M=Math.ceil(k*c.length())+1;t.push({b:g,i:z,w:T,h:M,o:a.toArray(),u:l.toArray(),v:c.toArray(),n:i.toArray()})}z+=4}}t.sort((g,x)=>x.h-g.h||x.w-g.w);let f=0,p=0,u=0,v=0;for(const g of t)f+g.w>Ot&&(p+=u,f=0,u=0),g.x=f,g.y=p,u=Math.max(u,g.h),f+=g.w,v+=g.w*g.h,r(g.w*7133+g.h);const m=Math.max(1,u+p);for(const{b:g,i:x,w:y,h:b,x:P,y:z}of t){const k=g.geometry;k.attributes.atlasUV||k.setAttribute("atlasUV",new ve(new Uint16Array(k.attributes.position.count*2),2,!0));for(let T=0;T<4;T++){const M=(P+.528+T%2*(y-1.056))/Ot,S=(z+.528+(T>>1)*(b-1.056))/m;k.attributes.atlasUV.setXY(x+T,M,S)}}return{charts:t,signature:o,width:Ot,height:m,vertices:n,park:s,points:v}}function wr(e,t){const{lighting:n,batches:s}=e;if(t.length!==n.vertices+4*n.park)throw Error("Incorrect teaching pool contact asset");let o=0;for(const r of s){if(!xo(r))continue;const{flags:a}=r.geometry.attributes;for(let l=0;l<a.count;l++)a.array[l*4+3]=t[o++]}for(const r of s){if(!yo(r))continue;const a=o+4*r.geometry.attributes.position.count;r.geometry.setAttribute("parkLight",new ve(t.subarray(o,a),4,!0)),o=a}}function br(){const t=new Uint8Array(1048576),n=Ft(4392884),s=(r,a,l)=>r+(a-r)*l;for(let r=0;r<4;r++){const a=new Float32Array(262144);let l=1,c=0;for(let i=[4,8,2,64][r];i<=512;i*=2){const d=Float32Array.from({length:i*i},n);for(let f=0;f<512;f++){const p=f*i/512,u=(p|0)*i,v=(p+1|0)%i*i;let m=p%1;m*=m*(3-2*m);for(let g=0;g<512;g++){const x=g*i/512,y=x|0,b=(y+1)%i;let P=x%1;P*=P*(3-2*P),a[f*512+g]+=s(s(d[u+y],d[u+b],P),s(d[v+y],d[v+b],P),m)*l}}c+=l,l*=[.59,.78,.51,.63][r]}for(let i=0;i<a.length;i++)t[i*4+r]=Math.max(0,Math.min(255,128+(a[i]/c-.5)*410))}const o=new vn(t,512,512);return o.wrapS=o.wrapT=At,o.minFilter=Ta,o.magFilter=ge,o.generateMipmaps=!0,o.needsUpdate=!0,o}async function dn(e,t,n="./light/"){let s=await fetch(n+t+".bin.gz"+e);if(!s.ok)s=await fetch(n+t+".bin"+e);if(!s.ok)throw Error("Missing lighting field "+t);let o=await s.arrayBuffer();const r=new Uint8Array(o);if(r[0]===31&&r[1]===139){if(typeof DecompressionStream==="undefined")throw Error("This browser cannot decompress the lighting field "+t);const a=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip"));o=await new Response(a).arrayBuffer()}return o}async function Ht(e,t,n,s){const o=await dn(e,n,s),[r,a,l]=t.size;if(o.byteLength!==r*a*l*6*4)throw Error("Invalid irradiance volume");const c=new gn(new Uint8Array(o),r*2,a*3,l);return c.format=Ct,c.minFilter=c.magFilter=ge,c.unpackAlignment=1,c.needsUpdate=!0,c}const Ve="/second/lighting/";async function zr(){const[e,t]=await Promise.all([fetch("./light/charts.json",{cache:"no-cache"}).then(l=>{if(!l.ok)throw Error("Missing pool lighting registry");return l.json()}),fetch("."+Ve+"data.json",{cache:"no-cache"}).then(l=>l.ok&&l.headers.get("content-type")?.includes("json")?l.json():null)]),n=e.signature?"?v="+e.signature:"",s=t?"?v="+t.version:"",o=Ht(n,yt,"volume"),r=Ht(n,xt,"garden"),a=t?Ht(s,wt,"angular","."+Ve):null;return{registry:e,info:t,version:n,versionTwo:s,probes:o,garden:r,angular:a}}async function Mr(e,t,n,s,o=!1){const r=new Map,a=(q,E="color",U=!1)=>{!q||r.has(q)||r.set(q,{mode:E,repeat:U})};for(const q of e.batches){const{name:E,userData:U}=q.material,I=!!U.repeat||!!ia[E]||E==="yardPaving";a(U.map,"color",I),a(U.normalMap,"normal",I)}for(const q of e.second?.batches||[])a(q.map,"color",!!q.repeat),a(q.normalMap,"normal",!!q.repeat);const{info:l,version:c,versionTwo:i,angular:d}=n,f=!!(e.second&&l),p=f&&l.hasGlass,u=f&&e.second.lighting.signature===l.signature;f&&(a(Ve+"specular.webp","spec2"),u?a(Ve+"indirect.webp","bake2"):console.info("Secondary layout has changed, using directional light only")),a("/light/irradiance.webp","bake"),a("/light/specular.webp","spec"),a("/surface/weather.webp"),a("/surface/weather-n.webp","normal"),a("/surface/hardware-n.webp","normal",!0),a("/surface/traces.webp","normal",!0);const v=new Map;let m=0;const g=r.size+4+Number(f)+Number(u),x=()=>s?.(++m/g),y=Promise.all(["glaze","stipple"].map(async q=>{const E=await fetch("./surface/"+q+".bin");if(!E.ok)throw Error("Missing "+q+" table");return new Uint8Array(await E.arrayBuffer())})).then(q=>{const E=mr(...q);return x(),E}),b=dn(c,"contact").then(q=>{e.contacts=sa(e,q),e.contacts||console.warn("New props are using ambient probes until the next bake"),x()}),P=q=>(x(),q),z=u?dn(i,"contacts","."+Ve).then(q=>wr(e.second,new Uint8Array(q))).then(P):null,k=[...r.entries()],T=async()=>{for(;k.length;){const[q,{mode:E,repeat:U}]=k.shift(),I=E==="bake2"||E==="spec2",R=E==="bake"||E==="spec"||I,j=await fetch("."+q+(I?i:R?c:""));if(!j.ok)throw Error("Missing "+q);let w=await createImageBitmap(await j.blob(),{imageOrientation:R?"none":"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});if(o&&!R&&Math.max(w.width,w.height)>1024){const B=1024/Math.max(w.width,w.height),V=await createImageBitmap(w,{resizeWidth:Math.round(B*w.width),resizeHeight:Math.round(B*w.height),resizeQuality:"high",premultiplyAlpha:"none",colorSpaceConversion:"none"});w.close(),w=V}const F=new Pa(w);if(F.name=q,F.flipY=!1,F.colorSpace=E==="color"?ka:Sa,U&&(F.wrapS=F.wrapT=At),R){if(E==="spec"&&(w.width!==1280||w.height!==1984))throw Error("Incorrect specular atlas size");if(E==="spec2"&&(w.width!==1280||w.height!==2480&&w.height!==1984))throw Error("Incorrect terrace specular atlas size");if(E==="bake"&&(w.width!==e.atlas.width||w.height!==e.atlas.height*2))throw Error("Lighting layout changed. Re-run npm run bake.");F.generateMipmaps=!1,F.minFilter=ge}else F.anisotropy=Math.min(16,t.capabilities.getMaxAnisotropy());F.needsUpdate=!0,F.onUpdate=B=>{B.image.close(),B.onUpdate=null},t.initTexture(F),v.set(q,F),x()}},[M,S,A]=await Promise.all([n.probes.then(P),n.garden.then(P),d?.then(P),y,b,z,...Array.from({length:8},T)]);u&&(e.second.lighting.loadedVersion=l.version);const N=br();return{textures:v,noise:N,optics:await y,volume:M,garden:S,atlas:v.get("/light/irradiance.webp"),teaching:{angular:A,indirect:v.get(Ve+"indirect.webp"),specular:v.get(Ve+"specular.webp"),hasField:f,complete:u,hasGlass:p}}}const Pr={polyfilm:1,"litter-polyfilm":1,castEnamel:2,"litter-kraft":3,metal:4,plastic:5,gloss:6,matte:7,"litter-packaging":8,"litter-film":9,"litter-rags":10,fabric:10,"squat-fabric":10,"poolprops-canvas":10,"gallery-lin":10,"squat-rug":10,iron:11,rust:11,"annex-steel":11,"annex-enamel":11,"litter-papers":12,recepPapier:12,"annex-papers":12,"infirmary-forms":12,"poolprops-tickets":12,"squat-printed":12,"infirmary-fieldbook":12};function wo(e){const t=Pr[e]??0;let n=null;return t===9?n="/surface/polyfilm-n.webp":t===10?n="/surface/fabric-n.webp":t===12?n="/surface/paper-n.webp":t>=4&&(n="/surface/hardware-n.webp"),{family:t,path:n}}function kr(e){const t=e.attributes.position,n=e.attributes.normal,s=e.index.array,o=new Uint8Array(t.count);for(const f of s)o[f]<3&&o[f]++;const r=new L,a=new L,l=new L,c=[null,new L,new L,new L];let i,d=0;for(let f=0;f<s.length-5;f+=3){const p=s[f],u=s[f+1],v=s[f+2],m=s[f+3],g=s[f+4],x=s[f+5],y=Math.min(p,u,v,m,g,x);if(Math.max(p,u,v,m,g,x)-y!==3||o[y]+o[y+1]+o[y+2]+o[y+3]!==6||(1<<p-y|1<<u-y|1<<v-y|1<<m-y|1<<g-y|1<<x-y)!==15)continue;r.fromBufferAttribute(t,y),a.fromBufferAttribute(n,y);let b=1,P=!0;for(let q=1;q<=3;q++){if(a.dot(l.fromBufferAttribute(n,y+q))<.99999){P=!1;break}c[q].fromBufferAttribute(t,y+q).sub(r),c[q].lengthSq()>c[b].lengthSq()&&(b=q)}if(!P)continue;const z=b%3+1,k=z%3+1,T=c[z].length(),M=c[k].length();if(T<.0016||M<.0016||T>2||M>2||Math.abs(c[z].dot(c[k]))>.002*T*M||l.addVectors(c[z],c[k]).distanceToSquared(c[b])>1e-10)continue;i||(i=new Uint16Array(t.count*4));const S=Math.round(T*32767.5),A=Math.round(M*32767.5),N=y*4;i[N+1]=i[N+4*b]=i[N+4*z]=i[N+4*k+1]=S,i[N+3]=i[N+4*b+2]=i[N+4*z+3]=i[N+4*k+2]=A,d++,f+=3}return i&&e.setAttribute("margins",new ve(i,4,!0)),d}function jn(e){const t=e.array,n=new La(t.length,e.itemSize);for(let s=0;s<t.length;s++)n.array[s]=lo.toHalfFloat(t[s]);return n}function Sr(e){let t=0,n=0;for(const{geometry:s,material:o}of e.batches){const r=s.attributes;if(r.normal.normalized)continue;const{family:a}=wo(o.name);!o.transparent&&!o.alphaTest&&([4,5,6,7,11].includes(a)||o.name==="wood")&&(n+=kr(s),r.margins&&(t-=r.margins.array.byteLength));const l=r.normal.array,c=new Int16Array(l.length);for(let f=0;f<l.length;f++)c[f]=Math.round(32767*Math.max(-1,Math.min(l[f],1)));s.setAttribute("normal",new ve(c,3,!0)),s.setAttribute("color",jn(r.color)),t+=c.byteLength*2;const i=r.lightData.array;let d=!1;for(let f=0;f<i.length;f+=3)if(i[f]>=0){d=!0;break}d||(s.setAttribute("lightData",jn(r.lightData)),t+=i.byteLength/2)}return{saved:t,edges:n}}function Tr(e){const t={8:3,16:7,32:13,64:27}[e];if(!t)throw Error("Use 8, 16, 32 or 64 samples");return Array.from({length:e},(n,s)=>[(s+.5)/e-.5,((s*t+e/2)%e+.5)/e-.5])}function Lr(e,t,n,s,o){if(!o)return[0,0];const r=.018/(n*Math.tan(s*Math.PI/360)),a=e%(t/2),l=r/(2*o)*Math.sqrt((a+.5)*2/t)*(e<t/2?1:-1),c=a*2.399963229728653;return[l*Math.cos(c),l*Math.sin(c)]}function qr(e){if(e.isContextLost())throw Error("Graphics context lost");const t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)throw Error("Unable to queue photograph");return e.flush(),new Promise((n,s)=>{const o=()=>{const r=e.clientWaitSync(t,0,0);if(r===e.TIMEOUT_EXPIRED){requestAnimationFrame(o);return}e.deleteSync(t),r===e.WAIT_FAILED?s(Error("Camera exposure interrupted")):n()};requestAnimationFrame(o)})}async function In(e,t,n,{samples:s=16,pause:o=0,type:r="image/png",quality:a=.96,onProgress:l,focus:c=1,fStop:i=0,readout:d}={}){const f=Tr(s),{renderer:p,width:u,height:v,settings:m}=e,g=p.getContext(),x={...m,temporal:!0,hdr:!!d,still:!0};if(!(c>0&&i>=0))throw Error("Invalid lens focus or aperture");const y=t.clone();e.reset();try{for(let b=0;b<s;b++){if(u!==e.width||v!==e.height)throw Error("Window resized during exposure");const P=b===s-1,[z,k]=Lr(b,s,t.aspect,t.fov,i);if(y.position.copy(t.position),y.translateX(z),y.translateY(k),e.render(y,n,0,{offset:f[b],settings:x,last:P,shiftX:z/c,shiftY:k/c}),l?.(b+1,s),P)return d?await d():await new Promise((T,M)=>p.domElement.toBlob(S=>{S?T(S):M(Error("Could not encode photograph"))},r,a));await qr(g),o>0&&await new Promise(T=>setTimeout(T,o))}}finally{e.reset()}}const h=e=>({value:e});function ie(e=1,t=1,n=!1,s=1){const o=new it(e,t,{type:uo,depthBuffer:n,count:s,format:Ct,minFilter:ge,magFilter:ge});return n&&(o.depthTexture=new xn(e,t,yn)),o}function Q(e,t,n,s={}){return new qa({vertexShader:e,fragmentShader:t,uniforms:n,glslVersion:Da,...s})}const bo=new Se;bo.setAttribute("position",new rt([-1,-1,0,3,-1,0,-1,3,0],3));const Dr=new fo,Bt=`
precision highp float;
in vec3 position;
out vec2 uv;
void main(){
  uv=position.xy*.5+.5;
  gl_Position=vec4(position.xy,1.,1.);
}`;function me(e,t){const n=Q(Bt,e,t,{depthTest:!1,depthWrite:!1}),s=new te(bo,n);return s.frustumCulled=!1,{uniforms:t,material:n,render(o,r=null){o.setRenderTarget(r),o.render(s,Dr)}}}const Rr=`precision highp float;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
in vec3 position;
in vec3 normal;
in vec3 color;
in vec2 uv;
in vec3 lightData;
out vec3 vWorld;
out vec3 vNormal;
out vec3 vColor;
out vec2 vUV;
out vec3 vLight;
#if EDGE_FINISH
in vec4 margins;
out vec4 vMargins;
#endif
void main(){
  #if EDGE_FINISH
  vMargins=margins*2.;
  #endif
  vWorld=position;
  vNormal=normal;
  vColor=color;
  vUV=uv;
  vLight=lightData;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`,Fr=`in vec3 vWorld;
in vec3 vNormal;
in vec3 vColor;
in vec2 vUV;
in vec3 vLight;
#if EDGE_FINISH
in vec4 vMargins;
#endif
out vec4 fragColor;
uniform vec3 cameraPosition;
uniform sampler2D albedoMap;
uniform sampler2D normalMap;
uniform sampler2D microMap;
uniform sampler2D bleedMap;
uniform sampler2D atlas;
uniform sampler3D volume;
uniform sampler2D mirrorMap;
uniform mat4 mirrorVP;
uniform vec4 mirrorRegion;
uniform float roughness,metalness,opacity,alphaTest,gain,normalGain;
uniform float reflectionPass;
uniform int propFamily;
uniform float indirect;
const int kind=SURFACE;
uniform float shadowPhase;
uniform bool hasMap,hasNormal,exterior;
uniform vec2 shadowStep;
uniform vec3 gridOrigin,gridSize,sunRight,sunUp;
uniform float gridStep,shadowTexel;
uniform bool hasReflection,earlyShadow;
uniform sampler2D weather,weatherN,traces;
uniform vec4 stepWave[6],drip[3];

#if SURFACE == 12
uniform vec4 courtBounds[2],courtCharts[2];
#endif
vec4 sideLight(vec3 p,float axis,float cosine){
  float side=step(cosine,0.);
  return texture(volume,vec3((p.x+side)*.5,(p.y+axis*.5)/3.,p.z));
}

// The probe field stores the six lobes of an ambient cube, with cosine
// weighting already integrated. Blend at the perturbed shading normal.
vec3 probeLight(vec3 P,vec3 n) {
  vec3 dims=gridSize;
  vec3 p=clamp((P-gridOrigin)/gridStep+.5,vec3(.5),dims-.5)/dims;
  vec4 a=sideLight(p,0.,n.x);
  vec4 b=sideLight(p,2.,n.y);
  vec4 c=sideLight(p,4.,n.z);
  vec3 w=n*n;
  return 2.*(w.x*a.rgb*a.rgb*mix(a.a,1.,indirect)+
             w.y*b.rgb*b.rgb*mix(b.a,1.,indirect)+
             w.z*c.rgb*c.rgb*mix(c.a,1.,indirect));
}

vec3 chartLight(vec2 tex,vec3 N,vec3 detail) {
  vec2 uv=tex*vec2(1.,.5);
  vec4 skylight=texture(atlas,uv);
  vec4 bounce=texture(atlas,uv+vec2(0.,.5));
  // The two atlas alpha channels are a signed, local derivative of
  // irradiance. Tilt bevels and cracks into the actual incoming light.
  vec3 up=abs(N.y)>.8?vec3(0.,0.,1.):vec3(0.,1.,0.);
  vec3 U=normalize(cross(up,N)),W=cross(N,U);
  vec2 slope=(vec2(skylight.a,bounce.a)*255.-128.)/63.;
  if(min(skylight.a,bounce.a)>.999)slope=vec2(0.); // legacy RGB atlases
  float response=dot(N,detail)+dot(slope,vec2(dot(U,detail),dot(W,detail)));
  return 2.*(skylight.rgb*skylight.rgb+bounce.rgb*bounce.rgb*indirect)*
      clamp(response,.36,1.75);
}

vec3 bounceLight(vec3 P, vec3 N, vec3 detail) {
  if(exterior){
    vec3 q=P+N*.278;
    q.y=max(q.y,gridOrigin.y);
    vec3 irradiance=probeLight(q,detail);
    #if SURFACE == 12
    int court=P.x<.0?0:1;
    vec4 bounds=courtBounds[court];
    vec2 coord=vec2(P.z-bounds.y,bounds.x-P.x)/bounds.wz;
    float edge=max(abs(coord.x-.5),abs(coord.y-.5));
    if(edge<.5){
      vec4 c=courtCharts[court];
      vec3 pavement=chartLight(c.xy+c.zw*coord,N,detail);
      irradiance=mix(pavement,irradiance,smoothstep(.458,.5,edge));
    }
    #endif
    // Fade back into the open sky beyond the sampled courts. Near the pool
    // the occupation of each sky lobe is traced through branches and walls.
    vec3 edgeDistance=min(P-gridOrigin,gridOrigin+gridStep*(gridSize-1.)-P);
    float cover=smoothstep(.1,2.4,min(edgeDistance.x,edgeDistance.z));
    vec3 farSky=mix(vec3(.19,.178,.14),vec3(.52,.67,1.),.5+.5*detail.y);
    return mix(farSky,irradiance*1.13,.955*cover);
  }
  if(vLight.x>=0.)return chartLight(vLight.xy,N,detail);
  vec3 q=P+N*.072;
  // Constrain the lookup to the appropriate side of the solid boundary.
  bool annex=q.x>5.65;
  float arch=(q.x+4.5)*.1;
  bool wing=P.z< -17.7;
  float upper=annex?3.26:wing?3.88:11.-3.4*arch*arch;
  bool basinSurface=P.y<-.01&&abs(P.x+6.5)<5.11&&abs(P.z)<12.6;
  float floorY=basinSurface?clamp(-2.72+(q.z+6.5)/7.5,-2.72,-1.12):0.;
  q.y=clamp(q.y,floorY+.147,upper);
  float limit=annex?10.32:17.335;
  bool portal=abs(P.x+6.40)<1.07&&P.y<2.45;
  q.z=wing?clamp(q.z,-31.33,portal?-17.6:-18.046):clamp(q.z,portal?-17.92:-limit,limit);
  q.x=annex?clamp(q.x,5.95,10.14):clamp(q.x,-14.35,5.34);
  if(basinSurface){
    q.x=clamp(q.x,-11.34,-1.66);
    q.z=clamp(q.z,-12.34,12.34);
  }
  if(P.x>1.15&&!annex&&q.y>3.9)q.y=P.y>4.5?max(q.y,4.78):min(q.y,4.18);
  return probeLight(q,detail);
}

// Derivative tangent frame avoids a second authored tangent stream and
// supports the mirrored, metre-scaled UV islands used by the architecture.
vec3 mappedNormal(vec3 N,vec3 ts, vec3 dpdx, vec3 dpdy,vec2 du,vec2 dv) {
  vec3 c1=cross(dpdy,N),c2=cross(N,dpdx);
  vec3 T=c1*du.x+c2*dv.x;
  vec3 B=c1*du.y+c2*dv.y;
  float m=inversesqrt(max(1.e-24,max(dot(T,T),dot(B,B))));
  return normalize(ts.x*T*m+ts.y*B*m+max(.18,ts.z)*N);
}

float penumbra(vec3 P,vec3 N,float cosine) {
  // A bilinear depth comparison tests the same reference against four
  // neighbours. Bound their displacement along the surface normal. At
  // grazing angles a constant world bias leaves a stationary crosshatch.
  vec2 gradient=vec2(dot(sunRight,N),dot(sunUp,N));
  float footprint=shadowTexel*(abs(gradient.x)+abs(gradient.y));
  float offsetN=clamp(footprint,.003,.018);
  vec3 q=(sunMatrix*vec4(P+N*offsetN,1.)).xyz;
  q.z-=.000007+.000009*(1.-cosine);
  if(any(greaterThan(abs(q.xy-.5),vec2(.497))))return 1.;
  if(exterior) return texture(shadowMap,q);
  #if SURFACE == 13 && FINE
  return visibility(q);
  #endif
  if(reflectionPass>.5) return visibility(q);
  vec2 slope=gradient*(.01*shadowTexel/max(.084,cosine));
  vec4 center=texture(shadowData,q.xy);
  // R is the high depth byte. Account for the entire unknown low byte,
  // receiver-plane shift and a roundoff guard. The fallback is exact PCF.
  if(earlyShadow&&q.z>center.a+.0041+16.*length(slope))return 0.;
  // A finite solar disc. Estimate the distance to the caster and project
  // its soft edge onto the local receiver plane. This keeps contact edges
  // tight even when the nearby window bar casts a much broader shadow.
  float a=samplePhase(gl_FragCoord.xy,int(shadowPhase))*6.2831853;
  float s=sin(a),c=cos(a);
  mat2 rot=mat2(c,s,-s,c);
  float total=0.,blockers=0.;
  float pen=clamp(.055/shadowTexel,2.,10.);
  for(int i=0;i<6;i++) {
    vec2 delta=rot*vec2(cos(float(i)*2.39996323),sin(float(i)*2.39996323))*sqrt(float(i)*.187)*pen;
    vec2 depth=texture(shadowData,q.xy+delta*shadowStep).rg;
    float dz=q.z+dot(delta,slope)-dot(depth,vec2(1.,1./255.));
    float valid=step(.00017,dz);
    total+=max(0.,dz)*valid;
    blockers+=valid;
  }
  float distCaster=100.*total/max(1.,blockers);
  pen=clamp(.64+.00465*distCaster/shadowTexel,.85,16.);
  float value=texture(shadowMap,q)*center.b;
  for(int i=0;i<12;i++){
    float angle=float(i)*2.39996323;
    vec2 offset=rot*(vec2(cos(angle),sin(angle))*sqrt(float(i)+.5)*.289)*pen;
    value+=visibility(q+vec3(shadowStep*offset,dot(offset,slope)));
  }
  return value/13.;
}

vec3 fresnel(vec3 base,float a){
  float m=sat(1.-a),m2=m*m;
  return base+(1.-base)*m2*m2*m;
}
vec3 microfacet(vec3 base,vec3 N,vec3 H, vec3 V, float nl,float r) {
  float nv=max(.01,dot(N,V)), nh=max(0.,dot(H,N)),vh=sat(dot(V,H));
  float a2=r*r*r*r;
  float q=nh*nh*(a2-1.)+1.;
  float D=a2/(q*q);
  float G=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  return fresnel(base,vh)*min(15.,G*D);
}

#include <finish>
#if SURFACE == 0
#include <props>
#endif
#include <handlight>
#if SURFACE != 4
uniform float environmentGain;
#include <specular>
#endif

float basin(vec2 p,vec2 center,vec2 radii) {
  vec2 q=(p-center)/radii;
  return 1.-dot(q,q);
}
vec2 wetPatch(vec3 p, vec3 dc, vec4 variation) {
  vec2 xz=p.xz;
  float pool=basin(xz,vec2(-2.31,13.43),vec2(1.54,.71));
  if(vLight.z>4.5&&vLight.z<7.5){
    pool=basin(xz,vec2(-8.5,8.48),vec2(1.66,1.67));
    pool=max(pool,basin(xz,vec2(-5.71,7.),vec2(1.33,.81)));
    pool=max(pool,basin(xz,vec2(-10.87,10.65),vec2(.77,1.48)));
    pool=max(pool,basin(xz,vec2(-2.11,9.52),vec2(.55,.94)));
  }else{
    pool=max(pool,basin(xz,vec2(-9.57,-24.65),vec2(.46,.79)));
    pool=max(pool,basin(xz,vec2(4.2,-28.45),vec2(.64,.42)));
    pool=max(pool,basin(xz,vec2(-6.42,-20.3),vec2(1.33,1.10)));
    pool=max(pool,basin(xz,vec2(1.48,-29.12),vec2(2.40,1.67)));
    pool=max(pool,basin(xz,vec2(-10.8,-19.87),vec2(.82,1.58)));
    pool=max(pool,basin(xz,vec2(-12.72,-24.86),vec2(1.39,2.52)));
    pool=max(pool,basin(xz,vec2(-11.41,-29.44),vec2(.91,2.22)));
    pool=max(pool,basin(xz,vec2(-6.52,-28.26),vec2(.94,.48)));
    pool=max(pool,basin(xz,vec2(-7.28,14.95),vec2(1.13,1.17)));
    pool=max(pool,basin(xz,vec2(-12.79,-1.79),vec2(1.26,2.84)));
    pool=max(pool,basin(xz,vec2(-13.42,6.42),vec2(.69,1.91)));
    pool=max(pool,basin(xz,vec2(-.13,4.27),vec2(.81,2.25)));
    pool=max(pool,basin(xz,vec2(.04,-8.51),vec2(1.1,2.17)));
    pool=max(pool,basin(xz,vec2(-5.68,-14.5),vec2(1.42,.82)));
    pool=max(pool,basin(xz,vec2(8.97,-7.72),vec2(1.11,1.77)));
  }
  vec4 breaks=texture(noiseMap,xz*.28+vec2(.33,.86));
  vec4 stains=texture(noiseMap,xz*.83);
  float hollow=pool*.39+(variation.g-.5)*.94+(breaks.r-.5)*.975+(stains.g-.5)*.38;
  hollow+=(stains.a-.5)*.23+(breaks.a-.5)*.17;
  hollow-=max(0.,luminance(dc)-.15)*(vLight.z>4.5?.24:.93);
  float film=smoothstep(-.55,.12,hollow);
  float lake=smoothstep(.108,.151,hollow);
  return vec2(max(film,.0),lake);
}

void main(){
  vec3 P=vWorld;
  if(exterior&&P.z< -31.82&&(cameraPosition.z< -31.52||(P.x> -4.5&&P.x< -1.25&&P.y<3.12)))discard;
  vec3 dpdx=dFdx(P),dpdy=dFdy(P);
  vec2 du=dFdx(vUV),dv=dFdy(vUV);
  #if SURFACE == 13
  vec4 texel=vec4(1.);
  #else
  vec4 texel=hasMap?texture(albedoMap,vUV):vec4(1.);
  #endif
  #if CUTOUT
  if(texel.a<alphaTest)discard;
  #endif
  #if SURFACE == 11
  fragColor=vec4(vec3(.00004),opacity*texel.a);
  return;
  #endif
  vec3 V=normalize(cameraPosition-P);
  float dist=length(cameraPosition-P);
  #if SURFACE == 13
  vec3 N=normalize(cross(dpdx,dpdy)+vec3(0.,1.e-19,0.));
  #else
  vec3 N=normalize(vNormal);
  if(!gl_FrontFacing)N=-N;
  #endif
  vec3 H=normalize(V+sun);
  vec3 dc=texel.rgb*vColor;
  float a=opacity*texel.a;
  float r=roughness;
  vec2 coords=faceCoords(P,N);
  vec4 variation=texture(noiseMap,coords*.157);
  #if SURFACE == 13
  vec3 tangent=vec3(0.,0.,1.);
  #else
  vec3 tangent=hasNormal?texture(normalMap,vUV).xyz*2.-1.:vec3(0.,0.,1.);
  #endif
  float metal=metalness;
  tangent.xy*=normalGain;
  #if SURFACE == 0
  propFinish(P,N,dpdx,dpdy,du,dv,dc,tangent,r,metal);
  #endif
  if(kind==5||kind==8) {
    // Suspended dirt and fragmented, uncoated old window glass.
    float dirt=sqrt(luminance(texel.rgb));
    if(kind==8&&dirt<.079)discard;
    float edge=pow(sat(1.-abs(dot(N,V))),4.);
    float toward=pow(max(0.,dot(-V,sun)),12.);
    vec3 haze=mix(vec3(.041,.062,.069),vec3(.39,.435,.39),dirt);
    fragColor=vec4((haze+vec3(1.52,.92,.44)*toward)*vColor,
      sat((kind==8?.43:.19)+dirt*.79+edge*.37));
    return;
  }
  if(kind==6){
    fragColor=vec4(vec3(.62,.69,.63)+vec3(4.,2.8,1.55)*pow(sat(dot(-V,sun)),9.),1.);
    return;
  }
  #if SURFACE == 4
  if(kind==4){
    vec3 chips=texture(microMap,coords*.48).xyz*2.-1.;
    tangent.xy=chips.xy*.72;
    du=dFdx(coords);dv=dFdy(coords);
    float stains=texture(bleedMap,coords*.32).r;
    dc*=.59+.69*stains+.28*(variation.a-.35);
    a*=smoothstep(.025,.24,stains+variation.a*.25);
  }
  #endif
  if(kind==0||kind==7) {
    float mottling=(variation.b-.5)*.39+(variation.g-.5)*.18;
    dc*=1.+mottling;
  }
  float glaze=0.;
  vec2 water=vec2(0.);
  #if SURFACE == 13
  // Only the face of broken glass or ceramic retains the smooth finish.
  glaze=(1.-step(.4,vLight.z))*smoothstep(.66,.93,N.y);
  float tooth=texture(noiseMap,vUV).a;
  dc*=.75+.42*tooth;
  r=mix(max(.67,vLight.z),vLight.z+.16*tooth,glaze);
  r=max(r,mix(.55,.17,smoothstep(.003,.024,vLight.y)));
  #endif
  #if HAS_FINISH
  if(vLight.z>9.5) {
    faience(coords,P,variation,dc,tangent,r,glaze);
  } else if(vLight.z>3.5&&(vLight.z<7.5||vLight.z>8.5||P.y<=1.55)) {
    ceramic(coords,P,N,variation,dc,tangent,r,glaze);
    du=dFdx(coords);dv=dFdy(coords);
  } else if(vLight.z>.5||(kind==10&&abs(N.z)>.94&&abs(P.z)>17.)) {
    weathering(coords,P,N,variation,dc,tangent,r);
    du=dFdx(coords);dv=dFdy(coords);
  }
  #endif
  #if LOOSE_GLAZE
  // Detached fragments, step nosings and coloured trim have no grout
  // pattern. Their flat, intact faces have the same fired clear finish.
  float scuff=smoothstep(.33,.80,variation.g*.71+variation.a*.29);
  glaze=(1.-smoothstep(.064,.30,length(tangent.xy)))*(.94-.43*scuff);
  tangent.xy*=1.-glaze*.69;
  r=mix(.53,.139+.083*scuff,glaze);
  #endif
  if(kind==1&&N.y>.81) {
    bool tile=vLight.z>4.5;
    bool inclined=tile&&P.z<5.49&&P.z>-14.;
    water=wetPatch(P,dc,variation);
    vec4 extra=texture(noiseMap,P.xz*.305+.17);
    if(!tile){
      groundFinish(coords,variation,dc,tangent);
      du=dFdx(coords);dv=dFdy(coords);
      vec2 cell=abs(fract((P.xz+vec2(1.23,.046))/3.5)-.5)*3.5;
      float seam=1.-smoothstep(.004,.012,min(cell.x,cell.y)+.006*(variation.a-.5));
      float grime=1.-.43*smoothstep(.30,.75,variation.b*extra.g+.33*extra.r);
      dc*=grime*(1.-.61*seam);
      dc*=.71+.36*variation.r+.12*extra.b;
      r=.81;
    }
    if(inclined) {
      water.x=max(smoothstep(1.95,2.685,-P.y),.1+.2*extra.r);
      water.y=0.;
    }
    dc*=mix(1.,.34,water.x);
    r=mix(r,min(r,.21),water.x);
    r=mix(r,.087,water.y);
    tangent.xy*=mix(1.,.016,water.y);
    if(P.z< -17.9&&water.x>.01)tangent.xy+=dropSlope(P.xz,P.x<0.?1:2)*water.x;
  }
  if(kind==12){
    float damp=smoothstep(.39,.75,.49*variation.b+.35*variation.r+
        .16*texture(noiseMap,P.xz*.617).g);
    r=mix(.92,.44,damp);
    dc*=1.-.36*damp;
  }
  if(kind==9){
    // Very shallow, organically stained water beneath the diving platforms.
    float depth=clamp((-5.9375-P.z)/7.5,0.,.075);
    float dirt=smoothstep(.34,.79,variation.g*.68+variation.r*.32+.17*variation.a);
    dc=mix(vec3(.016,.031,.028),vec3(.044,.045,.02),dirt);
    r=.055+.073*dirt;
    vec2 wave=texture(noiseMap,P.xz*.347+vec2(.004,.009)*time).rg-.5;
    vec2 ripple=wave*.017+rippleSlope(P.xz)+dropSlope(P.xz,0);
    tangent=vec3(ripple,1.);
    du=dFdx(coords);dv=dFdy(coords);
    a=mix(.26,.64,smoothstep(.002,.061,depth))*smoothstep(0.,.009,depth);
    water=vec2(1.);
  }
  #if SURFACE == 13
  vec3 detail=N;
  #else
  vec3 detail=mappedNormal(N,tangent,dpdx,dpdy,du,dv);
  #endif
  #if HAS_FINISH || LOOSE_GLAZE
  // Convert the subpixel normal variance to a wider GGX slope distribution.
  // This suppresses single-pixel sparks on distant chips and grout edges.
  vec3 dxN=dFdx(detail),dyN=dFdy(detail);
  float variance=.068*(dot(dxN,dxN)+dot(dyN,dyN));
  r=sqrt(sqrt(min(1.,r*r*r*r+min(.016,variance))));
  #endif
  #if SURFACE == 0
  // Smooth normals may point through the back of a folded, two-sided
  // sheet. A reflection from there sees the contents, never an open window.
  vec3 geometric=normalize(cross(dpdx,dpdy)+vec3(1e-21));
  float geoFacing=sat(dot(geometric,V));
  float invalid=1.-smoothstep(.0,.32,abs(dot(geometric,N)));
  float correction=max(.0,.14*geoFacing-dot(detail,V));
  detail=normalize(mix(detail,geometric,invalid)+V*correction);
  #endif
  #if EDGE_FINISH
  roundEdge(detail,geometric,dpdx,dpdy,dc,r,metal);
  #endif
  float nl=dot(N,sun),nv=sat(dot(detail,V));
  float lit=kind!=3&&nl>-.04?penumbra(P,N,max(0.,nl)):0.;
  float diff=max(0.,dot(detail,sun))*smoothstep(-.045,.082,nl);
  vec3 indirectLight=bounceLight(P,N,detail);
  // The actual service lights belong to the adjoining hall. Return a
  // little of their spill through the old lintel, where the baked shell
  // terminates. The enamel catches an extra bounce from the opposite tank.
  if(P.z< -28.42&&P.z> -31.92&&abs(P.x+2.885)<2.78){
    vec3 aperture=vec3(-2.885,1.34,-31.74);
    vec3 q=aperture-P;
    q.xy-=clamp(q.xy,vec2(-.596,-.982),vec2(.596,.982));
    float d2=dot(q,q);
    float spread=max(0.,dot(detail,q)*inversesqrt(d2+.011));
    float signEdge=dot((P-vec3(-2.885,2.60,-31.442))*vec3(.78,1.58,2.74),
                       (P-vec3(-2.885,2.60,-31.442))*vec3(.78,1.58,2.74));
    float spill=(.119*spread+.014)/(1.+d2*1.72)*(1.-smoothstep(3.,7.,d2));
    float returnLight=exp(-signEdge*1.63)*(.06+.13*max(0.,N.z));
    indirectLight+=vec3(.96,.726,.469)*(spill+returnLight)*mix(.38,1.,indirect);
  }
  // Lightmap faces already include the visibility integral. Probe-lit
  // meshes carry separate front/back contact factors in their spare UVs.
  float cavity=0.;
  #if SURFACE != 13
  if(vLight.x<0.)cavity=sat(gl_FrontFacing?-1.-vLight.x:vLight.y);
  indirectLight*=1.-.72*cavity;
  #endif
  if(kind==3) {
    // The thin blade and canopy meshes transmit warm side light.
    lit=penumbra(P,N*sign(nl),abs(nl));
    diff=.125+.658*abs(nl);
    float transmission=pow(sat(dot(-V,sun)),6.);
    // Thin leaves pass warm light between the veins. Limit forward gain
    // to keep crowns against the sky from washing out to flat yellow.
    dc*=vec3(1.,1.,.91)*(1.+.87*transmission);
  }
  // A lead-free vitreous glaze with IOR 1.52 over diffuse ceramic,
  // transitioning to IOR 1.33 where continuous water covers the surface.
  float dielectric=mix(mix(.036,.04258,glaze),.02006,water.y);
  vec3 f0=mix(vec3(dielectric),dc,metal);
  vec3 sunTerm=lit*sunPower;
  vec3 brdf=dc*(1.-metal*.88);
  vec3 fresnelIBL=vec3(0.);
  if(kind!=3){
    vec2 dfg=integratedGGX(nv,r);
    fresnelIBL=f0*dfg.x+dfg.y;
    // Energy returned by the clear layer never reaches the pigment.
    brdf*=1.-fresnelIBL*max(glaze,water.x);
  }
  vec3 result=brdf*(indirectLight+sunTerm*diff);
  if(kind!=3) {
    vec3 spec=microfacet(f0,detail,H,V,max(0.,dot(detail,sun)),max(.09,r));
    result+=spec*sunTerm*diff;
    vec3 incoming=indirectLight*(.68-.36*r);
    #if SURFACE != 4 && SURFACE != 9
    if(reflectionPass<.5&&hasReflection&&environmentGain>.0&&(r<.69||metal>.05)) {
      vec3 R=reflect(-V,detail);
      // Fresnel rotation at chipped edges must not send a ray back into
      // the substrate. Keep it on the illuminated side of the triangle.
      #if SURFACE == 0
      float horizon=smoothstep(-.21,.16,dot(R,geometric));
      #else
      float horizon=1.;
      #endif
      R=normalize(R+N*max(.0,.018-dot(R,N)));
      vec3 room=environmentReflection(P,R,r);
      float surface=max(max(glaze,metal),1.-smoothstep(.42,.70,r));
      float range=smoothstep(.0,.011,luminance(indirectLight)+diff*lit*.14);
      float weight=environmentGain*surface*(.38+.62*range);
      incoming=mix(incoming,room,weight*horizon)*mix(.56,1.,horizon);
    }
    #endif
    // The projected reflection replaces the local environment where valid.
    // Apply Fresnel once, after selecting the source of incident radiance.
    if((kind==1||kind==9)&&reflectionPass<.5&&hasReflection&&N.y>.84&&
        (kind==9||water.x>0.||glaze>0.)&&mirrorRegion.z>mirrorRegion.x&&
        (kind==9||vLight.z<4.5||vLight.z>8.5||P.z>=5.49)) {
      vec4 ref=mirrorVP*vec4(P,1.);
      vec2 mirror=ref.xy/ref.w*.5+.5;
      vec2 wav=textureLod(noiseMap,P.xz*.48,0.).rg-.5;
      vec2 offset=wav*.0027+detail.xz*(kind==9?.47:.089);
      vec2 uv=mirror+offset;
      vec2 pixels=vec2(textureSize(mirrorMap,0));
      vec2 border=min(uv-mirrorRegion.xy,mirrorRegion.zw-uv)*pixels;
      float radius=kind==9?1.:max(1.,.232*r*r*pixels.y);
      // Avoid reading stale pixels across the cropped viewport, including
      // the complete footprint at the coarser of the two mipmap levels.
      float trust=smoothstep(1.,3.,min(border.x,border.y)/radius);
      float strength=mix(max(.38*water.x,.83*glaze),1.,water.y);
      vec3 reflected=textureLod(mirrorMap,uv,log2(radius)).rgb;
      incoming=mix(incoming,reflected,trust*strength);
    }
    if(kind==9){
      float refl=fresnelIBL.x;
      a+=refl*(1.-a);
      result=mix(result,incoming,refl/max(.001,a));
    }else {
      // A neighbouring object masks grazing rays before they reach the room.
      float masking=1.-cavity*(.94-.22*nv);
      result+=incoming*fresnelIBL*masking;
    }
  }
  if(torchPower>.0){
    vec3 lamp=torchPosition-P;
    float d=max(.02,length(lamp));
    vec3 L=lamp/d;
    float front=dot(N,L);
    if(front>0.||kind==3) {
      vec3 l=directHandLight(P,front<0.?-N:N,L,d);
      float nL=kind==3?.74*abs(front):max(0.,dot(detail,L))*smoothstep(.0,.11,front);
      vec3 spec=microfacet(f0,detail,normalize(V+L),V,nL,max(.094,r));
      result+=(brdf+spec)*nL*l;
    }
    if(indirect>.001&&reflectionPass<.5)
      result+=brdf*secondaryHandLight(P,detail)*(indirect*(1.-.67*cavity));
  }
  if(kind==2) {
    result+=min(vec3(.29,.42,.49),indirectLight*vec3(.37,.54,.67)+sunTerm*.07)*pow(1.-nv,3.);
  }
  if(exterior){
    float fog=1.-exp(-.0025*max(0.,dist-6.));
    float forward=pow(max(0.,dot(-V,sun)),4.);
    result=mix(result,vec3(1.18,1.46,1.8)+vec3(1.84,1.21,.59)*forward,fog);
  }
  fragColor=vec4(max(vec3(0.),result)*gain,a);
}
`,Cr=`// Small props need detail at hand distance. Use their own UVs for an
// individual garment or wrapper and metric texture projection for hard
// surfaces. Preserve clean label ink, clean enamel and worn metal as
// different materials even when the light catches only a narrow edge.
void propFinish(vec3 p, vec3 n, vec3 dx, vec3 dy, inout vec2 du, inout vec2 dv,
    inout vec3 dc,inout vec3 tangent,inout float r,inout float metal) {
  int k=propFamily;
  if(k==0)return;
  if(k<=3) {
    r=clamp(.5+.5*tangent.z,.18,.96);
    tangent.z=sqrt(max(.05,1.-dot(tangent.xy,tangent.xy)));
    float wear=texture(noiseMap,vUV*vec2(1.43,.86)).a;
    dc*=.80+.35*wear;
    if(k==2) {
      float oxide=smoothstep(.22,.67,dc.r-dc.b);
      r=mix(r,.735,oxide);
    }
    return;
  }
  if(k==9||k==10||k==12) {
    bool film=k==9;
    vec3 grain=texture(microMap,vUV*(film?2.:k==12?1.73:3.26)).rgb*2.-1.;
    if(film){
      tangent.xy=grain.xy*1.03;
      r=clamp(.565+.48*grain.z,.284,.56);
    }else{
      tangent.xy+=grain.xy*(k==12?.21:.50);
      r=clamp(r+.18*dot(grain.xy,grain.xy),.62,.98);
      dc*=1.-.41*dot(grain.xy,grain.xy);
    }
    return;
  }
  // Triplanar scratches follow the curved shells of lamp sockets, valves
  // and bottles. Explicit gradients keep seams out of the texture LOD.
  vec3 w=n*n; w*=w; w/=max(1.e-6,w.x+w.y+w.z);
  vec3 q=p*3.125;
  dx*=3.125;dy*=3.125;
  vec3 a=textureGrad(microMap,q.zy,dx.zy,dy.zy).xyz*2.-1.;
  vec3 b=textureGrad(microMap,q.xz,dx.xz,dy.xz).xyz*2.-1.;
  vec3 c=textureGrad(microMap,q.xy,dx.xy,dy.xy).xyz*2.-1.;
  vec3 gradient=w.x*vec3(0.,a.g,a.r)+w.y*vec3(b.r,0.,b.g)+w.z*vec3(c.rg,0.);
  float wear=dot(w,vec3(a.b,b.b,c.b));
  float scratch=smoothstep(.065,.64,wear);
  float pit=smoothstep(.065,.67,-wear);
  vec4 stain=texture(noiseMap,p.xz*1.37+p.y*vec2(-.81,.69));
  float oxide=smoothstep(.47,.752,stain.r*.48+stain.a*.23+stain.g*.29);
  float dust=stain.a*.32+stain.g*.51+.17*max(0.,n.y);
  float hard=(k==4||k==11?1.:.28);
  float patina=hard*(.33*oxide+.52*pit);
  metal*=1.-patina;
  dc=mix(dc,dc*vec3(.61,.32,.137)+vec3(.024,.012,.004),patina);
  dc*=1.08-.22*dust-.27*pit;
  if(k>=4 && k<=7) {
    // Mottled deposits and fine abrasions interrupt the reflections on
    // old phenolic casings, enamelware, painted fittings and glass.
    float dried=smoothstep(.50,.73,stain.r*.48+stain.b*.32+stain.a*.20);
    float soil=clamp(.19*dried+.11*stain.g+.49*pit,0.,.77);
    dc=mix(dc,dc*vec3(.46,.305,.154)+vec3(.012,.008,.003),soil);
    r=mix(r,max(r,.71),soil);
    metal*=1.-soil;
  }
  dc+=vec3(.015,.012,.008)*smoothstep(.48,.84,dust)*max(0.,n.y);
  dc+=scratch*(k==4||k==8?.09:.015);
  r=clamp(r+.06*oxide+.119*pit+.24*(dust-.47)+scratch*(k==4?-.075:.123),.115,.983);
  // Add small world-space perturbations to the tangent normal on the
  // existing UV chart, even when the original mesh has no authored UVs.
  if(k!=8&&k!=11){
    float bump=k==4?.31:k==5?.24:k==6?.157:.42;
    vec3 d=normalize(n+bump*gradient);
    vec3 up=abs(n.y)>.9?vec3(0.,0.,1.):vec3(0.,1.,0.);
    vec3 t=normalize(cross(up,n)),v=cross(n,t);
    du=vec2(dot(t,dx),dot(v,dx));dv=vec2(dot(t,dy),dot(v,dy));
    tangent=vec3(dot(d,t),dot(d,v),dot(d,n));
  } else tangent.xy+=.123*(w.x*a.rg+w.y*b.rg+w.z*c.rg);
}

#if EDGE_FINISH
void roundEdge(inout vec3 detail,vec3 geometric,vec3 px,vec3 py,
               inout vec3 dc,inout float rough,inout float metal) {
  // Analytic rolled edge. Gradients of the two in-plane distances give
  // the tangent directions even on rotated and mirrored props. Fade the
  // roll as it becomes subpixel to avoid distant sparkling highlights.
  vec2 du=dFdx(vMargins.xz),dv=dFdy(vMargins.xz);
  vec2 span=vMargins.xz+vMargins.yw;
  float shortest=min(span.x,span.y);
  float limit=propFamily==0?.0032:propFamily==5?.0018:.00125;
  float radius=min(limit,.18*shortest);
  vec2 dist=min(vMargins.xz,vMargins.yw);
  vec2 footprint=max(vec2(.00003),abs(du)+abs(dv));
  vec2 visible=clamp((radius+.5*footprint-dist)/(.87*radius+footprint),0.,1.);
  if(shortest<.001||max(visible.x,visible.y)<.022)return;
  vec2 signedWidth=visible*visible*sign(vMargins.xz-vMargins.yw);
  vec3 gradient=cross(py,geometric)*dot(signedWidth,du)+cross(geometric,px)*dot(signedWidth,dv);
  detail=normalize(detail+.89*gradient/max(.000000000001,length(cross(px,py))));
  float wear=max(visible.x,visible.y);
  dc+=wear*mix(vec3(.026,.019,.012),vec3(.057,.049,.039),metal);
  rough=mix(rough,max(.22,rough*.78),wear);
}
#endif
`,Ar=`// Surface coordinates are in metres. Use the same seed space for contiguous
// sections of the same wall, rather than restarting the patina on each mesh.
vec3 hashCell(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  return fract((h.xxy+h.yzz)*h.zyx);
}
vec2 faceCoords(vec3 p,vec3 n) {
  if(abs(n.y)>.68)return p.xz;
  return vec2(abs(n.z)>abs(n.x)?p.x:p.z,p.y);
}
float brokenLine(float x,float edge,float aa) {
  return 1.-smoothstep(edge-aa,edge+aa,abs(x));
}
vec3 unpackN(vec2 uv) { return texture(weatherN,uv).xyz*2.-1.; }

// Barycentric weights over a triangular lattice. Each vertex anchors an
// independently shifted, mirrored and scaled piece of physical material.
// In contrast to sampling fract(uv), derivatives stay continuous at a seam.
void triGrid(vec2 p,out vec3 weights,out vec2 a,out vec2 b,out vec2 c){
  vec2 q=vec2(p.x-.57735027*p.y,1.15470054*p.y);
  vec2 id=floor(q), f=fract(q);
  float lower=1.-f.x-f.y;
  a=id+vec2(lower<0.?1.:0.);
  b=id+vec2(1.,0.);c=id+vec2(0.,1.);
  weights=vec3(abs(lower),lower<0.?1.-f.y:f.x,lower<0.?1.-f.x:f.y);
}
void plasterLayer(vec2 coord,vec2 cell,vec2 dx,vec2 dy,vec2 seed,
                  out vec3 paint,out vec3 slope,out float hardness){
  vec3 rand=hashCell(cell+seed), q=hashCell(cell-seed+28.75);
  vec2 center=vec2(cell.x+cell.y*.5,.8660254*cell.y);
  float flip=rand.x<.5?-1.:1.;
  vec2 scale=vec2(flip,1.)*(.318+.086*rand.y);
  vec2 local=(coord-center)*scale+.5+(q.xy-.5)*.167;
  // Strips are cropped inside the silhouette of the lattice tent.
  float id=rand.z<.34?0.:rand.z<.665?1.:2.;
  vec2 uv=vec2(local.x,(3.-id+local.y)*.25);
  vec2 ds=scale*vec2(1.,.25);
  paint=textureGrad(weather,uv,ds*dx,ds*dy).rgb*(.84+.26*q.z);
  slope=textureGrad(weatherN,uv,ds*dx,ds*dy).xyz*2.-1.;
  slope.x*=flip;
  hardness=1.-smoothstep(.06,.68,luminance(paint));
}
void weathering(vec2 st,vec3 P,vec3 N,vec4 fine,inout vec3 dc,inout vec3 ts,inout float r) {
  bool west=P.x<-13.98;
  bool endWall=abs(P.z)>17.;
  bool east=P.x>5.28;
  vec2 seed=vec2(endWall?7.:west?12.:east?27.:44.,endWall?sign(P.z)*12.4:20.);
  vec2 q=(st+seed)*vec2(.332,.645);
  vec4 climate=texture(noiseMap,st*vec2(.058,.093)+seed*.173);
  vec4 crust=texture(noiseMap,st*.83+climate.gr*.13);
  vec4 weep=texture(noiseMap,st*vec2(.57,.056)+seed*.114);
  vec2 a,b,c;
  vec3 w;
  triGrid(q,w,a,b,c);
  vec2 dx=dFdx(q),dy=dFdy(q);
  vec3 pa,pb,pc,sa,sb,sc,distress;
  plasterLayer(q,a,dx,dy,seed,pa,sa,distress.r);
  plasterLayer(q,b,dx,dy,seed,pb,sb,distress.g);
  plasterLayer(q,c,dx,dy,seed,pc,sc,distress.b);
  // Height and flake boundaries erode the blend line between samples.
  w*=.23+.72*distress+crust.grb*.45;
  w=w*w*w;
  w/=max(.000001,dot(w,vec3(1.)));
  vec3 patina=pa*w.x+pb*w.y+pc*w.z;
  vec3 slope=sa*w.x+sb*w.y+sc*w.z;
  float bare=smoothstep(.22,.69,climate.g*.46+crust.b*.19+fine.r*.33+distress.r*.15);
  float amount=clamp(.65+.37*bare,.38,1.);
  dc=mix(dc,patina*vColor,amount);
  ts=mix(ts,slope,amount);
  ts.xy+=texture(microMap,st*.97).xy*.28-.14;
  // Two generations of paint, with a surviving line above the glazed dado.
  float oldLine=vLight.z<1.5?1.39:1.55;
  float oldHeight=oldLine-P.y+.012*(fine.a-.5)+.01*(crust.g-.5);
  float coverage=smoothstep(.22,.43,patina.g*.54+crust.r*.34+fine.g*.24+crust.a*.18-.15);
  vec3 lower=vLight.z>1.5&&vLight.z<2.5?vec3(.37,.545,.399):vec3(.126,.506,.483);
  if(endWall)lower*=vec3(1.42,.84,.83);
  dc*=mix(vec3(1.),lower,smoothstep(-.008,.008,oldHeight)*coverage);
  dc*=1.-.77*brokenLine(oldHeight-.07,.024,.004)*coverage;
  float foot=1.-smoothstep(.045,.15+.95*climate.g+.26*crust.r,P.y);
  float water=foot*(.21+.53*weep.g+.37*fine.a);
  // Run-off follows sills, the underside of the gallery and storm damage
  // at the roof spring. The stretch and phase vary from bay to bay.
  float bay=floor((st.x+.018)/3.5);
  vec3 bayData=hashCell(vec2(bay,seed.x));
  float top=west?1.375:endWall?4.06:4.34;
  if(P.x>6.)top=1.;
  if(P.y>top)top=P.x>5.79?3.44:west?7.46:endWall?7.81:7.8;
  float run=(top-P.y)/(.64+bayData.y*3.13);
  vec2 drips=vec2(st.x*(.192+.097*bayData.x)+bayData.z,1.-clamp(run,.004,.997));
  float stain=texture(traces,drips).r*smoothstep(-.008,.03,run)*(1.-smoothstep(.62,1.,run));
  float damp=water+.59*smoothstep(.28,.61,weep.g*.67+fine.g*.28+.37*crust.a-.22);
  damp+=smoothstep(.32,.68,climate.r*weep.b+.28*crust.g)*.62;
  vec3 tint=mix(vec3(.47,.35,.27),vec3(.17,.199,.12),climate.g);
  dc*=mix(vec3(1.),tint,sat(damp));
  dc*=mix(vec3(1.),vec3(.355,.135,.048),sat(pow(stain,.64)*1.46));
  dc*=(.73+.39*climate.b+.25*crust.g)*(.71+.50*fine.b);
  // A fracture is tied to a single structural region, independent of how
  // often the underlying plaster has been replastered.
  vec2 cellSize=vec2(3.5,4.32),cell=floor((st+seed.xy)/cellSize);
  vec3 crackId=hashCell(cell);
  vec2 fracture=fract((st+seed.xy)/cellSize);
  fracture.x+=.38*(crackId.x-.5);
  float crack=texture(traces,fracture).g;
  crack*=smoothstep(.0,.13,min(fracture.y,1.-fracture.y))*smoothstep(.39,.66,crackId.g);
  dc*=1.-min(.96,crack*3.2);
  r=clamp(.88+.21*(crust.g-.5)-.19*damp,.46,.99);
}

void stoneLayer(vec2 p,vec2 id,vec2 dx,vec2 dy,out vec3 color,out vec3 slope){
  vec3 rnd=hashCell(id);
  vec2 flips=step(.5,rnd.xy)*2.-1.;
  vec2 scale=flips*(.91+.28*rnd.z);
  vec2 uv=p*scale+rnd.yz;
  color=textureGrad(albedoMap,uv,dx*scale,dy*scale).rgb*(.87+.28*rnd.x);
  slope=textureGrad(normalMap,uv,dx*scale,dy*scale).xyz*2.-1.;
  slope.xy*=flips;
}
void groundFinish(vec2 coord,vec4 field,inout vec3 color,inout vec3 ts){
  vec2 a,b,c;
  vec3 w;
  vec2 q=coord/(vWorld.x>5.61?3.2:1.85);
  triGrid(q*.77,w,a,b,c);
  vec2 dx=dFdx(q),dy=dFdy(q);
  vec3 ca,cb,cc,sa,sb,sc;
  stoneLayer(q,a,dx,dy,ca,sa);
  stoneLayer(q,b,dx,dy,cb,sb);
  stoneLayer(q,c,dx,dy,cc,sc);
  w*=.54+field.rgb;
  w=w*w*w;
  w/=max(.00001,dot(w,vec3(1.)));
  color=(ca*w.x+cb*w.y+cc*w.z)*vColor;
  ts=sa*w.x+sb*w.y+sc*w.z;
  ts.xy*=normalGain;
}

// The lower row of the material atlas contains the rough tile bed and
// saturated organic film. These scans are periodic; mips use true gradients.
vec2 wetUV(vec2 q,float slot){
  return (vec2(.5,.25)*(.005+.99*fract(q)))+vec2(slot*.5,0.);
}
vec3 substrateColor(vec2 q,float slot){
  return textureGrad(weather,wetUV(q,slot),dFdx(q)*vec2(.5,.25),dFdy(q)*vec2(.5,.25)).rgb;
}
vec3 substrateNormal(vec2 q,float slot){
  return textureGrad(weatherN,wetUV(q,slot),dFdx(q)*vec2(.5,.25),dFdy(q)*vec2(.5,.25)).xyz*2.-1.;
}

void ceramic(vec2 st,vec3 P,vec3 N,vec4 variation,inout vec3 dc,inout vec3 ts,
             inout float r,out float glaze) {
  bool wall=abs(N.y)<.68;
  bool bath=vLight.z>4.5&&vLight.z<7.5;
  bool stepTile=vLight.z>6.5&&vLight.z<7.5;
  bool north=vLight.z>=7.5;
  vec2 size=stepTile?vec2(.13,wall?.16:.17):vec2(.125);
  vec2 base=wall?vec2(-11.50,-.086):vec2(-11.50,-12.5);
  if(wall&&abs(N.x)>.7)base.x=-12.5;
  if(stepTile)base=vec2(-9.1,wall?0.:12.5);
  if(north)base=vec2(0.,wall?1.55:0.);
  vec2 tile=(st-base)/size;
  vec2 id=floor(tile);
  vec2 seed=vec2(wall?71.22:4.7,wall?P.x< -6.5?54.:52.:17.8);
  vec3 tone=hashCell(id+seed);
  vec2 center=(id+.5)*size+base;
  vec4 erosion=texture(noiseMap,st*.761+seed*.43);
  vec4 climate=texture(noiseMap,st*.091+seed*.47);
  vec4 island=textureLod(noiseMap,center*.237+seed,0.);
  vec4 salt=texture(noiseMap,st*2.85+.22);
  vec2 f=(fract(tile)-.5)*size;
  vec2 edge=size*.5-abs(f);
  float chip=.0021*(salt.a-.5)+.001*(erosion.g-.5);
  float radius=min(edge.x,edge.y)+chip;
  float corner=length(max(abs(f)-size*.5+.011,vec2(0.)));
  radius=min(radius,.011-corner+chip);
  float joint=.0017+.00065*tone.z;
  vec2 fw=fwidth(st);
  float width=min(.064,mix(fw.x,fw.y,step(edge.y,edge.x))*.55+.00045);
  float mortar=1.-smoothstep(joint-width,joint+width,radius);
  float flatness=1.-smoothstep(.007,.048,width);
  mortar=mix(.053,mortar,flatness);
  // Four cobalt lane lines, terminals at each end and crosses on the end
  // walls. Paint and grout age together; broken tiles interrupt the stripe.
  float ux=abs(mod(P.x+11.5,2.50)-1.25);
  float longitudinal=abs(P.z+.375);
  float ink=0.;
  float stripe=0.;
  if(!wall&&!stepTile&&bath) {
    ink=max(brokenLine(ux,.1249,fw.x*.58+.00016)*brokenLine(longitudinal,10.375,fw.y*.6+.0003),
      brokenLine(ux,.625,fw.x*.58+.0003)*brokenLine(longitudinal-10.25,.126,fw.y*.61+.0003));
    stripe=smoothstep(4.47,4.52,abs(P.x+6.5));
  } else if(wall&&!stepTile) {
    if(abs(N.z)>.85&&bath){
      ink=max(brokenLine(ux,.124,fw.x*.56+.0003),brokenLine(ux,.5,fw.x*.6+.0001)*
         brokenLine(P.y+.84,.124,fw.y*.58+.0001))*smoothstep(.17,.23,-P.y);
    }
    float sy=bath?-P.y-.086:north?1.55-P.y:1.38-P.y;
    stripe=brokenLine(sy-.125,.124,.004+fw.y*.5)+brokenLine(sy-.56,.061,.003+fw.y*.5)*.81;
  }
  float floorY=clamp(-2.72+(P.z+6.5)/7.5,-2.72,-1.12);
  float nearBottom=wall?1.-smoothstep(0.,.39+.32*erosion.g,bath?P.y-floorY:P.y):
    1.-smoothstep(.05,.71,min(5.-abs(P.x+6.5),12.5-abs(P.z)));
  if(north&&!wall)nearBottom=0.;
  float nearTide=bath&&wall?brokenLine(P.y+.352+(variation.r-.5)*.061,.014,.026):0.;
  float damage=.36*island.r+.36*island.g+.13*island.b+.115*tone.z+.08*erosion.r;
  damage+=nearBottom*.09+.06*climate.g;
  if(stepTile)damage-=.07;
  float gap=smoothstep(.689,.70,damage);
  float crack=texture(traces,st*vec2(.39,.46)+vec2(.11,.34)*floor(st.y/2.5)).g;
  gap=max(gap,step(.88,tone.r)*smoothstep(.47,.52,crack*.62+erosion.g*.32+salt.r*.18));
  gap=max(gap,smoothstep(.73,.80,(1.-smoothstep(.0,.012,radius))*.28+erosion.r*.22+salt.g*.48));
  // Discrete tile tilt remains coherent as the viewer moves. Create a
  // distinct narrow bevel on both sides of the dark recessed joint.
  vec2 bevel=sign(f)*(1.-smoothstep(vec2(joint),vec2(joint+.0042+width),edge));
  ts.xy=ts.xy*.23+(tone.xy-.5)*.043+bevel*.39*flatness;
  ts.xy+=(texture(microMap,st*1.72).xy-.5)*.11;
  float shade=.86+.23*tone.y+.09*(tone.z-.5);
  dc*=shade*mix(vec3(1.),vec3(.69,.77,.744),step(.901,tone.z));
  if(wall&&bath){
    float blue=smoothstep(.36,.6,climate.g*.4+island.r*.42+tone.z*.10);
    dc*=mix(vec3(1.14,1.05,.94),vec3(.311,.658,.926),blue);
  }
  if(!wall)dc*=vec3(.835,.907,.961);
  dc*=mix(vec3(1.),vec3(.145,.435,.671),sat(stripe));
  dc=mix(dc,vec3(.008,.015,.021)*(.48+variation.r*.94)+dc*.012,ink);
  float browning=sat(.36*climate.g+.4*variation.b+.24*erosion.g);
  dc*=mix(vec3(1.1),vec3(.48,.345,.216),smoothstep(.34,.84,browning));
  dc*=1.-min(.89,crack*3.42);
  vec2 dCoord=st*.54+.12*climate.rb;
  vec3 bed=substrateColor(dCoord,0.);
  vec3 bedNormal=substrateNormal(dCoord,0.);
  vec3 jointTint=vec3(.038,.041,.039)*(.35+erosion.g*1.5)+bed*.07;
  dc=mix(dc,jointTint,mortar*.97);
  dc=mix(dc,bed*.94,gap);
  float mildew=smoothstep(.39,.72,island.g*.21+variation.g*.23+erosion.g*.28+nearBottom*.37+.17*salt.g);
  if(bath){
    mildew=max(mildew,smoothstep(2.42,2.77,-P.y+.123*(erosion.r-.5))*.89);
    mildew=max(mildew,nearTide*(.59+.33*erosion.r));
  }
  if(wall){
    float height=bath?-.086:north?1.55:1.38;
    float run=clamp((height-P.y)/2.,.01,.99);
    float seep=texture(traces,vec2(st.x*.256+seed.x,1.-run)).r;
    dc*=mix(vec3(1.),vec3(.42,.123,.062),sat(seep*1.85+nearTide*.16));
    // Local rust streaks under the metal water-return rings.
    if(bath&&abs(N.x)>.8) {
      float inlet=round((P.z+10.89)/3.13);
      float z=3.13*inlet-10.89;
      float y=mod(inlet,2.)>.5?-.68:max(-1.23,clamp(-2.72+(z+6.5)/7.5,-2.72,-1.12)+.37);
      float rust=brokenLine(P.z-z+(erosion.r-.5)*.083,.022,.04+.06*salt.g);
      rust*=smoothstep(0.,.071,y-P.y)*(1.-smoothstep(.12,.72,y-P.y));
      dc*=mix(vec3(1.),vec3(.55,.146,.039),rust);
    }
  }
  vec2 mossUV=st*.572+.41*variation.rg+.31;
  vec3 film=substrateColor(mossUV,1.);
  dc=mix(dc,film*vec3(1.25,1.06,.92),mildew);
  float roughSpot=max(mildew,max(gap,mortar));
  ts=mix(ts,bedNormal*.94,roughSpot);
  glaze=(1.-max(gap,mortar))*(1.-mildew);
  float scale=smoothstep(.55,.78,.62*erosion.g+.38*salt.r);
  r=mix(.115+tone.x*.094+.048*erosion.r+.083*scale,.84+.11*salt.g,roughSpot);
}

// Original 18 cm faience in the smaller washroom. Respect the authored
// tile joints and broken-out sections, including the 7 cm sawn first row.
// The enamel crown, slope and wear vary independently for every tile.
void faience(vec2 wall,vec3 P,vec4 variation,inout vec3 dc,inout vec3 ts,
              inout float r,out float glaze){
  vec2 q=vUV*10.;
  vec2 uv=fract(q)-.5;
  vec3 tone=hashCell(floor(q)+vec2(4.,.713)*round(dot(P,normalize(vNormal))*10.));
  vec2 edge=.5-abs(uv),fw=fwidth(q);
  vec2 bevel=1.-smoothstep(vec2(.012),.034+fw*.36,edge);
  float mouth=min(edge.x,edge.y);
  float w=min(.24,.51*max(fw.x,fw.y))+.0002;
  float grout=1.-smoothstep(.012-w,.012+w,mouth);
  float etched=smoothstep(.078,.25,length(ts.xy));
  float crust=texture(noiseMap,wall*2.7).g;
  float damage=smoothstep(.54,.84,etched*.68+crust*.24+.16*variation.g);
  float dry=smoothstep(.32,.68,.53*variation.g+.33*crust+.14*tone.z);
  glaze=(1.-max(grout,damage))*(.98-.19*dry);
  vec2 enamel=(tone.xy-.5)*.032+uv*.019+sign(uv)*bevel*.16;
  ts.xy=ts.xy*mix(1.,.32,glaze)+enamel*glaze;
  dc*=mix(.96,1.05,tone.z)*(1.-.26*grout);
  r=mix(.88,.105+.072*tone.z+.068*dry,glaze);
}

vec2 dropSlope(vec2 p,int slot) {
  vec4 impact=drip[slot];
  float age=time-impact.w;
  if(age<0.||age>2.7)return vec2(0.);
  vec2 q=p-impact.xz;
  float d=length(q);
  if(d>.14+age*.64)return vec2(0.);
  float x=d-.526*age;
  float wave=sin(x*109.-7.*age)*exp(-x*x*142.)
            +.45*sin(x*137.-3.*age)*exp(-pow(abs(x+.09),2.)*81.);
  return q*(wave*.033*exp(-age*1.82)/max(.015,d));
}

vec2 rippleSlope(vec2 p) {
  vec2 ripple=vec2(0.);
  for(int k=0;k<6;k++){
    vec4 stepHit=stepWave[k];
    vec2 delta=p-stepHit.xy;
    float d=length(delta);
    float t=time-stepHit.z;
    if(t<0.||t>3.1)continue;
    float r=d-.89*t;
    float w=sin(59.*r-6.*t)*exp(-r*r*22.)+.47*sin(98.*r+2.*t)*exp(-r*r*41.);
    ripple+=delta/max(.01,d)*w*exp(-1.47*t)*stepHit.w*.073;
  }
  return ripple;
}
`,Nr=`// The same octahedral packing and guard bands as tools/baker/specular.hpp.
// Use explicit LOD because work inside the glossy branch is divergent.
uniform sampler2D specularMap;
uniform vec3 centers[20];
vec2 toOct(vec3 w) {
  w/=max(.000001,abs(w.x)+abs(w.y)+abs(w.z));
  vec2 p=w.xz;
  if(w.y<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),p));
  return p*.5+.5;
}
vec3 roughLevel(vec2 uv,vec2 cell,float size) {
  vec2 base=cell*size+vec2(0.,8.*(256.-size))+2.;
  vec3 enc=textureLod(specularMap,(base+(size-4.)*uv)/vec2(1280.,1984.),0.).rgb;
  return (exp2(10.*enc)-1.)/64.;
}
vec3 localSpecular(vec3 hit,int i,float roughness) {
  vec2 uv=toOct(hit-centers[i]);
  float level=clamp(roughness/.18,.0,3.999);
  vec2 cell=vec2(i%5,i/5);
  float size=256.*exp2(-floor(level));
  vec3 a=roughLevel(uv,cell,size);
  vec3 b=roughLevel(uv,cell,size*.5);
  return mix(a,b,fract(level));
}
vec3 boxExit(vec3 p,vec3 r,vec3 low,vec3 high) {
  vec3 o=clamp(p,low+.002,high-.002);
  vec3 side=mix(low,high,step(vec3(0.),r));
  vec3 t=abs(side-o)/max(abs(r),vec3(.000001));
  return o+r*min(t.x,min(t.y,t.z));
}

// Project the ray onto the dominant enclosing surfaces before looking it
// up. Nearby reflections move with the observer. The pool is a concave
// space: a ray crossing the rim keeps travelling inside the nave.
vec3 environmentReflection(vec3 p,vec3 r,float rough) {
  vec3 hit;
  int i=0;
  float blend=0.;
  if(exterior) {
    i=p.x<0.?18:19;
    hit=boxExit(p,r,vec3(-45.,-1.,-50.),vec3(34.,18.,39.));
  } else if(p.z< -17.73) {
    bool rear=p.z< -24.60;
    if(p.x< -9.) {
      float t=clamp((-p.z-20.56)/7.98,0.,1.);
      i=14;
      blend=t*t*(3.-2.*t);
      hit=boxExit(p,r,vec3(-14.5,0.,-31.50),vec3(-9.1,4.05,-17.90));
    } else {
      bool central=p.x< -3.8;
      i=(central?12:16)+(rear?1:0);
      hit=boxExit(p,r,vec3(central?-8.9:-3.7,0.,rear?-31.5:-24.5),
        vec3(central?-3.9:5.5,4.05,rear?-24.7:-17.9));
    }
  } else if(p.x>5.65&&p.y<3.65) {
    float z=clamp(round(p.z/7.),-1.,1.);
    i=10+int(z);
    hit=boxExit(p,r,vec3(5.8,0.,z*7.-3.4),vec3(10.3,3.45,z*7.+3.4));
  } else if(p.x>1.15&&p.y>4.50) {
    i=8;
    hit=boxExit(p,r,vec3(-14.5,0.,-17.5),vec3(5.5,8.52,17.5));
  } else {
    bool tank=p.y<-.024&&abs(p.x+6.5)<5.11&&abs(p.z)<12.63;
    float t=clamp(p.z/(tank?6.:8.)+1.5,0.,3.);
    i=(tank?0:4)+int(t);
    blend=smoothstep(.03,.97,fract(t));
    hit=boxExit(p,r,vec3(-14.5,tank?-2.72:0.,-17.5),vec3(5.5,9.73,17.5));
    if(tank){
      vec3 lower=boxExit(p,r,vec3(-11.5,-2.72,-12.5),vec3(-1.5,0.,12.5));
      if(lower.y<-.001)hit=lower;
    }
  }
  vec3 color=localSpecular(hit,i,rough);
  if(blend>.001)color=mix(color,localSpecular(hit,i+1,rough),blend);
  return color;
}
`,zo=`uniform sampler2D torchBounce;
uniform vec3 bounceOrigin;
uniform float bounceStep;

vec3 directHandLight(vec3 P, vec3 N, vec3 L, float distanceToLamp) {
  vec4 h=torchVP*vec4(P+N*(.0026+.00116*distanceToLamp),1.);
  if(h.w<.066||h.w>33.)return vec3(0.);
  vec3 q=h.xyz/h.w;
  vec2 d=q.xy-.5;
  if(dot(d,d)>.25)return vec3(0.);
  vec3 profile=profileOfBeam(q.xy);
  q.z-=.0000024+.0000036*(1.-sat(dot(N,L)));
  vec2 delta=vec2(1.19)/vec2(textureSize(torchDepth,0));
  // Paired bilinear comparisons prevent single-pixel shadow crawling on
  // railings. The lit side of a receiver uses a normal-dependent offset.
  float v=texture(torchDepth,q)*.24;
  v+=.19*texture(torchDepth,q+vec3(delta*vec2(-.83,.56),0.));
  v+=.19*texture(torchDepth,q+vec3(delta*vec2(.56,.83),0.));
  v+=.19*texture(torchDepth,q+vec3(delta*vec2(.83,-.56),0.));
  v+=.19*texture(torchDepth,q+vec3(delta*vec2(-.56,-.83),0.));
  return v*torchPower*profile/(.67+distanceToLamp*distanceToLamp);
}
vec3 secondaryHandLight(vec3 P,vec3 N) {
  vec3 pos=(P+N*.185-bounceOrigin)/bounceStep;
  vec3 bound=min(pos,31.-pos);
  float mask=smoothstep(.03,2.,min(min(bound.x,bound.z),bound.y));
  if(mask<=0.)return vec3(0.);
  vec2 a=(pos.xy+.5+vec2(floor(pos.z)*32.,0.))/vec2(1024.,64.);
  vec2 b=a+vec2(1./32.,0.);
  vec2 off=vec2(0.,.5);
  vec3 flux=mix(texture(torchBounce,a).rgb,texture(torchBounce,b).rgb,fract(pos.z));
  vec3 moment=mix(texture(torchBounce,a+off).rgb,texture(torchBounce,b+off).rgb,fract(pos.z));
  vec3 direction=moment/max(.00001,luminance(flux));
  float cosine=max(0.,dot(N,direction));
  float diffusion=.26*(1.-min(1.,length(direction)));
  return flux*(cosine+diffusion)*mask;
}
`,Mo=`
precision highp float;
precision highp int;
uniform sampler2D source;
out vec4 result;
float depthByte(ivec2 p) {
  return texelFetch(source,clamp(p,ivec2(0),textureSize(source,0)-1),0).r;
}
`;function Yt(e,t=0){return Mo+`
  void main(){
    ivec2 base=ivec2(gl_FragCoord.xy)*${e-2*t}-${t};
    float a=0.;
    for(int y=0;y<${e};y++)for(int x=0;x<${e};x++)
      a=max(a,depthByte(base+ivec2(x,y)));
    result=vec4(a,0.,0.,1.);
  }`}const Er=Mo+`
void main(){
  result=vec4(0.,0.,0.,depthByte(ivec2(gl_FragCoord.xy)/20));
}`;function Vr(e,t){const{width:n,height:s}=t,o=e.autoClear,r=e.getRenderTarget(),a=[],l=[];function c(i,d,f){const p=f?new it(Math.ceil(n/f),Math.ceil(s/f),{format:wn,minFilter:kt,magFilter:kt,depthBuffer:!1}):t;f&&a.push(p);const u=me(d,{source:h(i.texture)});return l.push(u.material),f||Object.assign(u.material,{transparent:!0,blending:bn,blendSrc:rn,blendDst:St,blendSrcAlpha:St,blendDstAlpha:rn}),u.render(e,p),p}e.autoClear=!1;try{const i=c(t,Yt(5),5),d=c(i,Yt(4),20),f=c(d,Yt(3,1),20);c(f,Er,0)}finally{e.autoClear=o,e.setRenderTarget(r);for(const i of l)i.dispose();for(const i of a)i.dispose()}}const pe=`precision highp float;
precision highp int;
precision highp sampler2DShadow;
precision highp sampler3D;
uniform mat4 sunMatrix;
uniform sampler2DShadow shadowMap;
uniform sampler2D shadowData;
uniform vec3 sun;
uniform float time;
uniform sampler2D noiseMap;
uniform vec3 sunPower;
float sat(float v){return clamp(v,0.,1.);}
float luminance(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
uniform sampler2D opticsTable;
float samplePhase(vec2 pixel,int frame){
  int i=frame&7;
  ivec2 tile=ivec2(pixel)&127;
  vec4 channel=texelFetch(opticsTable,tile+ivec2(384,i<4?128:256),0);
  return (channel[i&3]*255.+.5)/256.;
}
float visibility(vec3 p){
  if(any(greaterThan(abs(p.xy-.5),vec2(.5))))return 1.;
  return texture(shadowMap,p)*texture(shadowData,p.xy).b;
}
uniform sampler2DShadow torchDepth;
vec3 profileOfBeam(vec2 uv) {
  return textureLod(opticsTable,(.5+uv*383.)/vec2(512.,384.),0.).rgb;
}
vec2 integratedGGX(float cosine,float roughness){
  vec2 texel=vec2(384.5,.5)+clamp(vec2(cosine,roughness),0.,1.)*127.;
  vec4 v=textureLod(opticsTable,texel/vec2(512.,384.),0.);
  return v.xy+v.zw/255.;
}
uniform float torchPower;
uniform vec3 torchPosition;
uniform mat4 torchVP;

// A finite spotlight. UV is already mapped to [0,1] in torchVP.
// A single comparison suffices for dust and the volume march.
vec3 beam(vec4 h) {
  if(h.w<.065||h.w>33.)return vec3(0.);
  vec3 q=h.xyz/h.w;
  vec2 d=q.xy-.5;
  if(dot(d,d)>.25)return vec3(0.);
  vec3 profile=profileOfBeam(q.xy);
  float visible=texture(torchDepth,vec3(q.xy,q.z-.0000024));
  return torchPower*profile*visible/(.67+h.w*h.w);
}
// Clip each sightline to the actual air volumes it visits. The volumes
// share faces, so the total stays continuous while crossing a portal.
// Selecting one ceiling by the viewer's room would pop the distant shafts.
float airSpan(vec3 p,vec3 invRay,float limit,vec3 lo,vec3 hi){
  vec3 a=(lo-p)*invRay,b=(hi-p)*invRay;
  vec3 n=min(a,b),f=max(a,b);
  float nearT=max(0.,max(n.x,max(n.y,n.z)));
  float farT=min(limit,min(f.x,min(f.y,f.z)));
  return max(0.,farT-nearT);
}
vec2 airDistances(vec3 eye,vec3 ray,float d){
  vec3 invRay=mix(vec3(-1.),vec3(1.),step(vec3(0.),ray))/max(abs(ray),vec3(.000001));
  float limit=min(36.,d);
  float hall=airSpan(eye,invRay,limit,vec3(-14.74,-2.74,-17.70),vec3(5.65,11.54,17.73));
  float wing=airSpan(eye,invRay,limit,vec3(-14.74,-.05,-31.71),vec3(5.65,4.36,-17.70));
  float side=airSpan(eye,invRay,limit,vec3(5.65,-.05,-10.65),vec3(10.49,3.55,10.65));
  vec2 total=vec2(hall+wing+side,hall+wing+.32*side);
  if(min(eye.z,eye.z+ray.z*limit)< -31.71){
    float link=airSpan(eye,invRay,limit,vec3(-4.15,-.67,-42.),vec3(-1.63,2.95,-31.71));
    float baths=airSpan(eye,invRay,limit,vec3(-9.85,-.13,-58.),vec3(5.87,3.55,-42.));
    float swim=airSpan(eye,invRay,limit,vec3(-16.12,-2.79,-96.),vec3(12.1,13.69,-58.));
    float wade=airSpan(eye,invRay,limit,vec3(12.1,-.4,-85.15),vec3(28.1,8.35,-66.85));
    total+=vec2(link+baths+swim+wade,link*.6+baths*.9+(swim+wade)*.48);
    if(max(eye.x,eye.x+ray.x*limit)>7.72){
      float iris=airSpan(eye,invRay,limit,vec3(7.72,-1.62,-57.225),vec3(33.28,11.37,-31.74));
      float elbow=airSpan(eye,invRay,limit,vec3(12.1,-.05,-66.85),vec3(22.52,4.52,-57.225));
      total+=vec2(iris+elbow,iris*.79+elbow*.49);
    }
  }
  return total;
}
`,Br=pe+`
uniform float pxScale;
uniform vec4 drip[3];
uniform mat4 projectionMatrix,viewMatrix;
out vec3 light;
void main(){
  int slot=gl_VertexID/15;
  vec4 origin=drip[slot];
  float age=time-origin.w;
  float k=float(gl_VertexID);
  float phase=k*2.39996323+origin.w*1.17;
  float a=fract(phase*.56541),b=fract(phase*1.722371);
  float dy=age*(.38+.96*a-4.905*age);
  if(age<0.||dy<=0.){
    gl_Position=vec4(-2.,-2.,-2.,1.);gl_PointSize=1.;return;
  }
  vec2 radius=(.16+b*.62)*age*vec2(cos(phase),sin(phase));
  vec3 p=origin.xyz+vec3(radius.x,dy,radius.y);
  vec4 v=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(pxScale*(.0011+.002*b)/max(.01,-v.z),.75,7.);
  float sunlit=visibility((sunMatrix*vec4(p,1.)).xyz);
  vec3 torch=torchPower>0.?beam(torchVP*vec4(p,1.)):vec3(0.);
  light=(vec3(.118,.144,.171)+sunlit*sunPower*.19+.88*torch)
    *(.36+.67*b)*smoothstep(.0,.012,dy)*(1.-smoothstep(4.,12.,-v.z));
}`,jr=`
precision highp float;
in vec3 light;
out vec4 color;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float r=dot(q,q);
  color=vec4(light,1.-smoothstep(.21,1.,r));
}`;function Ir(e){const t=new Se;t.setAttribute("position",new ve(new Float32Array(135),3));const n=Q(Br,jr,e,{blending:zn,transparent:!0,depthWrite:!1}),s=new Mn(t,n);return s.frustumCulled=!1,s.renderOrder=11,s}const Fe=1,Ke=2,Ie=4,ct=8,$e=16,lt=32,ke=64,Sn=Ie|ct|$e|lt|ke,ot=Fe|Ke|Sn,Po=()=>({l:1,r:-1,b:1,t:-1}),fn=[];function Ce(e,t,n,s,o,r,a=2.49){const l=(f,p)=>n==="x"?new ue(s,p,f,1):new ue(f,p,s,1),c=o-.075,i=r+.075,d=[l(c,-.06),l(c,a+.07),l(i,a+.07),l(i,-.06)];fn.push({a:e,b:t,corners:d,clip:d.map(f=>f.clone()),rect:Po()})}Ce(Fe,Ie,"z",-17.7,-7.5,-5.3);for(const e of[-7,0,7])Ce(Fe,Ke,"x",5.65,e-1,e+1);Ce(ct,Ie,"x",-9,-22.15,-20.45);Ce(ct,$e,"x",-9,-29.98,-28.38);Ce(lt,Ie,"x",-3.8,-22.15,-20.45);Ce(ke,$e,"x",-3.8,-29.98,-28.38);Ce(Ie,$e,"z",-24.6,-7.22,-5.58);Ce(lt,ke,"z",-24.6,2.26,4.11);function Un(e,t,n,s){e.l=Math.min(e.l,t/s),e.r=Math.max(e.r,t/s),e.b=Math.min(e.b,n/s),e.t=Math.max(e.t,n/s)}function Ur(e,t,n){const{rect:s,clip:o,corners:r}=e;s.l=s.b=1/0,s.r=s.t=-1/0;for(let c=0;c<4;c++){const i=o[c].copy(r[c]);(c===0||c===3)&&(i.y=n),i.applyMatrix4(t)}const a=1e-4;let l=o[3];for(const c of o){if(l.w<a!=c.w<a){const i=(a-l.w)/(c.w-l.w);Un(s,l.x+i*(c.x-l.x),l.y+i*(c.y-l.y),a)}c.w>=a&&Un(s,c.x,c.y,c.w),l=c}}function Wr({x:e,z:t}){let n=0;return t>=-17.94&&(n|=e<5.85?Fe:0),e>=5.45&&t>=-10.87&&t<=10.87&&(n|=Ke),t<=-17.46&&(e<=-8.8&&(n|=ct),e>=-9.2&&e<=-3.6&&(t>=-24.8&&(n|=Ie),t<=-24.4&&(n|=$e)),e>=-4&&(t>=-24.8&&(n|=lt),t<=-24.4&&(n|=ke))),n||ot}function Wn(e,t,n=null){const s=Math.min(-.06,(e.y??0)-.02);for(const l of fn)Ur(l,t,s);let o=Wr(e);function r(l,c,i,d,f,p){if(n){const u=n[l];u.l=Math.min(i,u.l),u.r=Math.max(d,u.r),u.t=Math.max(u.t,p),u.b=Math.min(u.b,f)}o|=l,c|=l;for(const u of fn){const v=u.a===l?u.b:u.b===l?u.a:0;if(!v||c&v)continue;const m=u.rect,g=Math.max(i,m.l),x=Math.min(d,m.r),y=Math.max(f,m.b),b=Math.min(p,m.t);g<=x&&y<=b&&r(v,c,g,x,y,b)}}const a=o;for(let l=1;l<=ke;l<<=1)a&l&&r(l,0,-1,1,-1,1);return o}const Gr={hall:Fe,annex:Ke,foyer:Ie,lockers:lt,showers:ct,infirmary:$e,filtration:ke,north:Sn,shell:ot,yard:ot};function _r(e,t,n,s,o){for(let r=1;r<=ke;r<<=1){if(!(t&r))continue;const a=e[r];if(a.l<=-1&&a.r>=1&&a.b<=-1&&a.t>=1){a.clip=o;continue}const l=1/Math.max(1e-7,a.r-a.l),c=1/Math.max(1e-7,a.t-a.b);n.set(2*l,0,0,-(a.l+a.r)*l,0,2*c,0,-(a.b+a.t)*c,0,0,1,0,0,0,0,1),a.clip=a.local.setFromProjectionMatrix(n.multiply(s))}}function ko(e,t){const n=Gr[e]??ot;return n===Fe&&t.max.x>5.65&&t.min.y<3.51&&t.min.z<10.5&&t.max.z>-10.5?Fe|Ke:n}function un(e,t,n){const s=n&&t>1;return s&&Object.assign(e,{isBatchedMesh:!0,boundingSphere:e.geometry.boundingSphere,colorTexture:null,_multiDrawCounts:new Int32Array(t),_multiDrawStarts:new Int32Array(t),_multiDrawCount:0,_matricesTexture:null,_indirectTexture:null,_colorsTexture:null}),s}function Or(e,t,n){const s=(t.ranges??[{sector:t.sector,box:t.geometry.boundingBox,start:0,end:t.geometry.index.count}]).map(r=>({...r,mask:ko(r.sector,r.box)})),o=un(e,s.length,n);return{mesh:e,ranges:s,batched:o,bytes:t.geometry.index.array.BYTES_PER_ELEMENT,water:t.wet===3,box:t.geometry.boundingBox}}function So(e){const t=!!e?.extensions.has("WEBGL_multi_draw"),n=new O,s=new O,o=new Ye,r={};for(let d=1;d<=ke;d<<=1)r[d]={...Po(),local:new Ye};const a=[];let l=0,c=!1;function i(d,f){return c||!!(d&l)&&(r[d]?.clip??o).intersectsBox(f)}return{includes:i,add(d,f){d.frustumCulled=!1,d.matrixAutoUpdate=!1,a.push(Or(d,f,t))},update(d,f=!1,p=!1){n.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),o.setFromProjectionMatrix(n);for(let u=1;u<=ke;u<<=1){const v=r[u];v.l=v.b=1,v.r=v.t=-1}l=Wn(d.position,n,r),c=p,_r(r,l,s,n,o);for(const{mesh:u,ranges:v,batched:m,bytes:g,box:x,water:y}of a){if(u.visible=!1,f&&y||!p&&!o.intersectsBox(x))continue;let b=-1,P=-1,z=0;for(const{start:k,end:T,mask:M,box:S}of v)i(M,S)&&(b<0&&(b=k),m&&(P===k?u._multiDrawCounts[z-1]+=T-k:(u._multiDrawStarts[z]=k*g,u._multiDrawCounts[z++]=T-k)),P=T);b<0||(u.visible=!0,m?u._multiDrawCount=z:v.length>1&&u.geometry.setDrawRange(b,P-b))}return l},mask(d){return Wn(d.position,n.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse))}}}const Oe={origin:[-15.15,-3.15,-32.35],dims:[132,79,253],pitch:.2},Hr={origin:[-17.85,-3.85,-98.35],dims:[192,68,252],pitch:.2775};function Yr(e,t=Oe){const{origin:[n,s,o],dims:[r,a,l],pitch:c}=t,i=new Uint8Array(r*a*l).fill(35),d=r*a,f=new L,p=new L,u=new L;for(const m of e){m.origin?(f.copy(m.origin),p.copy(m.u),u.copy(m.v)):(f.fromArray(m.o),p.fromArray(m.u),u.fromArray(m.v));const g=p.length(),x=u.length();if(g*x<.1||f.z+Math.min(0,p.z)+Math.min(0,u.z)>o+l*c||f.z+Math.max(0,p.z)+Math.max(0,u.z)<o)continue;const y=Math.ceil(g/(c*.44)),b=Math.ceil(x/(c*.44));for(let P=0;P<=b;P++)for(let z=0;z<=y;z++){const k=z/y,T=P/b,M=Math.floor((f.x+k*p.x+T*u.x-n)/c),S=Math.floor((f.y+k*p.y+T*u.y-s)/c),A=Math.floor((f.z+k*p.z+T*u.z-o)/c);M>=0&&M<r&&S>=0&&S<a&&A>=0&&A<l&&(i[(A*a+S)*r+M]=0)}}function v(m,g,x){for(let y=1;y<g;y++)m+=x,i[m]>i[m-x]+1&&(i[m]=i[m-x]+1);for(let y=1;y<g;y++)m-=x,i[m]>i[m+x]+1&&(i[m]=i[m+x]+1)}for(let m=0;m<i.length;m+=r)v(m,r,1);for(let m=0;m<l;m++)for(let g=0;g<r;g++)v(m*d+g,a,r);for(let m=0;m<d;m++)v(m,l,d);return i}function Gn(e,t=Oe){const n=Yr(e,t),s=new gn(n,...t.dims);return s.format=wn,s.minFilter=s.magFilter=kt,s.unpackAlignment=1,s.needsUpdate=!0,s}const _n=new Set(["court","lantern","sculpture","basin"]),Qe=(e,t,n,s,o=4.65)=>new Xe(new L(e,-o-.42,t),new L(n,o,s)),ze={elbow:Qe(12.32,-67.31,16.56,-66.55),court:Qe(18.14,-57.55,22.86,-56.6),play:Qe(11.62,-78.38,12.53,-70.65),pool:Qe(-4.42,-58.56,-.58,-57.43,3.54),ramp:Qe(-4.28,-42.52,-1.47,-41.26,3.24)},Xr=new Ye,To=new O;function Lo({x:e,z:t}){return e>12.1&&t>-67.45||e>7.72&&t>-57.45}function On(e,t=e.position,n=Xr){const{x:s,z:o}=t;n.setFromProjectionMatrix(To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));const r=v=>n.intersectsBox(v),a=Lo(t),l=!a||o<-66.5||r(ze.elbow)&&(o<-60.04||s>=18.26+.54*(o+60.04))&&(o<-57.22||s<=22.56+1.03*(o+57.22)),c=s<6.2&&o>-58.61,i=l&&o<-56.62&&(s>11.32||r(ze.play)),d=(!a||l)&&(o<-57.04||r(ze.pool))&&(s<12.62||r(ze.play)),f=a||i&&(o>-67.7||r(ze.elbow)),p=a&&(o>-57.78||r(ze.court))||s>12.1&&o>-69.2&&r(ze.court),u=c||d&&r(ze.pool);return{passage:u&&(o>-42.85||o>-60&&r(ze.ramp)),showers:u,changing:u,hall:d,gallery:d&&o<-54,floats:d,gardens:(d||c||i)&&(o<-41.26||r(ze.ramp)),play:i,east:i||d,littleToys:i,link:f,court:p,lantern:p,basin:p,sculpture:p}}const Kr=new Xe(new L(-3.73,-.125,-31.85),new L(-2.01,2.52,-31.39)),Hn=new Ye;function qo(e){const t=e.position.z;if(t>-17.42)return 1;if(t<-59.3||e.position.x>6.1)return 2;if(t<-42.01){const n=(t+42)/(t+31.7);if(Math.abs((e.position.x+2.885)*(1-n))>1.17+.84*n)return 2}return t<=-31.28&&t>=-32||(Hn.setFromProjectionMatrix(To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Hn.intersectsBox(Kr))?3:t>-31.28?1:2}const $r=`precision highp float;
in vec2 tex;
in vec3 tint;
uniform sampler2D surface;
uniform float alphaCut, diffuse;
uniform bool mapped;
out vec4 flux;
void main(){
  vec4 pixel=mapped?texture(surface,tex):vec4(1.);
  if(pixel.a<alphaCut)discard;
  // 1 / fragment reciprocal W is axial distance for this perspective lens.
  // Albedo is linear. Gloss and metal do not return their full colour as
  // diffuse energy, so apply a material-dependent scattering coefficient.
  flux=vec4(clamp(pixel.rgb*tint*diffuse,0.,.86),1./gl_FragCoord.w);
}
`,Zr=`precision highp float;
precision highp int;
uniform sampler2D flux, opticsTable;
uniform mat4 torchWorld;
uniform float cone, power;
out vec4 data;

vec3 unproject(ivec2 cell) {
  vec2 p=(vec2(cell)+.5)/vec2(textureSize(flux,0))*2.-1.;
  float z=texelFetch(flux,cell,0).w;
  return vec3(p*cone,-1.)*z;
}
vec3 derivative(ivec2 pixel,vec3 p,ivec2 d) {
  vec3 left=p-unproject(pixel-d),right=unproject(pixel+d)-p;
  return (dot(left,left)<dot(right,right))?left:right;
}
void main() {
  // 32 equal-area surface samples, stratified across the reflector. A
  // surface-sample's projected area absorbs the first cosine and 1/r²
  // in the light transport equation. Only its solid angle remains.
  float i=floor(gl_FragCoord.x), count=32.;
  float a=2.39996323*i+.34;
  float r=sqrt((i+.5)/count);
  vec2 uv=vec2(cos(a),sin(a))*(.5*r)+.5;
  ivec2 pixel=ivec2(uv*vec2(textureSize(flux,0)));
  vec4 hit=texelFetch(flux,pixel,0);
  if(hit.w<.04||hit.w>19.){data=vec4(0.);return;}
  vec3 pos=unproject(pixel);
  vec3 dx=derivative(pixel,pos,ivec2(1,0)), dy=derivative(pixel,pos,ivec2(0,1));
  vec3 normal=normalize(cross(dx,dy)+vec3(0.,0.,1e-10));
  float cosTheta=inversesqrt(1.+r*r*cone*cone);
  float area=cone*cone/count*cosTheta*cosTheta*cosTheta;
  vec3 light=textureLod(opticsTable,(.5+uv*383.)/vec2(512.,384.),0.).rgb*hit.rgb*power*area;
  if(gl_FragCoord.y<1.)data=torchWorld*vec4(pos+.056*normal,1.);
  else if(gl_FragCoord.y<2.)data=torchWorld*vec4(normal,0.);
  else data=vec4(light,1.);
}
`,Jr=`precision highp float;
precision highp int;
uniform sampler2D irradiance,moment,history;
uniform ivec3 cellShift;
uniform float retention;
out vec4 light;
void main(){
  ivec2 pixel=ivec2(gl_FragCoord.xy),p=ivec2(pixel.x,pixel.y%32);
  // Keep the moment next to the flux to use just one scene sampler. Both
  // are linear quantities, blended before any directional normalization.
  light=pixel.y<32?texelFetch(irradiance,p,0):texelFetch(moment,p,0);
  if(retention>0.){
    ivec3 old=ivec3(p.x%32,p.y,p.x/32)+cellShift;
    if(all(greaterThanEqual(old,ivec3(0)))&&all(lessThan(old,ivec3(32)))){
      ivec2 src=ivec2(old.x+32*old.z,old.y+(pixel.y/32)*32);
      light=mix(light,texelFetch(history,src,0),retention);
    }
  }
}
`,Qr=`precision highp float;
precision highp int;
precision highp sampler3D;
uniform sampler2D points;
uniform sampler3D solids, northSolids;
uniform vec3 gridMin, gridExtent, northMin, northExtent;
uniform float cellSize, northSize;
uniform vec3 bounceOrigin;
uniform float bounceStep;
layout(location=0) out vec4 light;
layout(location=1) out vec4 moment;
float visibility(vec3 p,vec3 wi,float d) {
  // Reject secondary paths through closed partitions. Stop just short of
  // the source and receiver to avoid hitting their own occupied cells.
  float t=.202;
  for(int j=0;j<14;j++){
    if(t>=d-.198)return 1.;
    vec3 at=p+t*wi;
    bool north=at.z< -31.76;
    float dist=255.*(north?textureLod(northSolids,(at-northMin)/northExtent,0.).r:
                              textureLod(solids,(at-gridMin)/gridExtent,0.).r);
    if(dist<.5)return 0.;
    t+=max(1.,(dist-1.)*.57735)*(north?northSize:cellSize);
  }
  // Don't light through a wall just because the march ran out of steps.
  return smoothstep(d-.41,d-.198,t);
}
void main(){
  ivec2 cell=ivec2(gl_FragCoord.xy);
  vec3 p=bounceOrigin+bounceStep*vec3(cell.x%32,cell.y%32,cell.x/32);
  vec3 total=vec3(0.),axis=vec3(0.);
  for(int i=0;i<32;i++){
    vec4 hit=texelFetch(points,ivec2(i,0),0);
    if(hit.w==0.)continue;
    vec3 dp=hit.xyz-p;
    float sq=dot(dp,dp)+.0001;
    if(sq>64.)continue;
    vec3 n=texelFetch(points,ivec2(i,1),0).xyz;
    vec3 wi=dp*inversesqrt(sq);
    float weight=max(0.,dot(n,-wi));
    if(weight<.002)continue;
    float d=sqrt(sq);
    vec3 flux=texelFetch(points,ivec2(i,2),0).xyz;
    float k=weight*(1.-smoothstep(20.,64.,sq))/(sq+.196);
    if(k*max(max(flux.r,flux.g),flux.b)<.000032)continue;
    vec3 v=k*flux*visibility(p,wi,d);
    total+=v;
    axis+=wi*dot(v,vec3(.2126,.7152,.0722));
  }
  // Both outputs share all 32 visibility tests.
  light=vec4(total,1.);
  moment=vec4(axis,0.);
}
`,ei=`
precision highp float;
in vec3 position;
in vec3 color;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix;
out vec2 tex;
out vec3 tint;
void main() {
  tex=uv;
  tint=color;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`;function ti(e,t,n,s,o,r=!1){const a=r?768:1536,l=Math.tan(33.5*Math.PI/180),c=So(e),i=new Nt(67,1,.018,34),d=ie(a,a,!0);d.depthTexture.compareFunction=Pn,d.depthTexture.magFilter=d.depthTexture.minFilter=ge;const f=new fe,p=n.optics,u=ie(32,3),v=ie(1024,32,!1,2),m=[ie(1024,64),ie(1024,64)];let g=0;const x=me(Jr,{irradiance:h(v.textures[0]),moment:h(v.textures[1]),history:h(m[1].texture),cellShift:h(new Int32Array(3)),retention:h(0)}),y=new L;u.texture.minFilter=u.texture.magFilter=kt;const b={torchPower:h(0),torchPosition:h(i.position),torchVP:h(new O),opticsTable:h(p),torchDepth:h(s),bounceOrigin:h(new L),bounceStep:h(.46),torchBounce:h(m[0].texture)},P=me(Zr,{flux:h(d.texture),torchWorld:h(i.matrixWorld),cone:h(l),power:b.torchPower,opticsTable:b.opticsTable});let z=null;function k(){const R=new Map;for(const V of t.batches){if(!V.shadow||V.material.name==="linkEnvelope")continue;const W=V.material,J=W.userData,ce=n.textures.get(J.map),xe=[J.map||"",W.alphaTest,W.metalness,W.name==="lagoon"].join("/");R.has(xe)||R.set(xe,Q(ei,$r,{mapped:h(!!ce),surface:h(ce??null),alphaCut:h(W.alphaTest),diffuse:h((1-.83*W.metalness)*(W.name==="lagoon"?.66:.83))},{side:Re}));const ye=new te(V.geometry,R.get(xe));c.add(ye,V),f.add(ye)}o.attachLamp(f);const j=t.atlas.charts.concat(t.second?.lighting.charts??[]),w=V=>new L(...V.dims).multiplyScalar(V.pitch),F=Gn(j),B=t.second?Hr:Oe;z=me(Qr,{points:h(u.texture),solids:h(F),northSolids:h(t.second?Gn(j,B):F),gridMin:h(new L(...Oe.origin)),gridExtent:h(w(Oe)),cellSize:h(Oe.pitch),northMin:h(new L(...B.origin)),northExtent:h(w(B)),northSize:h(B.pitch),bounceOrigin:b.bounceOrigin,bounceStep:b.bounceStep})}const T=new L,M=new L,S=new L,A=new L,N=new L;let q=-20,E=!1;const U=new O().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function I(R,j,w,F,B){if(!j.torch){b.torchPower.value=0;return}z||k();const V=!b.torchPower.value;V&&(q=w);const W=j.motion,J=j.still?1:Math.max(0,w-q);if(b.torchPower.value=12.65*(1+.11*Math.exp(-J*19)),i.position.set(.139+Math.sin(w*1.77)*.011*W,-.168+.013*Math.sin(w*2.35)*W,-.096).applyQuaternion(R.quaternion).clampLength(0,.222).add(R.position),M.set(.008+.013*Math.cos(w*2.1)*W,-.027+.009*Math.sin(w*2.93)*W,-1).applyQuaternion(R.quaternion).normalize(),V||B||!W)T.copy(M);else{T.lerp(M,1-Math.exp(-F*14)).normalize();const ne=T.angleTo(M);ne>.167&&T.lerp(M,1-(.167+.092*Math.tanh((ne-.167)/.092))/ne).normalize()}if(R.position.z>-27&&!V&&!B&&E===j.gi&&J>.46&&i.position.distanceToSquared(N)<1e-7&&T.distanceToSquared(A)<2e-8)return;const ce=V||B||!E?0:Math.min(.8,Math.exp(-F*18-7*T.distanceTo(A)-2*i.position.distanceTo(N)));A.copy(T),N.copy(i.position),E=j.gi,S.copy(R.position).addScaledVector(T,4.85),i.lookAt(S),i.updateMatrixWorld(),b.torchVP.value.copy(U).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);const xe=e.getClearColor(new at),ye=e.getClearAlpha();e.setClearColor(0,0),e.setRenderTarget(d);const Pe=t.second?.lamp?qo(i):1;if(Pe&1?(c.update(i,!1,j.uncull),o.updateLamp(i,c,a),e.render(f,i)):e.clear(),Pe&2){const ne=e.autoClear;e.autoClear=!1,t.second.lamp.userData.prepare(i),e.render(t.second.lamp,i),e.autoClear=ne}if(b.torchDepth.value=d.depthTexture,e.setClearColor(xe,ye),j.gi){const ne=b.bounceStep.value;y.copy(b.bounceOrigin.value),b.bounceOrigin.value.copy(R.position).addScaledVector(T,4.03).divideScalar(ne).round().addScalar(-16).multiplyScalar(ne),y.subVectors(b.bounceOrigin.value,y).divideScalar(ne).round(),y.toArray(x.uniforms.cellShift.value),x.uniforms.retention.value=ce,x.uniforms.history.value=m[g].texture,g=1-g,P.render(e,u),z.render(e,v),x.render(e,m[g]),b.torchBounce.value=m[g].texture}}return{draw:I,uniforms:b,readBounce(){if(!z||!E||!b.torchPower.value)return null;const R=new Uint16Array(1024*32*4);e.readRenderTargetPixels(m[g],0,0,1024,32,R);let j=0,w=0,F=0;for(let B=0;B<R.length;B+=4){const V=Math.max(R[B],R[B+1],R[B+2]);if(V>=31744){F++;continue}V>1024&&j++,w=Math.max(w,V)}return{lit:j,peak:lo.fromHalfFloat(w),nonfinite:F}}}}const ni=`precision highp float;
precision highp int;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec3 cameraPosition;
uniform float limitPerMetre;
in float position;
in vec4 fragmentData;
out vec3 vWorld;
out vec3 vNormal;
out vec3 vColor;
out vec2 vUV;
out vec3 vLight;

// Fracture the same small index template in a different way per instance.
// Cap and side vertices share an outline to avoid cracks. The base sinks
// into the true support plane, including the continuous 1:7.5 fall.
uint noise(uint a) {
  a^=a>>16u; a*=0x7feb352du; a^=a>>15u;
  a*=0x846ca68bu; a^=a>>16u;
  return a;
}
vec4 unpackRand(uint v){
  return vec4(uvec4(v,v>>8u,v>>16u,v>>24u)&255u)/255.;
}
#include <profile>
const float rough[8]=float[](.86,.78,.85,.25,.19,.82,.67,.91);
void main(){
  int data=int(fragmentData.z),family=(data>>11)&7;
  int level=data>>14;
  vec2 xz=fragmentData.xy*.001-vec2(38.,36.);
  float y=level==1?clamp(-2.72+(xz.y+6.5)/7.5,-2.72,-1.12):level==2?4.62:level==3?-1.5:0.;
  float slope=float(level==1&&xz.y> -6.5&&xz.y<5.5)/7.5;
  float diameter=float(data&2047)*.0001;
  vec3 center=vec3(xz.x,y,xz.y);
  #if !CAST
  // Fade projected area continuously. The CPU culls only pieces that have
  // already shrunk to zero, irrespective of how a cell crosses a room.
  float cutoff=limitPerMetre*distance(center,cameraPosition);
  diameter*=smoothstep(cutoff,cutoff*2.15+.00001,diameter);
  #endif
  uint seed=uint(fragmentData.w);
  vec4 a=unpackRand(noise(seed+41u));
  vec4 b=unpackRand(noise(seed+497u));
  float turn=fragmentData.w*.0000958738;
  float c=cos(turn),s=sin(turn);
  int id=int(position);
  float height=gauge[family]*(.54+.71*b.x);
  float span=(family==5?.13:.34)+.59*a.x;
  vec2 point;
  float H,occlusion;
  #if FINE
    // Tiny shards have three low edges and an off-centre ridge.
    point=id==0?vec2(1.,-.24):id==1?vec2(-.61,-.94):
      id==2?vec2(-.83,.91):vec2(.73*a.z-.48,.45*b.z-.22);
    H=id==3?height+.11:.023;
    occlusion=id==3?.94:.43;
  #else
    int j=id%5;
    bool top=id<5;
    vec2 p=corners[j];
    p*=.63+.55*fract(float(j+3)*b.y+3.16*a.z);
    p.x+=.16*(p.y*b.w-.4);
    point=p*(top?.63+.34*a.y:1.);
    H=top?height*(.98+.77*p.x*(a.w-.5)+.74*p.y*(b.z-.5)):-.024;
    occlusion=top?.91+.08*p.x:.17;
  #endif
  vec2 offset=mat2(c,s,-s,c)*(point*vec2(.5,.5*span)*diameter);
  vWorld=center+vec3(offset.x,H*diameter+offset.y*slope,offset.y);
  #if !CAST
  vec3 color=swatch[family]*(.46+.76*a.y);
  if(family==3&&a.z>.57)color*=vec3(.14,.46,.51);
  if(family==1&&b.z>.45)color*=vec3(1.47,1.22,1.02);
  color*=mix(.67,1.,smoothstep(.004,.027,diameter));
  vColor=color*occlusion*(level==1&&y< -2.35?.64:1.);
  vNormal=vec3(0.,1.,0.);
  vUV=vWorld.xz*1.83+a.xy;
  vLight=vec3(-1.,diameter,rough[family]);
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,Xt=ni.replace("#include <profile>",ca),oi=[0,1,3,1,2,3,2,0,3],ai=`
precision highp float;
out vec4 color;
void main(){
  vec2 d=fract(gl_FragCoord.z*vec2(1.,255.));
  color=vec4(d.x-d.y/255.,d.y,1.,1.);
}`;function Yn(e,t){let n=0,s=e.length>>2;for(;n<s;){const o=n+s>>1;(e[4*o+2]&2047)>=t?n=o+1:s=o}return n}function ri(e,t,n){const s=new kn;s.setAttribute("position",new Ra(t?[0,1,2,3]:[0,1,2,3,4,5,6,7,8,9],1)),s.setIndex(t?oi:la),s.setAttribute("fragmentData",new Tt(e,4)),s.instanceCount=e.length/4;let o=65535,r=65535,a=0,l=0;for(let d=0;d<e.length;d+=4)o=Math.min(e[d],o),a=Math.max(e[d],a),r=Math.min(e[d+1],r),l=Math.max(e[d+1],l);const c=d=>n===1?Math.max(-2.72,Math.min(-1.12,-2.72+(d+6.5)/7.5)):n===2?4.62:n===3?-1.5:0,i=t?.019:.129;return s.boundingBox=new Xe(new L(o*.001-38,c(r*.001-36),r*.001-36),new L(a*.001-38,c(l*.001-36),l*.001-36)).expandByScalar(i),s.boundingSphere=s.boundingBox.getBoundingSphere(new Fa),s}function ii({cells:e,data:t,count:n,totals:s}){const o=[];for(const{sector:c,support:i,start:d,partition:f,end:p}of e)for(const u of[!1,!0]){const v=t.subarray((u?f:d)*4,(u?p:f)*4);if(!v.length)continue;const m=ri(v,u,i),g=m.boundingBox,x=ko(c,g);o.push({fine:u,values:v,geometry:m,bounds:g,mask:x,outside:c==="yard"})}const r=h(1),a=h(1);let l=0;return{count:n,totals:s,get submitted(){return l},cast(c){const i=Q(Xt,ai,{},{defines:{FINE:0,CAST:1},side:Re});for(const d of o)d.fine||c.add(new te(d.geometry,i));return i},attachLamp(c){const i=Q(Xt,`
        precision highp float;
        in vec3 vColor;
        out vec4 flux;
        void main(){flux=vec4(.81*vColor,1./gl_FragCoord.w);}
      `,{limitPerMetre:r},{defines:{FINE:0,CAST:0},side:Re});for(const d of o){if(d.fine||d.outside)continue;const f=new te(d.geometry,i);f.frustumCulled=f.matrixAutoUpdate=!1,d.lamp=f,c.add(f)}},updateLamp(c,i,d){const f=2.8/d;r.value=f;for(const p of o){if(!p.lamp||(p.lamp.visible=!1,!i.includes(p.mask,p.bounds)))continue;const u=p.bounds.distanceToPoint(c.position);if(u>14)continue;const v=Yn(p.values,1e4*f*u);p.geometry.instanceCount=v,p.lamp.visible=v>0}},add(c,i,d,f){const p=new Map;for(const u of o){const v=Number(u.fine)+Number(u.outside)*2;if(!p.has(v)){const g=Q(Xt,i,{...d,...u.outside?f:{},limitPerMetre:a,exterior:h(u.outside),mirrorMap:h(null),albedoMap:h(null),normalMap:h(null),hasMap:h(!1),hasNormal:h(!1),metalness:h(0),opacity:h(1),gain:h(1)},{defines:{SURFACE:13,EDGE_FINISH:0,CAST:0,FINE:Number(u.fine),HAS_FINISH:0,LOOSE_GLAZE:0,CUTOUT:0}});g.name="Scree / "+v,p.set(v,g)}const m=new te(u.geometry,p.get(v));m.matrixAutoUpdate=!1,m.frustumCulled=!1,m.renderOrder=u.outside?6:1,c.add(m),u.mesh=m}},update(c,i,d,f,p){const u=.5*d.height/Math.tan(c.fov*Math.PI/360),v=(f?2.45:p.quality==="low"?1.65:p.quality==="ultra"?.77:1.04)/Math.max(330,u);a.value=v,l=0;for(const{mesh:m,geometry:g,values:x,bounds:y,mask:b}of o){if(m.visible=!1,p.scree===!1||!i.includes(b,y))continue;const P=1e4*v*y.distanceToPoint(c.position);if((x[2]&2047)<P)continue;const z=Yn(x,P);m.visible=z>0,g.instanceCount=z,l+=z}}}}const si=e=>e.w+e.x,ci=e=>e.w-e.x,li=e=>e.w+e.y,di=e=>e.w-e.y,fi=e=>e.w+e.z,ui=e=>e.w-e.z,pi=[fi,ui,si,ci,li,di];function Tn(e,t,n,s){const[o,r,a,l]=e;let c=[[o,r],[a,r],[a,l],[o,l]].map(([i,d])=>new ue(i,t,d,1).applyMatrix4(n));for(const i of pi){if(!c.length)return;let d=c.at(-1),f=i(d);const p=[];for(const u of c){const v=i(u);f<0!=v<0&&p.push(d.clone().lerp(u,f/(f-v))),v>=0&&p.push(u),d=u,f=v}c=p}for(const i of c){const d=i.x/i.w*.5+.5,f=i.y/i.w*.5+.5;s.min.x=Math.min(s.min.x,d),s.min.y=Math.min(s.min.y,f),s.max.x=Math.max(s.max.x,d),s.max.y=Math.max(s.max.y,f)}}function Ln(e,t,n,s){const{width:o,height:r}=t,a=Math.max(0,Math.floor(o*(n.min.x-s))),l=Math.max(0,Math.floor(r*(n.min.y-s))),c=Math.min(o,Math.ceil(o*(n.max.x+s)))-a,i=Math.min(r,Math.ceil(r*(n.max.y+s)))-l;t.viewport.set(a,l,c,i),t.scissor.copy(t.viewport),t.scissorTest=!0;const d=new O().set(o/c,0,0,(o-2*a-c)/c,0,r/i,0,(r-2*l-i)/i,0,0,1,0,0,0,0,1);e.projectionMatrix.premultiply(d),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function hi(e,t){const n=new Ca(new L(0,1,0),-t-.001);n.applyMatrix4(e.matrixWorldInverse);const s=new ue(...n.normal,n.constant),r=new ue(Math.sign(s.x)||1,Math.sign(s.y)||1,1,1).applyMatrix4(e.projectionMatrixInverse).dot(s);if(r<=1e-6)return!1;s.multiplyScalar(2/r);const a=e.projectionMatrix.elements;return a[2]=s.x-a[3],a[6]=s.y-a[7],a[10]=s.z-a[11],a[14]=s.w-a[15],!0}function Kt(e,t,n){return{y:e,patches:t,margin:n,map:h(null),vp:h(new O),valid:!1,cached:new O,bounds:new po,region:h(new ue)}}function mi(){const e=[Kt(0,[[-14.5,-17.5,-11.82,17.5],[-1.18,-17.5,5.5,17.5],[-11.82,-17.5,-1.18,-12.82],[-11.82,12.82,-1.18,17.5],[5.8,-10.5,10.3,10.5,Ke],[-14.5,-31.5,5.5,-17.9,Sn]],.115),Kt(-1.12,[[-11.5,5.5,-1.5,12.5]],.109),Kt(an,[[-11.5,-12.5,-1.5,-5.93]],.069)],t=new Nt,n=new O;function s(o,r,a,l,c,i=ot){for(const d of e)d.map.value=null;if(a.reflections){t.copy(o,!1),t.quaternion.x*=-1,t.quaternion.z*=-1;for(const[d,f]of e.entries()){const p=r[d];if(f.visible=!1,o.position.y<=f.y+.001)continue;if(t.position.y=2*f.y-o.position.y,t.updateMatrixWorld(),t.updateProjectionMatrix(),n.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),!c&&!a.torch&&!f.torch&&f.valid&&f.cached.equals(n)){f.visible=!0;continue}f.valid=!1,f.region.value.set(0,0,0,0),f.bounds.makeEmpty();for(const x of f.patches)i&(x[4]??Fe)&&Tn(x,f.y,n,f.bounds);if(f.bounds.isEmpty()||(f.vp.value.copy(n),Ln(t,p,f.bounds,f.margin),!hi(t,f.y)))continue;l(t,p,f.y);const{x:u,y:v,z:m,w:g}=p.viewport;f.region.value.set(u/p.width,v/p.height,(u+m)/p.width,(v+g)/p.height),f.visible=f.valid=!0,f.torch=a.torch,f.cached.copy(n)}for(const[d,f]of e.entries())f.visible&&(f.map.value=r[d].texture)}}return{mirrors:e,render:s}}const Xn=Fr.replace("#include <props>",Cr).replace("#include <finish>",Ar).replace("#include <handlight>",zo).replace("#include <specular>",Nr),vi=`
precision highp float;
in vec3 position;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix;
out vec2 tex;
void main(){tex=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
`,gi=`
precision highp float;
in vec2 tex;
uniform sampler2D map;
uniform float cutoff;
uniform int pane;
out vec4 color;
void main(){
  float z=gl_FragCoord.z;
  if(pane>0){
    float dust=sqrt(texture(map,tex).r);
    if(pane==2&&dust<.079)discard;
    float transmit=pane==2?clamp(.65-.8*dust,.12,.79):clamp(.84-1.11*dust,.16,.89);
    color=vec4(1.,1.,transmit,1.);
    return;
  }
  if(cutoff>0. && texture(map,tex).a<cutoff)discard;
  // Retain a linearly filterable blocker depth in RG. Blue is the
  // separately accumulated transmission through overlapping glass.
  vec2 d=fract(z*vec2(1.,255.));
  color=vec4(d.x-d.y/255.,d.y,1.,1.);
}
`;function xi(e,t,n,s,o){const r=new fe,a=new Map;for(const x of t){const{userData:y,alphaTest:b,name:P}=x.material,z=P==="paneBroken"?2:P.startsWith("pane")?1:0;if(!x.shadow&&!z)continue;const k=z||b?P:"solid";a.has(k)||a.set(k,Q(vi,gi,{map:h(n.textures.get(y.map)??null),cutoff:h(b),pane:h(z)},{side:Re,forceSinglePass:!0,...z?{depthWrite:!1,transparent:!0,blending:bn,blendSrc:rn,blendDst:Na}:{}})),r.add(new te(x.geometry,a.get(k)))}const l=o.cast(r),c=new ho(-28.125,28.125,15,-15,1,101),i=new L(-3.32,3.34,-7.12);c.position.copy(i).addScaledVector(vo,53),c.lookAt(i),c.updateMatrixWorld();const d=new O().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);d.multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);const f=Math.round(s*8/15),p=new xn(s,f,yn);p.compareFunction=Pn,p.minFilter=p.magFilter=ge;const u=new it(s,f,{depthTexture:p}),v=e.getClearColor(new at),m=e.getClearAlpha();e.setClearColor(16777215,1),e.setRenderTarget(u),e.render(r,c),e.setRenderTarget(null),Vr(e,u),e.setClearColor(v,m);for(const x of a.values())x.dispose();l.dispose();const g=56.25/s;return{rt:u,matrix:d,step:new st(1/s,1/f),texel:g,right:new L().setFromMatrixColumn(c.matrixWorld,0),up:new L().setFromMatrixColumn(c.matrixWorld,1)}}const Do=pe+`
in vec2 uv;
uniform mat4 skyMatrix;
uniform vec3 cameraPosition;
out vec4 fragColor;
void main(){
  vec4 w=skyMatrix*vec4(uv*2.-1.,1.,1.);
  vec3 ray=normalize(w.xyz/w.w-cameraPosition);
  float toward=max(dot(sun,ray),0.);
  float horizon=1.-smoothstep(-.05,.72,ray.y);
  vec2 dome=ray.xz/max(ray.y+.25,.01)*.24;
  vec4 haze=texture(noiseMap,dome);
  float clouds=smoothstep(.35,.76,haze.x*.56+haze.y*.44);
  vec3 color=mix(vec3(.48,.97,2.25),vec3(2.12,2.43,2.87),horizon);
  color=mix(color,vec3(3.21,3.54,3.94),clouds*.33);
  color+=vec3(3.79,2.17,1.05)*pow(toward,7.);
  color+=vec3(17.,8.35,3.76)*pow(toward,195.);
  color+=vec3(135.,79.,27.)*smoothstep(.999926,.999966,toward);
  fragColor=vec4(color,1.);
}`;function yi(e){const n=Ft(1826),s=new Se,o=new Float32Array(52800*3);for(let i=0;i<52800;i++){const d=i>=25900&&i<31700,f=i<25900;if(o[3*i]=f||d?-14.45+n()*19.94:5.86+n()*4.25,o[3*i+1]=f?-2.45+n()*11.57:.18+n()*(d?3.81:3),o[3*i+2]=f?-17.45+n()*34.9:d?-31.43+n()*13.48:-10.3+n()*20.6,i>=34600)for(let p=0;p<3;p++)o[3*i+p]=n()*12}s.setAttribute("position",new ve(o,3));const r=pe+`
  in vec3 position;
  uniform mat4 projectionMatrix,viewMatrix;
  uniform float pxScale;
  uniform vec3 cameraPosition;
  out float alpha;
  out float cold;
  out float scratch;
  void main(){
    float phase=position.x*113.42+position.z*5.7;
    vec3 p=position+vec3(.103*cos(.28*time+phase),.148*sin(.472*time+phase),.12*sin(.22*time+phase));
    bool local=gl_VertexID>=34600;
    if(local) {
      if(torchPower<=0.){gl_Position=vec4(-2.,-2.,-2.,1.);gl_PointSize=1.;return;}
      p=mod(p-cameraPosition+6.,12.)-6.+cameraPosition;
      if(p.z< -31.81){gl_Position=vec4(-2.,-2.,-2.,1.);gl_PointSize=1.;return;}
    }
    vec4 v=viewMatrix*vec4(p,1.);
    float d=length(v.xyz);
    float sz=.41+.59*fract(phase*12.69);
    float focus=1.-smoothstep(.29,1.74,d);
    gl_PointSize=clamp(pxScale*sz*(.0058+focus*.004)/d,.76,9.+focus*13.);
    scratch=step(.93,fract(phase*.42));
    gl_Position=projectionMatrix*v;
    float sunlit=visibility((sunMatrix*vec4(p,1.)).xyz);
    float drift=smoothstep(.19,.62,d)*(1.-smoothstep(local?4.1:5.,local?5.9:14.,d));
    float glint=.33+.52*pow(abs(sin(time+phase)),8.);
    float flash=torchPower>0.?luminance(beam(torchVP*vec4(p,1.))):0.;
    float glow=flash/(1.+flash*.35);
    alpha=((local?0.:sunlit*.89)+glow)*sz*drift*glint*(1.-.7*focus);
    cold=smoothstep(.0,.24,glow);
  }`,l=Q(r,`
  precision highp float;
  in float alpha;
  in float cold;
  in float scratch;
  out vec4 color;
  void main(){
    vec2 d=gl_PointCoord*2.-1.;
    vec2 wick=vec2((d.x+d.y*.28)*2.65,d.y);
    d=mix(d,wick,scratch);
    float r=dot(d,d);
    float shape=1.-smoothstep(.07,1.,r);
    color=vec4(mix(vec3(.86,.61,.32),vec3(.71,.91,1.1),cold),min(1.,alpha*shape));
  }`,e,{blending:zn,transparent:!0,depthWrite:!1}),c=new Mn(s,l);return c.renderOrder=10,c}function wi(e){const t=e.material.name;return e.wet===3?9:e.wet?1:t==="yardShade"||t==="courtyardContact"?11:t==="yardPaving"?12:t==="glass"?2:t.startsWith("yardLeaf")?3:t.startsWith("graf")?4:t==="paneBroken"?8:t.startsWith("pane")?5:t==="glint"?6:t==="ceiling"?10:t==="plaster"||t==="paint"||t==="damaged"?7:0}function bi(e,t,n,s){const o=new fe,r=ii(t.scree),a=xi(e,t.batches,n,s,r),l=mi(),c=ti(e,t,n,a.rt.depthTexture,r,s<4096),i=on.map((M,S)=>{const A=t.atlas.charts.find(j=>j.court===S);if(!A||A.missing)throw Error("Missing courtyard lighting");const{x:N,y:q,w:E,h:U}=A,{width:I,height:R}=t.atlas;return new ue(N/I,q/R,E/I,U/R)}),d={volume:h(n.garden),gridSize:h(new L(...xt.size)),gridOrigin:h(new L(...xt.corner)),gridStep:h(xt.spacing),courtCharts:h(i),courtBounds:h(on.map(M=>new ue(M.x,M.z,M.width,M.length)))},f={...c.uniforms,earlyShadow:h(!0),sun:h(vo),time:h(0),shadowPhase:h(0),shadowMap:h(a.rt.depthTexture),sunMatrix:h(a.matrix),shadowStep:h(a.step),shadowData:h(a.rt.texture),shadowTexel:h(a.texel),sunRight:h(a.right),sunUp:h(a.up),sunPower:h(new L(...fa)),gridSize:h(new L(...yt.size)),gridOrigin:h(new L(...yt.corner)),gridStep:h(yt.spacing),weather:h(n.textures.get("/surface/weather.webp")),weatherN:h(n.textures.get("/surface/weather-n.webp")),traces:h(n.textures.get("/surface/traces.webp")),drip:h(Array.from({length:3},()=>new ue(0,0,0,-12))),stepWave:h(Array.from({length:6},()=>new ue(0,0,-12,0))),hasReflection:h(!1),specularMap:h(n.textures.get("/light/specular.webp")),centers:h(da.map(M=>new L(...M))),environmentGain:h(1),reflectionPass:h(0),indirect:h(1),pxScale:h(1),atlas:h(n.atlas),volume:h(n.volume),noiseMap:h(n.noise),microMap:h(n.textures.get("/surface/paint-n.webp")),bleedMap:h(n.textures.get("/surface/plaster.webp"))},{mirrors:p}=l,u=So(e);let v=!1,m=0;for(const M of t.batches){const S=M.material,A=S.userData;if(S.name==="linkEnvelope")continue;const N=wi(M),{family:q,path:E}=wo(S.name),U={...f,propFamily:h(q),microMap:E?h(n.textures.get(E)):f.microMap,...M.outside?d:{},mirrorMap:M.wet?p[M.wet-1].map:h(null),mirrorRegion:p[Math.max(0,M.wet-1)].region,mirrorVP:p[Math.max(0,M.wet-1)].vp,exterior:h(M.outside),albedoMap:h(n.textures.get(A.map)??null),hasMap:h(!!A.map),normalMap:h(n.textures.get(A.normalMap)??null),hasNormal:h(!!A.normalMap),normalGain:h(A.bump),gain:h(1),roughness:h(S.roughness),metalness:h(S.metalness),opacity:h(S.opacity),alphaTest:h(S.alphaTest)},I=Q(Rr,pe+Xn,U,{defines:{SURFACE:N,EDGE_FINISH:+(N===0&&!!M.geometry.attributes.margins),LOOSE_GLAZE:Number(!M.finished&&["ivory","lagoon","tile","gallery-faience"].includes(S.name)),HAS_FINISH:Number(M.finished||N===10),CUTOUT:+(S.alphaTest>0)},side:S.side,transparent:S.transparent,depthWrite:S.depthWrite,forceSinglePass:!0});I.name=S.name;const R=new te(M.geometry,I);R.renderOrder=S.transparent?M.order:M.outside?5:0,u.add(R,M),o.add(R)}r.add(o,pe+Xn,f,d);const g=h(new O),x=Q(Bt,Do,{...f,skyMatrix:g},{depthWrite:!1,depthTest:!0,depthFunc:Aa}),y=new Se;y.setAttribute("position",new rt([-1,-1,0,3,-1,0,-1,3,0],3));const b=new te(y,x);b.frustumCulled=!1,b.renderOrder=8,o.add(b);const P=yi(f),z=Ir(f);o.add(P,z);let k;function T(M,S){const A=f.reflectionPass.value===1;u.update(M,A,v),r.update(M,u,S,A,k),g.value.multiplyMatrices(M.matrixWorld,M.projectionMatrixInverse),e.setRenderTarget(S),e.render(o,M)}return{scene:o,shared:f,stones:r,prepareTorch:c.draw,readBounce:c.readBounce,invalidateMirrors(){for(const M of p)M.valid=!1},drop(M,S,A,N){const q=S<0?0:M<0?1:2;f.drip.value[q].set(M,S<0?an+.002:.005,A,N)},step(M,S,A,N,q){S>an+.02||(f.stepWave.value[m].set(M,A,N,Math.min(1.25,q*.49)),m=(m+1)%f.stepWave.value.length)},draw(M,S,A,N,q,E){k=N,v=!!N.uncull,c.draw(M,N,f.time.value,q,E),f.earlyShadow.value=N.earlyShadow!==!1,f.indirect.value=N.gi,f.environmentGain.value=N.environment,f.pxScale.value=S.height,f.reflectionPass.value=1,P.visible=z.visible=!1,l.render(M,A,N,T,E,u.mask(M)),f.reflectionPass.value=0,f.hasReflection.value=!!N.reflections,P.visible=N.dust,z.visible=f.drip.value.some(U=>f.time.value-U.w<.31),T(M,S)}}}const Kn={matte:[.76,0,0],paper:[.68,0,0],plastic:[.27,0,1],vinyl:[.21,0,2],ceramic:[.225,0,3],porcelain:[.34,0,3],poolTile:[.192,0,3,.15],mosaic:[.237,0,3,.025],wallTile:[.205,0,3,.2],deckTile:[.395,0,4,.2],rubber:[.61,0,5],foam:[.72,0,5],metal:[.296,.86,6],chrome:[.112,.96,6],brass:[.24,.91,6],steel:[.245,.84,6],glass:[.061,0,7],iceglass:[.245,0,8],paint:[.38,.025,9],fabric:[.82,0,10],towel:[.91,0,11],wood:[.465,0,12],plaster:[.785,0,13],concrete:[.77,0,14],pipe:[.35,.17,9],iron:[.63,.43,15],rust:[.83,.24,16],leaf:[.56,0,17],light:[.34,0,18],spray:[.08,0,19],viewGlass:[.09,0,20],grille:[.58,.32,21],frost:[.3,0,22],bead:[.05,0,23],marble:[.216,0,24],serpentine:[.185,0,25],alabaster:[.304,0,26],statuary:[.395,0,27],travertine:[.472,0,28],gold:[.225,.94,29],bronze:[.328,.88,30],vitrail:[.144,0,31]};function Ro(){const{rng:e,block:t,blockers:n,box:s,rod:o}=io(),r=new Map,a=[],l=[];function c(p,u=16777215,v={}){const m=p+":"+u+":"+JSON.stringify(v);if(r.has(m))return r.get(m);const[g,x,y,b=0]=Kn[p]||Kn.matte,P=p==="glass"||p==="iceglass"||p==="viewGlass",z=v.transparent??(P||p==="spray"),k=new Ea({name:p,color:u,roughness:v.roughness??g,metalness:v.metalness??x,opacity:v.opacity??(P?.16:p==="spray"?.55:1),alphaTest:v.alphaTest??0,transparent:z,side:v.side??(P||p==="leaf"||p==="spray"?Re:Va),depthWrite:v.depthWrite??!z});return k.userData={size:1,finish:y,pitch:b,emission:p==="light"?4:0,...v},r.set(m,k),k}function i(p,u,v,m,g,x,y,b,P,z=0){const k=s(p,"matte",16777215,m,g,x,y,b,P,z);return k.material=c(u,v),k}function d(p,u,v,m,g,x,y=8){const b=o(p,"matte",16777215,m,g,x,y);return b.material=c(u,v),b}function f(p,u){if(a.length>=255)throw Error("Too many moving groups in Bassin 2");return p.userData.motionId=a.push({group:p,callback:u}),p}return{mat:c,box:i,rod:d,rng:e,block:t,blockers:n,moving:a,materials:r,waterToys:l,dynamic:f}}const de=1323863,qt=4365219,mt=16116693,Z=14080736,Dt=1780533,bt=16235077,qn=13029066,zi=1387328,Y=cn.height;function Mi(e,t){const n=(...m)=>t.box(e,...m),s=(...m)=>t.rod(e,...m),{left:o,right:r,start:a,end:l,run:c,count:i}=cn,d=(o+r)*.5,f=r-o,p=Y/i,u=nt(e,t,3,d,2.62,-62.2,1.78);nt(e,t,4,d,2.62,-62.24,1.78,Math.PI);for(const m of[-1,1]){const g=d+m*(f*.5-.014);n("paint",de,g,1.44,-62.22,.059,2.88,.059),n("paint",bt,g,1.22,-62.22,.061,.17,.061),n("steel",Z,g,2.62,-62.22,.33,.041,.046);for(const z of[.067,2.829])s("steel",Z,[g,z,-62.22],[g,z+.053,-62.22],.05,16);const x=m<0?o-.066:r+.066,y=m<0?-68:-70;n("wallTile",mt,x,(Y-.26)*.5,(a+y)*.5,.132,-Y-.26,a-y),n("mosaic",qt,x-m*.004,-.51,(a+y)*.5,.132,.16,a-y);for(let z=0;z<5;z++){const k=(a-l)*(z+.32)/4.3,T=a-k,M=p*k/c+.78;s("chrome",Z,[g,M,T],[g-m*.121,M,T],.0145),s("chrome",Z,[g-m*.121,M,T],[g-m*.121,M+.11,T],.0145)}const b=g-m*.121;s("chrome",Z,[b,.89,a],[b,.89+Y,l],.036,24);for(const[z,k,T]of[[a,.89,.23],[l,.89+Y,-.23]])s("chrome",Z,[b,k,z],[b,k,z+T],.036,24),s("chrome",Z,[g,k,z+T],[b,k,z+T],.026,18);const P=x-m*.068;for(const[z,k,T]of[[.805,de,.102],[.729,bt,.021]])n("paint",k,P,Y*.5+z,(a+l)*.5,.006,T,Math.hypot(Y,l-a)).rotation.x=-Math.atan(Y/(l-a));for(let z=0;z<8;z++){const k=-62.5-z;n("paint",de,g,.558,k,.047,1.116,.047),s("steel",Z,[g,0,k],[g,.05,k],.061,16);for(const T of[.098,.817])n("chrome",Z,g,T,k+.01,.06,.062,.105);n("glass",6925767,g,.49,k,.011,.884,.965).material=t.mat("glass",6925767,{opacity:.19})}n("steel",Z,g,.059,-66,.061,.065,7.99),s("chrome",Z,[g,1.117,-70],[g,1.117,-62.013],.036,18)}n("wallTile",mt,d,(Y-.26)*.5,-70.071,f+.33,-.26-Y,.142),n("mosaic",de,d,-.586,-69.996,f,.218,.012);for(const m of[.05,1.1])n("steel",Z,d,m,-70,f,.05,.05);for(let m=0;m<=16;m++)s("paint",de,[o+m*f/16,.06,-70],[o+m*f/16,1.09,-70],.013);const v=cn.run;for(let m=0;m<i;m++){const g=a-v*m-v*.5,x=p*(m+1);n("deckTile",mt,d,x-.102,g,f,.204,v),n("ceramic",de,d,x-.033,g-v*.5+.011,f,.066,.025);for(const y of[.029,.045,.061])n("rubber",m===0||m===i-1?bt:4808811,d,x+.002,g-v*.5+y,f-.071,.004,.009);if(m%3===2)for(const y of[o+.109,r-.109])n("steel",qn,y,x-p*.49,g+v*.5-.007,.146,.069,.023),n("light",16766618,y,x-p*.49,g+v*.5-.022,.106,.019,.01)}n("deckTile",mt,d,Y-.083,(l-70)*.5,f,.166,l+70),nt(e,t,5,d,-1.23,-69.96,1.39),n("concrete",9608863,d,Y*.5-.13,a+.073,f,-Y,.146),u.name="Galerie · Escalier"}function Pi(e,t){const n=(...a)=>t.box(e,...a),s=(...a)=>t.rod(e,...a),r=t.mat("viewGlass",8507629,{opacity:.079});for(let a=0;a<6;a++){const l=-70.5-3*a,c=-1.41,d=a===0||a===5?2.85:2.7,f=l+(a===0?.075:a===5?-.075:0),p=new te(new Et(d,1.88),r);p.rotation.y=Math.PI*.5,p.position.set(5.117,c,f),e.add(p);for(const u of[-1,1]){const v=c+u*.881,m=f+u*(d*.5-.053);n("paint",de,5.132,v,f,.28,.118,d),n("steel",7506579,5.143,c,m,.281,1.752,.106);for(const g of[-1,1]){const x=5.117+g*.038;n("rubber",Dt,x,v-u*.053,f,.071,.044,d-.08),n("rubber",Dt,x,c,m-u*.053,.071,1.612,.044)}n("chrome",Z,5.279,v-u*.031,f,.022,.026,d);for(let g=0;g<12;g++){const x=f+(g-5.5)*(d-.18)/11;s("metal",qn,[5.269,v,x],[5.29,v,x],.018,6)}for(let g=0;g<8;g++){const x=c+(g-3.5)*.212;s("steel",Z,[5.282,x,m],[5.3,x,m],.016,6)}}}for(const a of[-1.76,-1.925])s("chrome",Z,[5.513,a,-87.5],[5.513,a,-68.5],a<-1.8?.016:.031,20);for(let a=0;a<7;a++){const l=-69-a*3;s("chrome",Z,[5.513,Y,l],[5.513,-1.76,l],.022,16),s("metal",8227723,[5.513,Y,l],[5.513,Y+.043,l],.062,16),n("paint",de,5.267,-1.39,l,.037,2.17,.145),n("paint",qt,5.289,-1.391,l,.009,2.17,.041);for(const c of[-2.26,-.53])n("steel",Z,5.297,c,l,.025,.089,.161)}}function ki(e,t){const n=(...o)=>t.box(e,...o),s=(...o)=>t.rod(e,...o);n("deckTile",12899019,7.3,Y-.095,-78,4.1,.19,20),n("mosaic",de,5.74,Y+.001,-78,.15,.003,20),n("mosaic",qt,5.876,Y+.001,-78,.087,.003,20);for(const[o,r,a,l]of[[9.437,-79,.174,18],[7.3,-88.085,4.42,.17],[7.3,-67.915,4.42,.17]]){n("wallTile",13752529,o,-1.48,r,a,2.51,l);for(const[c,i,d]of[[-2.565,.25,de],[-2.4,.08,qt],[-.493,.35,de],[-.706,.065,bt]])n("mosaic",d,o,c,r,a+.008,i,l+.009)}n("paint",zi,7.3,-.294,-78,4.1,.06,20);for(let o=0;o<45;o++)n("paint",3232106,7.3,-.341,-68.14-o*.447,4.05,.042,.026);for(let o=0;o<6;o++){const r=-70.5-3*o;n("paint",Dt,8.94,-.365,r,.161,.074,2.93);for(const a of[-1.06,1.06])n("steel",qn,8.94,-.41,r+a,.128,.037,.036);n("light",16768688,8.94,-.407,r,.074,.019,2.095).material=t.mat("light",16768688,{emission:1.55});for(const a of[-1,1])n("paint",de,8.94+a*.068,-.409,r,.016,.03,2.51)}for(let o=0;o<3;o++){const r=-72.42-o*5.91,a=new Et(1.59,.795),l=a.attributes.uv;for(let i=0;i<l.count;i++)l.setY(i,(2-o+l.getY(i))/3);const c=new te(a,t.mat("paper",16776943,{map:"/second/plates.webp",emission:.063}));c.rotation.y=-Math.PI*.5,c.position.set(9.27,-1.195,r),e.add(c),n("metal",Z,9.309,-1.195,r,.069,.848,1.645),n("rubber",Dt,9.275,-1.195,r,.007,.813,1.612);for(let i=0;i<5;i++)n("wood",12088906,8.77+i*.086,-2.253,r,.076,.036,2.31);for(const i of[-.916,.916]){n("paint",de,8.941,-2.291,r+i,.43,.042,.043);for(const d of[8.796,9.077])s("steel",Z,[d,Y,r+i],[d,-2.29,r+i],.024,14),s("steel",Z,[d,Y,r+i],[d,Y+.035,r+i],.051)}t.block(8.99,r,.52,2.3,0,-2.8,-1.76)}nt(e,t,6,6.53,-1.32,-68.041,1.48,Math.PI),nt(e,t,4,7.32,-1.38,-87.957,1.48)}function Si(e,t){Mi(e,t),Pi(e,t),ki(e,t)}function Ti(){const e=new fe,t=Ro();for(const[n,s]of Object.entries({approach:Ha,hall:Oa,gardens:_a,play:Ga,toys:Wa,gallery:Si,link:or,court:nr,basin:tr,lantern:er,sculpture:Qa})){const o=new mn;o.name=n,e.add(o),s(o,t)}return e.updateMatrixWorld(!0),{scene:e,...t}}function Fo(e){const t=new Map,n=new L;function s(o,r,a=0,l=!1){if(a=o.userData.motionId||a,l=l||!!o.userData.noShadow,o.isMesh){const c=o.geometry,i=o.material,d=i.userData;c.boundingBox||c.computeBoundingBox(),c.boundingBox.getCenter(n).applyMatrix4(o.matrixWorld);let f=r;r==="approach"&&(f=n.z>-41.97?"passage":n.z>-49.5?"changing":"showers"),r==="toys"&&(f=n.x>12?"littleToys":"floats"),r==="gardens"&&n.x>12&&(f="east");const p=!l&&!i.transparent&&i.name!=="light"&&i.name!=="vitrail",u=i.alphaTest||0,v=["gardens","hall","east","play","floats","littleToys","court","sculpture","basin"].includes(f)&&!d.map?Math.floor(n.x/14)+","+Math.floor((n.z+61)/13):"",m=[f,v,+!!a,p,d.map,d.normalMap,i.transparent,i.side,u,!!d.repeat].join("|");let g=t.get(m);g||(g={part:f,map:d.map,normalMap:d.normalMap,repeat:d.repeat,side:i.side,cut:u,shadow:p,dynamic:!!a,transparent:i.transparent,items:[],nv:0,ni:0},t.set(m,g)),g.items.push({o,id:a}),g.nv+=c.attributes.position.count,g.ni+=c.index?.count??c.attributes.position.count}for(const c of o.children)s(c,r,a,l)}for(const o of e.children)s(o,o.name);return t.values()}const Ge=e=>Math.round(Math.max(0,Math.min(e,1))*255),$t=e=>Ge(Math.sqrt(Math.max(0,e))),Li=new L,vt=new L,$n=new co;function Co({items:e,nv:t,ni:n,...s}){const o=new Se,r=t>65535?new Uint32Array(n):new Uint16Array(n);function a(g,x,y=Float32Array,b=!1){const P=new y(t*x);return o.setAttribute(g,new ve(P,x,b)),P}const l=a("position",3),c=a("normal",3,Int16Array,!0),i=a("uv",2),d=a("tint",4,Uint8Array,!0),f=a("finish",4,Uint8Array,!0),p=a("flags",4,Uint8Array,!0),u=a("extent",2,Uint16Array,!1);let v=0,m=0;for(const{o:g,id:x}of e){const{geometry:y,material:b,matrixWorld:P}=g,z=y.attributes,k=b.color,T=b.userData,M=T.size||1,S=y.type==="BoxGeometry"&&z.position.count===24,{width:A,height:N,depth:q}=y.parameters||{},E=Ge(b.roughness),U=Ge(b.metalness),I=T.finish||0,R=Math.round((T.pitch||0)*1e3),j=Ge(b.opacity),w=Ge((T.emission||0)/16),F=P.determinant()<0;$n.getNormalMatrix(P);const B=y.index?.array;for(let V=0,W=B?.length??z.position.count;V<W;V+=3){r[m++]=v+(B?B[V]:V);const J=F?V+2:V+1,ce=F?V+1:V+2;r[m++]=v+(B?B[J]:J),r[m++]=v+(B?B[ce]:ce)}for(let V=0;V<z.position.count;V++,v++)Li.fromBufferAttribute(z.position,V).applyMatrix4(P).toArray(l,3*v),vt.fromBufferAttribute(z.normal,V).applyNormalMatrix($n),c[3*v]=Math.round(vt.x*32767),c[3*v+1]=Math.round(vt.y*32767),c[3*v+2]=Math.round(vt.z*32767),i[2*v]=z.uv?z.uv.getX(V)/M:0,i[2*v+1]=z.uv?z.uv.getY(V)/M:0,d[4*v]=$t(k.r*(z.color?z.color.getX(V):1)),d[4*v+1]=$t(k.g*(z.color?z.color.getY(V):1)),d[4*v+2]=$t(k.b*(z.color?z.color.getZ(V):1)),d[4*v+3]=j,f[4*v]=E,f[4*v+1]=U,f[4*v+2]=I,f[4*v+3]=Math.min(255,R),p[4*v]=x,p[4*v+1]=w,p[4*v+2]=Ge(T.bump??.7),p[4*v+3]=255,S&&(u[2*v]=Math.min(65535,Math.round((V<8?q:A)*1e3/M)),u[2*v+1]=Math.min(65535,Math.round((V>=8&&V<16?q:N)*1e3/M)))}return o.setIndex(new ve(r,1)),o.computeBoundingSphere(),o.computeBoundingBox(),s.dynamic&&(o.boundingSphere.radius+=3.8),{...s,geometry:o}}function qi(){const{scene:e,moving:t,blockers:n,waterToys:s}=Ti(),o=Array.from(Fo(e),Co);for(const l of t){const c=l.group;l.inverse=c.matrixWorld.clone().invert(),c.clear()}const r=new Set;for(const{group:l}of t)for(let c=l;c;c=c.parent)r.add(c);for(const l of r)l.children=l.children.filter(c=>r.has(c));const a=yr(o);return{batches:o,blockers:n,moving:t,waterToys:s,lighting:a}}function Di(e){const t=new fe,n=Ro();for(const[s,o]of Object.entries(e)){const r=new mn;r.name=s,t.add(r),o(r,n)}if(n.moving.length||n.blockers.length)throw Error("Interactive geometry belongs in the scene layout");return t.updateMatrixWorld(!0),Array.from(Fo(t),Co)}function Ri(e){const t=new Float32Array(4096),n=new O,s=new vn(t,4,256,Ct,Ba);n.toArray(t);function o(r,a){for(const{group:l,callback:c,inverse:i}of e)c(r,a),l.updateWorldMatrix(!0,!1),l.visible?n.multiplyMatrices(l.matrixWorld,i):n.makeTranslation(0,-400,0),n.toArray(t,l.userData.motionId*16);s.needsUpdate=!0}return{palette:s,animate:o}}const zt=9.58,oe=-88.08,Zn=1.14,Fi=4.47/(3.36+2.58*Za+3.22-1.75)/(2*1.75),Be=e=>5.306-Fi*e*e,He=3423813,je=13951460;function Ci({g:e,mat:t,box:n,rod:s}){const o=[[9.542,4.657],[9.545,4.662],[9.557,4.668],[9.569,4.67],[9.663,4.67],[9.679,4.664],[9.686,4.653],[9.686,4.634],[9.665,4.634],[9.659,4.653],[9.635,4.656]];Xa(e,t("steel",je),o,.496,[0,0,oe],0,.0014),n("rubber",He,9.568,4.648,oe,.021,.022,.475);for(const r of[-1,1]){n("steel",je,9.602,4.645,oe+r*.239,.095,.028,.015);const a=oe+r*.205;s("chrome",Le.chrome,[9.628,4.669,a],[9.628,4.673,a],.009,12),n("metal",He,9.628,4.6734,a,.002,.001,.012)}for(const r of[9.594,9.632])s("steel",Le.steel,[r,4.67,oe-.175],[r,4.67,oe+.175],.0042,8);for(let r=-6;r<=6;r++)n("steel",Le.steel,9.688,4.602,oe+r*.029,.004,.033,.0045);for(const r of[-1,1])n("chrome",je,9.6885,4.602+r*.018,oe,.006,.0035,.398)}function Ai({g:e,mat:t,rod:n,ball:s},o){s("plastic",16763148,zt+.035,Be(0)-.004,oe+o*.725,.042,.049,.043,12);const r=oe+o*.749,a=5.452,l=[.55,.97];for(const u of l){const v=zt-u,m=Be(u),g=x=>[v-x,Be(u+x),r];n("rubber",He,g(-.046),g(.046),.049,16),n("steel",Le.steel,g(-.039),g(.039),.053,16),n("steel",je,[v,m+.036,r],[v,m+.077,r],.031,14),n("rubber",He,[v,m+.074,r],[v,m+.081,r],.026,14)}const[c,i]=l.map(u=>zt-u);Ka(e,t("chrome",Le.chrome),[[c,Be(l[0])+.058,r],[c,a,r],[i,a,r],[i,Be(l[1])+.058,r]],.021,.067,14);const d=(c+i)*.5,f=(u,v,m,g,x)=>n(g,x,[d+u,a,r],[d+v,a,r],m,14);f(-.11,.11,.0255,"rubber",2382212);for(const u of[-1,1])f(.104*u,.116*u,.0265,"chrome",je);for(let u=-4;u<=4;u++)f(u*.021-.003,u*.021+.003,.0268,"rubber",1918830);const p=u=>[9.23,5.177,oe+o*u];n("rubber",He,p(.742),p(.76),.049,16),n("steel",je,p(.753),p(.772),.043,16),n("chrome",Le.chrome,p(.771),p(.842),.021,12),n("steel",Le.steel,[9.23,5.148,oe+o*.837],[9.23,5.206,oe+o*.837],.038,16)}function Ni({g:e,mat:t,rod:n}){for(let o=0;o<11;o++){const r=Math.PI*(.5+(o+.5)/11),a=Be(Zn-.078)-.078*.12-.767*Math.cos(r),l=oe+.767*Math.sin(r);n("rubber",He,[8.508,a,l],[8.517,a,l],.028,16),n("steel",je,[8.515,a,l],[8.521,a,l],.024,14)}for(const o of[-1,1])for(let r=-2;r<=2;r++){const a=o*(.535+r*.054),l=oe+a,c=5.255-Math.sqrt(.716*.716-a*a);n("steel",Le.steel,[9.642,c,l],[9.65,c,l],.017,12)}const s=[[.032,.719],[.049,.704],[.061,.704],[.076,.72]];$a(e,t("rubber",9986343),24,s.length-1,(o,r,a,l)=>{const c=Math.PI*(.5+o),[i,d]=s[l],f=Zn+i;return[[zt-f,Be(f)-d*Math.cos(c),oe+d*Math.sin(c)],o*2.235,r*.051]},!0)}function Ei(e,t){const n=Ya(e,t);Ci(n);for(const s of[-1,1])Ai(n,s);Ni(n)}function Vi(e=80){const t=new Uint8Array(4*e*e*e);let n=1974553547;const s=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)*(1/4294967296));for(const[r,a]of[5,9,17,31].entries()){const l=Float32Array.from({length:a**3},s),c=new Int32Array(e),i=new Int32Array(e),d=new Float32Array(e);for(let u=0;u<e;u++){const v=(u+.5)*a/e,m=Math.floor(v),g=v-m;c[u]=m,i[u]=(m+1)%a,d[u]=g*g*g*(10+g*(-15+6*g))}const f=new Float32Array(a*a),p=new Float32Array(a);for(let u=0,v=r;u<e;u++){const m=c[u]*f.length,g=i[u]*f.length;for(let x=0;x<f.length;x++)f[x]=l[m+x]*(1-d[u])+l[g+x]*d[u];for(let x=0;x<e;x++){const y=c[x]*a,b=i[x]*a;for(let P=0;P<a;P++)p[P]=f[y+P]*(1-d[x])+f[b+P]*d[x];for(let P=0;P<e;P++,v+=4)t[v]=Math.round(255*(p[c[P]]*(1-d[P])+p[i[P]]*d[P]))}}}const o=new gn(t,e,e,e);return o.format=Ct,o.wrapS=o.wrapT=o.wrapR=At,o.generateMipmaps=!0,o.minFilter=Vt,o.magFilter=ge,o.needsUpdate=!0,o}function Bi(e){const t=[],n=e.index.array,{flags:s,position:o}=e.attributes,r=new L;let a=-1,l;for(let c=0;c<n.length;c+=3){const i=s.array[4*n[c]];i!==a&&(a=i,l={row:i,start:c,rest:new Xe,box:new Xe},t.push(l));for(let d=c;d<c+3;d++)l.rest.expandByPoint(r.fromBufferAttribute(o,n[d]));l.end=c+3}return t}const Jn=new O;function ji(e,t,n){const s=e.geometry,o=s.index.array.BYTES_PER_ELEMENT;let r;if(t.dynamic)r=Bi(s);else if(!t.transparent&&s.index.count>=11520){const l=t.part==="gardens"||t.part==="east"?"yard":"interior";r=so(s,[{sector:l,start:0,end:s.index.count}])}else r=[{start:0,end:s.index.count,box:t.transparent?s.boundingBox.clone().expandByScalar(.079):s.boundingBox}];const a=un(e,r.length,n);return e.userData.caster&&un(e.userData.caster,r.length,n),e.userData.draw={spans:r,bytes:o,batched:a},t.dynamic?l=>{const c=e.userData.bounds;c.makeEmpty();for(const i of r)Jn.fromArray(l.image.data,16*i.row),i.box.copy(i.rest).applyMatrix4(Jn),c.union(i.box)}:null}function Ii(e,t,n,s,o,r,a,l=!1){const{spans:c,bytes:i,batched:d}=t;let f=-1,p=-1,u=0;for(const v of c){const m=v.box;if(!l){if(o>0&&m.max.y<r-.006)continue;if(o<0){if(m.min.y>-.023)continue;let y=!1;for(const b of a)if(b.visible&&b.userData.volume.intersectsBox(m)){y=!0;break}if(!y)continue}if(!n.intersectsBox(m)||s&&!s.intersectsBox(m))continue}const{start:g,end:x}=v;f<0&&(f=g),d&&(p===g?e._multiDrawCounts[u-1]+=x-g:(e._multiDrawStarts[u]=g*i,e._multiDrawCounts[u++]=x-g)),p=x}return f<0?!1:(d?e._multiDrawCount=u:c.length>1&&e.geometry.setDrawRange(f,p-f),!0)}function We(e,t,n,s,o){const r=new L(e,o/2,t),a=[new L(e-n,0,t-s),new L(e+n,0,t+s),new L(e+n,o,t+s),new L(e-n,o,t-s)],l=new Ye;for(let c=4;c<6;c++)l.planes[c].setComponents(0,0,0,1);return c=>{const i=c.y<0?-o-.7:-.55;a[0].y=a[1].y=i;for(let d=0;d<4;d++){const f=l.planes[d].setFromCoplanarPoints(c,a[d],a[(d+1)%4]);f.distanceToPoint(r)<0&&f.negate()}return l}}function Ui(){const e=We(-2.885,-31.71,.96,0,2.77),t=We(-2.885,-42,1.42,0,3.04),n=We(-2.5,-57.93,1.96,0,3.78),s=We(12.1,-74.52,0,4.16,5.25),o=We(14.4,-66.95,2.02,0,4.25),r=We(20.5,-57.12,2.37,0,5.01);return a=>{const{x:l,z:c}=a,i=new Map,d=(f,...p)=>{for(const u of p)i.set(u,f)};return c>-31.14?{all:e(a),through:i}:(l<6.12&&c>-41.32&&d(t(a),"changing","showers","gardens","east"),l<6.12&&c>-57.24&&d(n(a),"hall","floats","gallery","play","littleToys"),c<-58.91&&d(n(a),"showers","changing","passage"),l<11.38&&c<-57.72&&d(s(a),"play","littleToys","link"),l>12.81&&c<-57.46&&d(s(a),"hall","floats","gallery"),l>12.13&&c<-67.55&&d(o(a),"link","court","sculpture","basin","lantern"),l>12.13&&c>-66.31&&d(o(a),"play","littleToys","hall","floats","gallery"),l>12.13&&c<-57.94&&c>=-67.55&&d(r(a),"court","sculpture","basin","lantern"),l>7.72&&c>-56.46&&d(r(a),"link","play","littleToys"),{all:null,through:i})}}const Wi=`precision highp float;
precision highp sampler2DShadow;
precision highp int;
in vec3 position;
in vec4 outlet,seeds;
uniform float time,power,screenHeight,torchPower;
uniform mat4 viewMatrix,projectionMatrix,sunMatrix,torchVP;
uniform sampler2DShadow shadowMap,torchDepth;
out vec2 q;
out vec4 dye;
out vec3 detail;
const float tau=6.28318530718;
void main(){
  int mode=int(outlet.x);
  float a=seeds.x*tau;
  float t=time+seeds.z*27.586;
  vec2 aim=vec2(cos(outlet.w),sin(outlet.w));
  vec2 arm=vec2(-aim.y,aim.x);
  vec2 dir=vec2(cos(a),sin(a));
  vec3 p=vec3(outlet.y,0.,outlet.z);
  vec3 v=vec3(0.);
  float r=.00071+seeds.w*seeds.w*.00138;
  float opacity=.64;
  float age=0.;
  float shutter=.0062;
  float snow=0.;
  if(mode==0){
    // Use the same hydrostatic head, pitch and exit diameter as the taps.
    float pitch=outlet.w>1.?.476:.45;
    vec2 start=dir*sqrt(seeds.y)*.065;
    float speed=3.12+seeds.w*.152;
    float vy=-speed*cos(pitch)+start.y*sin(pitch)*3.81;
    p.y=1.838+start.y*sin(pitch);
    vec2 travel=aim*(speed*sin(pitch)+4.21*start.y)+arm*(start.x*4.79);
    float flight=(vy+sqrt(vy*vy+19.62*p.y))/9.81;
    age=fract(t/flight);
    float u=age*flight;
    p.xz+=arm*start.x+aim*start.y*cos(pitch)+travel*u;
    p.y+=vy*u-4.905*u*u;
    v=vec3(travel.x,vy-9.81*u,travel.y);
    opacity*=smoothstep(.06,.68,age);
  }else if(mode==2){
    // Low density vapour rises from the warm splash at each drain.
    age=fract(t*(.237+seeds.w*.259));
    p.xz+=aim*.535+dir*(.06+.20*seeds.y+.196*age)+vec2(.132,.107)*age;
    p.y=.036+age*(1.217+seeds.w*.573);
    opacity=.0067*min(1.,age*7.)*(1.-age);
    r=.117+age*.436;
    snow=1.;
  }else if(mode==3){
    float flight=.56+seeds.w*.045;
    age=fract(t/flight);
    float u=flight*age;
    float vy=-1.945/flight+4.905*flight;
    float outward=.119+.072*seeds.y;
    p.xz+=dir*((1.485+outward*age)*(.956+.044*power));
    p.y=1.828+vy*u-4.905*u*u;
    v=vec3(dir.x*outward/flight,vy-9.81*u,dir.y*outward/flight);
    opacity*=smoothstep(.04,.31,power)*smoothstep(.012,.65,age);
    r*=1.44;
  }else{
    // Secondary ejecta follow a smaller parabola after impact.
    float speed=(mode==1?.39:.44)+seeds.y*seeds.y*(mode==1?1.12:1.55);
    float flight=2.*speed/9.81;
    float tLocal=fract(t/flight)*flight;
    age=tLocal/flight;
    vec2 lateral=dir*(.225+seeds.w*.76);
    if(mode==1){
      p.xz+=aim*(outlet.w>1.?.562:.529)+dir*(.18*sqrt(seeds.z));
      p.y=.002;
    }else{
      p.y=-.129;
      r*=1.84;
      if(mode==4){
        p.xz+=dir*(1.628+.067*sin(108.*a))*(.956+.044*power);
        lateral=dir*(seeds.w-.28)*1.71;
        opacity*=smoothstep(.0,.32,power);
      }else if(mode==5)p.x+=.43*(seeds.y-.5);
      else p.z+=.718*(seeds.z-.5);
    }
    p.xz+=lateral*tLocal;
    p.y+=speed*tLocal-4.905*tLocal*tLocal;
    v=vec3(lateral.x,speed-9.81*tLocal,lateral.y);
    opacity*=.93-.54*age;
    shutter=.004;
  }
  vec4 centre=viewMatrix*vec4(p,1.);
  float d=-centre.z;
  if(d<.05||opacity<=0.||d>26.){
    gl_Position=vec4(3.,3.,1.,1.);
    return;
  }
  float pixel=2.*d/(screenHeight*projectionMatrix[1][1]);
  vec3 velocity=mat3(viewMatrix)*v;
  vec2 speed=velocity.xy+centre.xy*velocity.z/d;
  float width=max(r,.82*pixel);
  float lengthTail=.5*length(speed)*shutter;
  vec2 along=length(speed)<.001?vec2(0.,1.):normalize(speed);
  centre.xy+=along*position.y*(lengthTail+width)+vec2(along.y,-along.x)*position.x*width;
  gl_Position=projectionMatrix*centre;
  float direct=textureLod(shadowMap,(sunMatrix*vec4(p,1.)).xyz,0.);
  vec3 lit=vec3(.39,.474,.53)+vec3(1.7,1.21,.764)*direct;
  if(torchPower>0.){
    vec4 clip=torchVP*vec4(p,1.);
    vec3 uv=clip.xyz/clip.w;
    if(clip.w>.07&&clip.w<21.){
      float torch=textureLod(torchDepth,uv-vec3(0.,0.,.000003),0.);
      lit+=vec3(.22,.249,.29)*torch*torchPower*(1.-smoothstep(.052,.411,distance(uv.xy,vec2(.5))))/(.73+clip.w*clip.w);
    }
  }
  q=position.xy;
  opacity*=r/width*smoothstep(.04,.33,d)*(1.-smoothstep(15.,26.,d));
  float flash=pow(.5+.5*cos(age*28.+seeds.x*156.),10.)*seeds.y;
  dye=vec4(lit*(snow>0.?.77:.428+flash*2.48),opacity);
  detail=vec3(snow,seeds.z*7.3+age*.258,flash);
}
`,Gi=`precision highp float;
in vec2 q;
in vec4 dye;
in vec3 detail;
uniform sampler2D noiseMap;
out vec4 result;
void main(){
  float weight=1.-smoothstep(.018,1.,dot(q,q));
  if(detail.x>.5){
    vec4 mist=texture(noiseMap,q*.198+vec2(.606,.15)*detail.y);
    weight*=weight*(.5*mist.g+.87*mist.r+.64*mist.b);
  }else weight*=.468+.43*detail.z;
  result=vec4(dye.rgb,dye.a*weight);
}
`,_i=[[-3.869,-52.12,0],[.101,-52.12,0],[-6.55,-54.432,Math.PI/2]],Oi=_i.flatMap(([e,t,n])=>[[0,e,t,n,890],[1,e,t,n,398],[2,e,t,n,43]]),Hi=[[3,21.7,-78.9,0,2610],[4,21.7,-78.9,0,1460],[5,19.2,-71.825,0,208]],Yi=[[6,2.52,-88.08,0,537]];function Zt(e,t,n){const s=Ft(n),o=[],r=[];for(const[c,i,d,f,p]of e)for(let u=0;u<p;u++)o.push(c,i,d,f),r.push(s(),s(),s(),s());const a=new kn;a.setAttribute("position",new rt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("outlet",new Tt(new Float32Array(o),4)),a.setAttribute("seeds",new Tt(new Float32Array(r),4)),a.instanceCount=o.length/4;const l=new te(a,t);return l.frustumCulled=!1,l}function Xi(e){const t=new fe,n=h(1),s=h(1),o=Q(Wi,Gi,{...e,power:n,screenHeight:s},{transparent:!0,depthWrite:!1,forceSinglePass:!0}),r=Zt(Oi,o,113),a=Zt(Hi,o,912),l=Zt(Yi,o,214);return t.add(r,a,l),function(i,d,f,p,u,v){r.visible=p,a.visible=u,l.visible=v,!(!r.visible&&!a.visible&&!l.visible)&&(n.value=ln(e.time.value),s.value=f.height,i.render(t,d))}}const jt=`// The prismatic upper skin steers afternoon light into a vertical well.
// The spectral transmittance field is exactly the image on the underside.
const vec3 irisSun=normalize(vec3(-.251,.929,-.271));
const vec3 irisPower=vec3(11.02,9.52,8.34);
bool irisRoom(vec3 p){
  return p.x>7.72&&p.x<33.28&&p.z>=-57.225&&p.z<=-31.74;
}
vec2 irisUV(vec3 p){
  vec2 pane=p.xz+(11.36-p.y)*(irisSun.xz/irisSun.y);
  return (pane-vec2(12.1,-52.9))/16.8;
}
vec3 irisTint(vec3 p){
  vec2 uv=irisUV(p);
  float support=max(abs(uv.x-.5),abs(uv.y-.5));
  if(support>.501)return vec3(0.);
  float travel=max(0.,11.36-p.y);
  float lod=log2(max(1.,(.00024+.00019*travel)*float(textureSize(irisPane,0).x)));
  vec3 c=textureLod(irisPane,uv,lod).rgb;
  vec3 transmitted=pow(c,vec3(.855));
  return transmitted*(1.-smoothstep(.497,.501,support));
}
`,Ki=pe+`
uniform sampler2D irisPane;
`+jt+`
uniform float pxScale;
uniform sampler2DShadow wellDepth;
uniform mat4 wellMatrix,projectionMatrix,viewMatrix;
uniform vec3 cameraPosition;
in vec4 position;
out vec3 glow;
out vec2 tilt;
void main(){
  float t=time,seed=position.w;
  vec3 p=position.xyz+vec3(.113*sin(t*.463+seed),.195*cos(t*.307+seed),.131*cos(t*.275+seed*.78));
  p=mod(p-cameraPosition+9.,18.)-9.+cameraPosition;
  vec3 V=cameraPosition-p;
  float d=length(V);
  bool gallery=p.x>5.25&&p.x<11.44&&p.z>=-88.12&&p.z<=-62.;
  bool ramp=p.x< -1.73&&p.x> -4.06&&p.z>=-42.4;
  if(d>=8.74||d<.126||p.z>=-31.81||p.y<.028&&!(gallery||ramp)){
    gl_Position=vec4(-2.,-2.,-2.,1.);gl_PointSize=1.;return;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  float size=.36+.64*fract(seed*.846);
  float near=1.-smoothstep(.15,1.58,d);
  float diameter=pxScale*size*(.00393+near*.0022)/d;
  gl_PointSize=clamp(diameter,1.,7.+near*15.);
  float w=smoothstep(.126,.52,d)*(1.-smoothstep(5.89,8.74,d))*min(1.,diameter);
  w*=size*(.154+.84*pow(abs(sin(seed*8.15+t*1.41)),10.))*(1.-near*.895);
  vec3 light;
  if(irisRoom(p)){
    float depth=textureLod(wellDepth,(wellMatrix*vec4(p,1.)).xyz,0.);
    light=irisTint(p)*depth*vec3(1.17,.98,.89);
  }else{
    float depth=textureLod(shadowMap,(sunMatrix*vec4(p,1.)).xyz,0.);
    light=depth*vec3(1.,.693,.419)*(.51+.414*pow(max(0.,-dot(sun,V)/d),3.));
  }
  if(torchPower>0.) {
    vec3 reach=beam(torchVP*vec4(p,1.));
    light+=reach/(1.+.47*reach);
  }
  glow=w*light*.785;
  float angle=seed+t*.81;
  tilt=vec2(cos(angle),sin(angle))*(fract(seed*.147)>.939?.905:0.);
}
`,$i=`
precision highp float;
in vec3 glow;
in vec2 tilt;
out vec4 outColor;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  q+=tilt*dot(tilt,q)*1.47;
  float r=dot(q,q);
  outColor=vec4(glow,1.-smoothstep(.021,.97,r));
}
`;function Zi(e,t){const n=new fe,s=new Se,o=Ft(79702),r=new Float32Array(4*12176);for(let i=0;i<r.length;i++)r[i]=o()*(i%4===3?585:18);s.setAttribute("position",new ve(r,4));const a=h(1),l=Q(Ki,$i,{...e,...t,pxScale:a},{transparent:!0,blending:zn,depthWrite:!1}),c=new Mn(s,l);return c.frustumCulled=!1,n.add(c),(i,d,f)=>{a.value=f.height,i.render(n,d)}}const Ao=`// Locally plane interfaces. Distances are world metres and all radiances
// remain linear HDR. A separate scalar path term is used for each channel.
const float poolIndex = 1.333;
const vec3 poolExtinction = vec3(.227,.063,.030);
const vec3 poolUp = vec3(0.,1.,0.);
const vec3 poolBeamRGB = vec3(6.,4.7,3.2);
const vec3 poolDayBeam = poolBeamRGB*vec3(1.37,1.15,.88);
bool irisTank(vec4 rim) { return rim.x>13. && rim.y> -58.; }
vec3 poolAbsorption(vec4 rim) {
  return irisTank(rim)?vec3(.354,.234,.259):poolExtinction;
}

// Unpolarized Fresnel, including total internal reflection on the wet side.
// eta is index of incident medium divided by index of transmitted medium.
float poolFresnel(float cosine,float eta) {
  float c=clamp(cosine,0.,1.);
  float transmitted=1.-eta*eta*(1.-c*c);
  if(transmitted<=0.) return 1.;
  float t=sqrt(transmitted);
  vec2 denom=vec2(eta*c+t,c+eta*t);
  vec2 amplitude=vec2(eta*c-t,c-eta*t)/max(denom,vec2(.00001));
  return .5*dot(amplitude,amplitude);
}

void poolVolume(vec3 p,out vec4 rim,out float top,out float bottom) {
  rim=vec4(-11.,-90.,5.,-64.);
  top=-.13; bottom=-2.72;
  if(p.x>7.72&&p.z>=-57.225) {
    rim=vec4(15.5,-51.5,25.5,-37.5);
    bottom=-1.55;
  } else if(p.x>13.) {
    rim=vec4(16.,-82.,25.,-70.);
    bottom=-.38;
  } else if(p.z> -57.9) {
    rim=vec4(-4.,-57.8,-1.,-55.);
    top=-.03; bottom=-.125;
  }
}
float poolMargin(vec2 p,vec4 rim) {
  vec2 inside=min(p-rim.xy,rim.zw-p);
  return min(inside.x,inside.y);
}

// Only the diffuse sky contributes to this veil. Directionally scattered
// sunlight is integrated against the window shadows in poolShaft.
vec3 poolTransport(vec3 incident,float metres,vec4 rim) {
  vec3 transmission=exp(-poolAbsorption(rim)*max(0.,metres));
  vec3 sky=irisTank(rim)?vec3(.006,.039,.036):vec3(.007,.068,.156);
  return incident*transmission + sky*(1.-transmission);
}

// Clip a camera ray to the tank. The east observation gallery is dry, so
// the air between its visitors and the 18-metre viewing window adds no tint.
vec2 poolInterval(vec3 a,vec3 b,vec4 rim,float top,float bottom) {
  vec3 ab=b-a;
  vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),ab))/max(abs(ab),vec3(.000001));
  vec3 u=(vec3(rim.x,bottom,rim.y)-a)*inv;
  vec3 v=(vec3(rim.z,top,rim.w)-a)*inv;
  vec3 lo=min(u,v),hi=max(u,v);
  float nearT=max(0.,max(lo.x,max(lo.y,lo.z)));
  float farT=min(1.,min(hi.x,min(hi.y,hi.z)));
  return vec2(nearT,farT);
}

// The directional light shadow lookup belongs at the water entry point.
// Its horizontal-plane irradiance, minus interface losses, is conserved
// even though Snell's law tips the transmitted beam toward the vertical.
float poolEnergy(vec3 L,vec3 wet) {
  return (1.-poolFresnel(L.y,1./poolIndex))*max(0.,L.y)/max(.001,wet.y);
}
vec3 waterSun(vec3 pos,vec3 L,out vec3 entry,out vec3 attenuation) {
  vec4 rim; float top,bottom;
  poolVolume(pos,rim,top,bottom);
  vec3 wet=-refract(-L,poolUp,1./poolIndex);
  float lengthInWater=max(0.,top-pos.y)/max(.001,wet.y);
  entry=pos+wet*lengthInWater;
  float aperture=smoothstep(-.044,.092,poolMargin(entry.xz,rim));
  attenuation=exp(-poolAbsorption(rim)*lengthInWater)*(aperture*poolEnergy(L,wet));
  return wet;
}

`,No=`uniform float waterTime;
uniform highp sampler2D poolFlux;
uniform bool irisProjection;

// For the marble bath, RG hold the energy-weighted displacement of rays
// arriving below the glass. Reconstruct the entry point of each colour
// patch so the lead lines drift over the marble as the surface breathes.
vec3 irisRayTint(vec3 entry,vec3 flux,float depth) {
  entry.xz-=flux.rg*(clamp(depth/1.42,0.,1.)/max(.05,flux.b));
  return irisTint(entry);
}

// In-scattered sun on a single wet ray segment. The gallery and the air
// above the interface are clipped out by the caller. The surface shadow
// lookup follows Snell's law, so window mullions bend at the waterline.
float poolShaftPhase() {
  return fract(52.982311*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
}
vec3 poolShaft(vec3 start,vec3 ray,float distanceWet,vec4 rim,float top,
               vec3 L,mat4 solarVP,sampler2DShadow solarDepth,float phase) {
  if(distanceWet<.28 || L.y<.015) return vec3(0.);
  bool marble=irisTank(rim);
  vec3 wet=-refract(-L,poolUp,1./poolIndex);
  // Henyey-Greenstein phase function for the fine suspended particles.
  const float g=.576;
  float denom=max(.01,1.+g*g-2.*g*dot(ray,wet));
  float scatter=.07957747*(1.-g*g)/(denom*sqrt(denom));
  vec3 source=marble?irisPower*vec3(.034,.042,.038):poolDayBeam*vec3(.021,.033,.029);
  source*=poolEnergy(L,wet)*scatter;

  // The vertical distance to the source varies linearly down the camera
  // ray. Advance both optical lengths and the shadow projection by simple
  // recurrences, including when moving up toward the underside.
  int steps=clamp(int(ceil(distanceWet*1.72)),4,22);
  float stride=distanceWet/float(steps);
  float length0=max(0.,top-start.y)/wet.y;
  float change=-ray.y/wet.y;
  vec3 delta=(ray+wet*change)*stride;
  vec3 entry=start+wet*length0+phase*delta;
  vec3 q=(solarVP*vec4(entry+.009*L+.009*poolUp,1.)).xyz;
  vec3 dq=(solarVP*vec4(delta,0.)).xyz;
  float interval=stride*(1.+change);
  vec3 sigma=poolAbsorption(rim);
  vec3 trans=exp(-sigma*max(0.,length0+phase*interval));
  vec3 decay=exp(-sigma*interval);
  vec3 integral=vec3(0.);
  for(int j=0;j<22;j++) {
    if(j>=steps)break;
    float aperture=smoothstep(-.047,.15,poolMargin(entry.xz,rim));
    float light=textureLod(solarDepth,q,0.);
    vec3 incoming=trans*(aperture*light);
    if(marble && irisProjection) {
      float depth=top-start.y-ray.y*stride*(float(j)+phase);
      vec2 uv=waterCoordinates(entry.xz,waterTime);
      vec3 flux=textureLod(poolFlux,uv,2.).rgb;
      incoming*=irisRayTint(entry,flux,depth)*mix(1.,flux.b,clamp(depth/1.42,0.,1.));
    } else if(marble)incoming*=irisTint(entry);
    integral+=incoming;
    entry+=delta; q+=dq; trans*=decay;
  }
  return source*integral*stride;
}
`,Ji=`vec3 waterPath(vec3 rgb,vec3 cameraPos,vec3 position) {
  if(min(cameraPos.y,position.y)>=-.03)return rgb;
  vec4 rim; float top,bottom;
  poolVolume(cameraPos.y<-.13?cameraPos:position,rim,top,bottom);
  if(min(cameraPos.y,position.y)>=top)return rgb;
  vec2 span=poolInterval(cameraPos,position,rim,top,bottom);
  if(span.y<=span.x)return rgb;
  vec3 segment=(position-cameraPos)*(span.y-span.x);
  float metres=length(segment);
  vec3 color=poolTransport(rgb,metres,rim);
  // From above, the bent ray is integrated in the water surface pass.
  if(cameraPos.y<top && metres>.28) {
    vec3 start=mix(cameraPos,position,span.x);
    color+=poolShaft(start,segment/metres,metres,rim,top,irisTank(rim)?irisSun:sun,
                     sunMatrix,shadowMap,poolShaftPhase());
  }
  return color;
}

// Three receiver planes share one RGB irradiance texture. The coordinates
// follow the actual, refracted sun ray from the receiver to its entry point.
float poolLayer(vec3 f,float depth) {
  float nearDepth=smoothstep(.22,1.14,depth);
  float farDepth=smoothstep(1.14,2.59,depth);
  return mix(1.,mix(mix(f.r,f.g,nearDepth),f.b,farDepth),smoothstep(.0,.21,depth));
}

// Diffuse sky also reaches the mosaic between the projected lead lines.
// Integrate four quadrants of the luminous pane. Each mip texel averages
// the real coloured cells and opaque metal of its 8.4 m square. Use the
// apparent depth of the wet receiver to estimate the air-side directions,
// then Snell's law, Fresnel and Beer extinction for the final segment.
vec3 bathSkylight(vec3 pos,vec3 n,float depth,vec4 rim) {
  float height=11.36-pos.y-depth*(1.-1./poolIndex);
  float lod=log2(max(1.,.5*float(textureSize(irisPane,0).x)));
  vec3 sigma=poolAbsorption(rim);
  float softness=.025+.18*depth;
  // Place the sample nodes just outboard of the quarter points for
  // horizontal receivers. This avoids over-weighting the pane centre.
  float span=16.8*(1.+.085*n.y*n.y);
  vec3 irradiance=vec3(0.);
  for(int j=0;j<4;j++) {
    vec2 uv=vec2(.25)+.5*vec2(float(j%2),float(j/2));
    vec2 offset=vec2(20.5,-44.5)+span*(uv-.5)-pos.xz;
    vec3 ray=vec3(offset.x,height,offset.y);
    float r2=dot(ray,ray);
    vec3 air=ray*inversesqrt(r2);
    vec3 wet=-refract(-air,poolUp,1./poolIndex);
    float travel=depth/wet.y;
    float gate=smoothstep(-softness,softness,poolMargin(pos.xz+travel*wet.xz,rim));
    float solidAngle=8.4*8.4*air.y/r2;
    float incident=max(0.,dot(n,wet))*poolEnergy(air,wet);
    vec3 glass=pow(textureLod(irisPane,uv,lod).rgb,vec3(.912));
    irradiance+=glass*exp(-sigma*travel)*(gate*solidAngle*incident);
  }
  return irradiance*vec3(2.58,2.54,2.95);
}

vec3 poolCaustics(vec3 pos,vec3 n,vec3 L,float vis) {
  vec4 rim; float top,bottom;
  poolVolume(pos,rim,top,bottom);
  float dy=pos.y-top;
  bool marble=irisRoom(pos);
  if(marble!=irisProjection)return vec3(0.);
  if(pos.y<bottom-.035 || dy>(marble?13.:6.) || (dy<0. && poolMargin(pos.xz,rim)<-.035)) return vec3(0.);
  float footprint=max(length(dFdx(pos)),length(dFdy(pos)));
  float density=float(textureSize(poolFlux,0).x)/waterCell;
  float lod=max(0.,log2(max(.001,footprint)*density));
  if(dy<0.) {
    vec3 entry,attenuation;
    vec3 refracted=waterSun(pos,L,entry,attenuation);
    float facing=max(0.,dot(n,refracted));
    float depth=-dy;
    vec2 uv=waterCoordinates(entry.xz,waterTime);
    // Finite solar disc and chromatic spread soften sharp folds, especially
    // at the deep end where they have travelled almost four metres.
    lod=max(lod,log2(max(1.,(.012+depth*.0048)*density)));
    vec3 field=textureLod(poolFlux,uv,lod).rgb;
    if(marble) {
      // Subtract the nominal pane term already in the material shader.
      // Both the flux and the silhouette of the coloured patch now move.
      float gain=mix(1.,clamp(field.b,.29,4.7),clamp(depth/1.42,0.,1.));
      vec3 shifted=irisRayTint(entry,field,depth);
      vec3 beam=irisPower*attenuation*vis;
      vec3 focus=beam*facing*(shifted*gain-irisTint(entry));
      vec3 returned=beam*shifted*vec3(.064,.091,.073)*max(0.,dot(-n,refracted));
      return focus+returned+bathSkylight(pos,n,depth,rim);
    }
    float center=poolLayer(field,depth);
    vec3 ratio=vec3(center);
    if(depth>.45 && facing*vis>.04 && lod<2.8) {
      vec2 spread=L.xz*(.00068*depth);
      float red=poolLayer(textureLod(poolFlux,uv+spread,lod).rgb,depth);
      float blue=poolLayer(textureLod(poolFlux,uv-spread,lod).rgb,depth);
      ratio=mix(ratio,vec3(red,center,blue),.56);
    }
    // Redistribute the existing solar term. Some light bounces back from
    // the tiles onto the undersides of floats and training hoops.
    vec3 beam=poolDayBeam*attenuation*(vis*facing);
    vec3 direct=beam*clamp((ratio-1.)*.79,vec3(-.72),vec3(3.35));
    vec3 returned=poolDayBeam*attenuation*vec3(.085,.14,.17)*vis*max(0.,dot(-n,refracted));
    // A broad, nearly vertical source at the clerestory focuses a dimmer
    // blue pattern even where the oblique sun is blocked by the pool rim.
    vec2 skylight=waterCoordinates(pos.xz,waterTime);
    float fill=poolLayer(textureLod(poolFlux,skylight,lod+.63).rgb,depth);
    float broad=clamp(.27+1.25*(fill-1.),-.91,3.2);
    vec3 sky=vec3(.046,.146,.228)*(.47+.53*max(0.,n.y));
    return direct+sky*broad+returned*clamp(.68+.32*center,.7,1.95);
  }

  // Specular bounce from the pool to uprights and the roof soffit. This
  // is the conjugate footprint of the reflected sun, not a wall-space UV.
  vec3 down=vec3(L.x,-L.y,L.z);
  float facing=max(0.,dot(n,down));
  vec2 origin=pos.xz+L.xz*dy/max(.04,L.y);
  float penumbra=marble?.03+.037*dy:.085+.34*dy;
  float gate=smoothstep(-penumbra,penumbra,poolMargin(origin,rim));
  vec3 bounce=vec3(0.);
  if(gate*facing>.001) {
    vec2 uv=waterCoordinates(origin,waterTime);
    float blur=max(lod,log2(max(1.,(.016+dy*(marble?.0062:.018))*density)));
    float pattern=textureLod(poolFlux,uv,blur).a;
    float spread=mix(1.,clamp(pattern,.16,4.2),.84*smoothstep(.0,.32,dy));
    float energy=poolFresnel(L.y,1./poolIndex)*gate*facing;
    // Test the water that reflects the ray, not the wall that receives it.
    vec3 entry=vec3(origin.x,top+.011,origin.y)+.009*L;
    vec3 q=(sunMatrix*vec4(entry,1.)).xyz;
    float source=textureLod(shadowMap,q,0.);
    vec3 radiance=marble?irisPower*irisTint(entry):poolDayBeam;
    bounce=radiance*(energy*spread*(.044+.92*source));
  }
  // Diffuse return off the blue tiles. The apparent solid angle decays
  // quickly away from the pool, including laterally behind the coping.
  vec2 nearWater=clamp(pos.xz,rim.xy+.65,rim.zw-.65);
  vec3 toPool=vec3(nearWater.x-pos.x,-dy-.43,nearWater.y-pos.z);
  float form=max(0.,dot(n,normalize(toPool)))/(1.+.27*dot(toPool,toPool));
  vec3 diffuse=marble?vec3(.046,.089,.065):vec3(.018,.089,.129);
  float fade=marble?smoothstep(10.5,13.,dy):smoothstep(4.,6.,dy);
  return (bounce+diffuse*form)*(1.-fade);
}

`,Qi=`// Metre-scaled viewports within the half-float wake atlas.
// The narrow footbath gets a higher texel density for close-up footsteps.
// Beyond the blind turn, the four bronze returns use the entire atlas.
vec2 waterContact(vec2 p,vec2 origin) {
  if(origin.x>13.&&origin.y> -58.) {
    return .5+.068*(p-vec2(20.5,-44.5));
  }
  if(origin.x>13.) return vec2(.628,.012)+(p-vec2(16.,-82.))*.039;
  if(origin.y> -60.) return vec2(.621,.563)+(p-vec2(-4.,-57.8))*.119;
  return vec2(.008,.010)+(p-vec2(-11.,-90.))*.0375;
}
`,es=`precision highp float;
precision highp int;
#include <waves>
#include <transport>
uniform highp sampler2D waveField,shortField;
uniform vec3 waterSunDirection;
uniform float fluxPixels,fluxSegments;
uniform bool irisProjection;
in vec3 position;
out vec2 incidentFootprint;
out vec4 slice;
out float obliquity;

void main() {
  int i=irisProjection?gl_InstanceID+2:gl_InstanceID;
  // The repeated source apron supplies rays that cross the tile edges.
  // Span one period in an integer number of cells so the triangulation
  // agrees on opposite edges, even when rays turn back across the seam.
  vec4 depths=vec4(.22,1.14,2.59,.37);
  vec4 apron=vec4(.027,.058,.094,.22);
  if(irisProjection) {
    // The shallow marble bath only needs floor and vault receivers.
    // Preserve the other two channels for continuous ray displacement.
    depths.zw=vec2(1.42,6.6);
    apron.zw=vec2(.041,.211);
  }
  float span=fluxSegments/round(fluxSegments/(1.+2.*apron[i]));
  vec2 uv=(position.xy-.5)*span+.5;
  float travel=depths[i];
  slice=vec4(0.); slice[i]=1.;
  vec3 base=textureLod(waveField,uv,0.).xyz;
  vec3 cap=textureLod(shortField,waterCapillaryUV(uv),0.).xyz;
  // A finite solar source blurs the highest-frequency branch at depth.
  vec3 w=waterCombine(base,cap*(i==0?1.:i==1?.76:.51));
  if(irisProjection) w=waterIrisGain*waterCombine(base,cap*waterIrisDetail*.81);
  vec3 n=normalize(vec3(-w.x,1.,-w.z));
  vec3 incoming=-waterSunDirection;
  vec3 flatRay,ray;
  float surface=w.y;
  if(i==3) {
    flatRay=reflect(incoming,poolUp);
    ray=reflect(incoming,n);
    surface=-surface;
  } else {
    flatRay=refract(incoming,poolUp,1./poolIndex);
    ray=refract(incoming,n,1./poolIndex);
  }
  vec2 displacement=(travel+surface)*ray.xz/max(abs(ray.y),.11)
    -travel*flatRay.xz/max(abs(flatRay.y),.11);
  vec2 receiver=uv+displacement/waterCell;
  if(irisProjection && i==2) slice.rg=displacement;
  obliquity=clamp(dot(n,-incoming)/max(.04,-incoming.y*n.y),.35,1.65);
  incidentFootprint=uv*fluxPixels;
  gl_Position=vec4(receiver*2.-1.,0.,1.);
}
`,ts=`precision highp float;
in vec2 incidentFootprint;
in float obliquity;
in vec4 slice;
uniform bool irisProjection;
out vec4 flux;
void main() {
  // Conservation of flux, evaluated on both sides of each cusp. Inverted
  // triangles are intentional; all paths add in the overlap region.
  vec2 dx=dFdx(incidentFootprint),dy=dFdy(incidentFootprint);
  float area=abs(dx.x*dy.y-dx.y*dy.x);
  // Rare, sub-pixel singularities alias badly in motion. Restore the
  // energy lost to the peak limiter using the integrated receiver areas.
  const vec4 compensation=vec4(1.,1.017,1.06,1.02);
  vec4 factors=irisProjection?vec4(1.,1.,1.,1.0315):compensation;
  flux=slice*factors*min(9.,area*obliquity);
}
`,ns=`precision highp float;
#include <contact>
#include <transport>
in vec3 position;
in vec4 contactShape;
in vec4 contactState;
in vec4 contactMotion;
out vec2 localOffset;
out vec2 surfacePoint;
flat out vec4 patchBounds;
flat out vec4 axes;
flat out vec4 state;
flat out float bore;
void main(){
  vec2 origin=contactShape.xy;
  float top,bottom;
  poolVolume(vec3(origin.x,0.,origin.y),patchBounds,top,bottom);
  state=contactMotion;
  bore=contactState.z;
  axes=vec4(contactShape.zw,contactState.xy);
  localOffset=position.xy*(axes.xy+contactState.w);
  surfacePoint=origin+mat2(axes.z,-axes.w,axes.w,axes.z)*localOffset;
  gl_Position=vec4(waterContact(surfacePoint,origin)*2.-1.,0.,1.);
}
`,os=`precision highp float;
in vec2 localOffset;
in vec2 surfacePoint;
flat in vec4 patchBounds;
flat in vec4 axes;
flat in vec4 state;
flat in float bore;
out vec4 wake;
void main() {
  vec2 q=localOffset;
  vec2 border=min(surfacePoint-patchBounds.xy,patchBounds.zw-surfacePoint);
  if(min(border.x,border.y)<-.026) discard;
  float type=state.x, t=state.y, power=state.z, seed=state.w;
  vec2 g=q/(axes.xy*axes.xy);
  vec2 dir=g*inversesqrt(max(1.e-8,dot(g,g)));
  float r=length(q/axes.xy);
  // First-order distance to the perimeter of an oriented ellipse. Follow
  // its inner edge as well where a ring float has a central opening.
  float radius=r>.01?r/max(length(g),.001):min(axes.x,axes.y);
  float d=(r-1.)*radius;
  float edge=bore>0.?(bore-r)*radius:-100.;
  if(edge>d) { d=edge; dir=-dir; }
  float slope, lift, air;
  if(type<1.5) {
    // Surface tension makes a narrow lip and the bobbing object radiates
    // short outgoing waves. Negative alpha denotes local occlusion.
    float wet=max(0.,d);
    float phase=31.*wet-11.58*t+seed+.57*sin(7.*q.x-4.*q.y+seed);
    float fall=exp(-6.3*wet)*smoothstep(-.036,.011,d);
    float meniscus=exp(-42.*abs(d));
    lift=.00185*meniscus+power*.00056*fall*sin(phase);
    slope=-.072*meniscus+power*.0175*fall*cos(phase);
    air=-.6*exp(-23.*wet);
  } else if(type<2.5) {
    // Water hitting both sides of the mushroom's curtain. Several streams
    // merge or miss their neighbours as the pump pressure changes.
    float sector=atan(q.y,q.x+.00001)*3.81971863;
    float strip=mod(floor(sector+.5),24.);
    float u=fract(sector+.5);
    // Follow the 24 separate sheets and the scallops at their lower edge.
    float radiusOffset=.023*sin(strip*42.+u*5.-9.71)+.017*sin(6.7*strip-u*12.+3.88);
    float band=length(q)-axes.x;
    float nearJet=1.-smoothstep(.03,.24,abs(band));
    band-=radiusOffset*nearJet*sin(3.14159265*u);
    float pulse=sin(12.*q.x+5.*q.y-3.1*t)*cos(14.*q.y-1.6*t);
    float wet=abs(band+.023*pulse);
    float phase=34.*wet-14.*t+.71*pulse;
    float stream=1.-nearJet*smoothstep(.285,.492,abs(u-.5));
    float envelope=power*exp(-2.8*wet)*mix(.77,1.,stream);
    dir*=sign(band);
    lift=envelope*(.0038*sin(phase)+.0023*pulse);
    slope=envelope*(.123*cos(phase)+.073*pulse);
    air=power*(.81+.24*pulse)*(1.-smoothstep(.01,.162,wet))*mix(.32,1.,stream);
  } else if(type<3.5) {
    // A flat sheet arriving with momentum. The white plume widens and
    // dissipates downstream, with only a short backwash under the lip.
    float pulse=sin(12.*q.x-6.2*t)*sin(14.*q.y+3.1*t);
    vec2 delta=q-vec2(.44*axes.x,0.);
    vec2 normal=delta/(axes.xy*axes.xy);
    dir=normal*inversesqrt(max(1.e-8,dot(normal,normal)));
    float wet=max(0.,length(delta/axes.xy)-1.)*axes.y;
    float envelope=power*exp(-3.4*wet);
    float phase=26.*(length(delta/axes.xy)-1.)*axes.y-12.65*t+.93*pulse;
    lift=envelope*(.0047*sin(phase)+.0032*pulse);
    slope=envelope*(.142*cos(phase)+.097*pulse);
    float forward=q.x+.036*pulse;
    float rim=abs(q.y)-axes.y-.19*max(0.,forward)+.031*pulse;
    float tail=exp(-1.89*max(0.,forward)/axes.x)*smoothstep(-.14,-.024,forward);
    air=power*tail*(.88+.23*pulse)*(1.-smoothstep(-.045,.115,rim));
  } else if(type>5.5) {
    // The mouths are just under the surface. Disturbances leave in
    // circular packets with different group and phase velocities. Their
    // amplitude falls as 1/sqrt(radius) until the last metre of the fan.
    float s=length(q);
    float angle=smoothstep(-.05,.82,dir.x);
    float envelope=power*mix(.48,1.,angle)*(1.-smoothstep(2.21,3.8,s));
    envelope*=inversesqrt(1.+6.2*s)*smoothstep(.0,.049,s);
    float pulse=sin(3.12*s-1.37*t+seed+.24*q.y);
    float a=13.12*s-11.35*t+seed+.492*sin(.95*t+2.8*q.y);
    float b=24.36*s-15.49*t-1.43*seed+.24*pulse;
    float h=.00336*envelope*(.76+.24*pulse);
    lift=h*(sin(a)+.246*sin(b));
    slope=h*(13.12*cos(a)+5.99*cos(b));
    air=-.36*exp(-22.*s);
  } else {
    // Short, dispersive wave packets in the footbath. t is impact age.
    float metres=length(q);
    float radiusNow=.88*t;
    float front=metres-radiusNow;
    float phase=34.*front-3.4*t+4.8*front*front;
    float width=.143+.145*t;
    float envelope=power*exp(-1.13*t-front*front/(width*width))*smoothstep(.0,.046,t);
    lift=.0064*envelope*sin(phase);
    slope=.21*envelope*cos(phase);
    air=.43*envelope*(1.-smoothstep(.04,.31,t));
  }
  vec2 tangent=mat2(axes.z,-axes.w,axes.w,axes.z)*dir;
  wake=vec4(tangent*slope,lift,air);
}
`,as=`precision highp float;
#include <waves>
#include <contact>
#include <transport>
uniform mat4 viewMatrix,projectionMatrix;
uniform highp sampler2D waveField,wakeMap;
uniform float waterTime;
uniform vec4 waterRim;
in vec3 position;
out vec3 surfacePoint;
void main() {
  vec2 p=position.xz;
  vec2 uv=waterCoordinates(p,waterTime);
  // Only resolvable gravity waves displace vertices. The higher-frequency
  // slope field is evaluated at the footprint of each fragment below.
  float h=textureLod(waveField,uv,1.6).y;
  float impact=textureLod(wakeMap,waterContact(p,p),0.).b;
  vec2 wall=min(p-waterRim.xy,waterRim.zw-p);
  float margin=min(wall.x,wall.y);
  float gain=position.y>-.08?waterBathGain:irisTank(waterRim)?waterIrisGain:1.;
  float rise=smoothstep(.0,.13,margin)*(h*gain+impact);
  surfacePoint=position+vec3(0.,rise+.0021*exp(-136.*max(0.,margin)),0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(surfacePoint,1.);
}
`,rs=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
#include <waves>
#include <contact>
#include <transport>
uniform highp sampler2D irisPane;
#include <iris>
#include <scatter>
uniform vec3 cameraPosition,waterSunDirection;
uniform mat4 waterReflectVP,waterRefractVP,waterReflectInv,waterRefractInv;
uniform sampler2D waveField,shortField,wakeMap,wetReflection,wetRefraction;
uniform highp sampler2D wetReflectDepth,wetRefractDepth;
uniform sampler2DShadow wetShadow,wetMobileDepth;
uniform mat4 wetSolarVP,wetMobileVP;
uniform vec2 wetShadowStep;
uniform bool hasWetReflection,hasWetRefraction,hasWetShadow,hasWetMobile,wetTorch;
uniform vec4 waterRim;
uniform float waterBottom,waterTop;
in vec3 surfacePoint;
out vec4 fragColor;

vec2 wetUV(vec4 clip) { return .5+.5*clip.xy/max(.00001,clip.w); }
vec3 restored(mat4 inv,vec2 uv,float depth) {
  vec4 q=inv*vec4(uv*2.-1.,depth*2.-1.,1.);
  return q.xyz/max(.000001,q.w);
}
vec2 boundedUV(vec2 base,vec2 uv) {
  // Compress the last few percent of the overscan instead of smearing
  // the last available texel across a broad patch of water.
  vec2 delta=uv-base;
  vec2 toEdge=mix(base,1.-base,step(vec2(0.),delta));
  vec2 allowed=max(vec2(.0001),toEdge-.002);
  vec2 amount=abs(delta)/allowed;
  vec2 extra=max(vec2(0.),amount-.79);
  vec2 bend=min(amount,.79)+extra/(1.+extra/.21);
  return base+sign(delta)*allowed*bend;
}

float poolShadow(vec3 at) {
  if(!hasWetShadow) return 1.;
  vec4 h=wetSolarVP*vec4(at,1.);
  vec3 q=h.xyz/h.w;
  if(any(greaterThan(abs(q-.5),vec3(.499)))) return 1.;
  q.z-=.00009;
  vec2 e=wetShadowStep*.86;
  float light=.25*(texture(wetShadow,q+vec3(e,0.))+
              texture(wetShadow,q-vec3(e,0.))+
              texture(wetShadow,q+vec3(e.x,-e.y,0.))+
              texture(wetShadow,q+vec3(-e.x,e.y,0.)));
  if(hasWetMobile && !irisTank(waterRim) && light>.001) {
    vec3 m=(wetMobileVP*vec4(at+.013*poolUp+.012*waterSunDirection,1.)).xyz;
    if(all(lessThan(abs(m-.5),vec3(.497))))light*=textureLod(wetMobileDepth,m,0.);
  }
  return light;
}

// Given a ray from the surface into the pool, intersect its five solid
// sides. This is also the exact Beer path when looking at an empty tile.
float tankLimit(vec3 p,vec3 ray) {
  vec2 toEdge=mix(waterRim.xy,waterRim.zw,step(vec2(0.),ray.xz))-p.xz;
  vec2 sides=abs(toEdge)/max(vec2(.00001),abs(ray.xz));
  return max(.001,min(min(sides.x,sides.y),(p.y-waterBottom)/max(.001,-ray.y)));
}
vec3 wetTravel(vec3 color,vec3 p,vec3 ray,float path) {
  vec3 incident=poolTransport(color,path,waterRim);
  if(hasWetShadow) {
    incident+=poolShaft(p,ray,path,waterRim,waterTop,waterSunDirection,
                        wetSolarVP,wetShadow,poolShaftPhase());
  }
  return incident;
}

// The depth of the planar capture determines the reflection parallax. An
// upright touching the water must stay fixed at its base. Distant skylights
// can move much further than the same normal shift at the foot of a ladder.
vec3 reflectedRoom(vec3 p,vec3 ray,bool below) {
  if(!hasWetReflection) return below?vec3(.081,.302,.44):vec3(.54,.87,1.24);
  vec3 anchor=vec3(p.x,waterTop,p.z);
  vec2 uv=wetUV(waterReflectVP*vec4(anchor,1.));
  float d=textureLod(wetReflectDepth,uv,0.).x;
  vec3 first=restored(waterReflectInv,uv,d);
  float distanceToScene=d>=.999998?73.:clamp(length(first-anchor),.015,73.);
  vec2 warped=boundedUV(uv,wetUV(waterReflectVP*vec4(p+ray*distanceToScene,1.)));
  float displacedDepth=textureLod(wetReflectDepth,warped,0.).x;
  vec3 shifted=restored(waterReflectInv,warped,displacedDepth);
  // One correction for the silhouette of a near post over a distant wall.
  float revised=displacedDepth>=.999998?73.:clamp(length(shifted-p),.015,73.);
  float travel=mix(distanceToScene,revised,.68);
  warped=boundedUV(uv,wetUV(waterReflectVP*vec4(p+ray*travel,1.)));
  // Filter skylight bars crossing the footprint of a tilted wave. Limit
  // the radius where a depth edge separates a float and its background.
  vec2 dims=vec2(textureSize(wetReflection,0));
  float span=max(length(dFdx(warped)*dims),length(dFdy(warped)*dims));
  float lod=clamp(log2(max(1.,.72*span)),0.,2.15);
  vec3 incident=textureLod(wetReflection,warped,lod).rgb;
  if(irisTank(waterRim) && !below) {
    // The thin leading gets lost in a second resampling of the mirror.
    // Intersect the actual glass plane; keep hanging ribs, rosettes and
    // statuary in front by testing the captured depth at the texel centre.
    vec2 glass=p.xz+ray.xz*((11.36-p.y)/max(.29,ray.y));
    vec2 pane=(glass-vec2(12.1,-52.9))/16.8;
    vec2 dx=dFdx(pane),dy=dFdy(pane);
    vec2 border=abs(pane-.5);
    float aperture=1.-smoothstep(.497,.500,max(border.x,border.y));
    if(aperture>0.) {
      vec2 texel=(floor(warped*dims)+.5)/dims;
      float depth=textureLod(wetReflectDepth,texel,0.).x;
      float y=restored(waterReflectInv,texel,depth).y;
      float uncovered=1.-smoothstep(.006,.026,abs(11.36-y));
      vec3 luminous=textureGrad(irisPane,pane,dx*.81,dy*.81).rgb;
      // Recover bright daylight in the clear coloured cells. The dark
      // lead strips receive only the ordinary room reflection.
      float clear=smoothstep(.014,.092,dot(luminous,vec3(.213,.715,.072)));
      incident+=luminous*(11.2*clear*uncovered*aperture);
    }
  }
  if(below) {
    float path=min(tankLimit(p,ray),travel);
    incident=wetTravel(incident,p,ray,path);
  }
  return incident;
}

// Perspective-correct screen trace against the offscreen opaque capture.
// clip.w is view depth. The last row of inverse VP recovers scene 1/w
// including asymmetric and overscanned projections.
float gapAt(vec4 clip,vec2 base) {
  vec2 uv=boundedUV(base,wetUV(clip));
  float z=textureLod(wetRefractDepth,uv,0.).r;
  vec4 h=waterRefractInv*vec4(uv*2.-1.,z*2.-1.,1.);
  return 1./max(.000001,h.w)-clip.w;
}
vec4 poolCandidate(vec4 clip,vec2 base,vec3 expected,float distanceAlongRay) {
  vec2 uv=boundedUV(base,wetUV(clip));
  float z=textureLod(wetRefractDepth,uv,0.).x;
  vec3 hit=restored(waterRefractInv,uv,z);
  return vec4(uv,distanceAlongRay,length(hit-expected));
}

// Looking across the water from the deck, the six observation windows can
// themselves be mirrors. The wet capture has no geometry behind the glass.
// Follow the internally reflected ray back into that capture, reserving
// the narrow transmission cone for the low radiance of the dry gallery.
vec3 eastWindow(vec3 hit,vec3 ray,vec2 base) {
  vec3 reflected=vec3(-ray.x,ray.yz);
  float leg=tankLimit(hit,reflected);
  vec3 target=hit+reflected*leg;
  vec2 uv=boundedUV(base,wetUV(waterRefractVP*vec4(target,1.)));
  vec3 tiles=poolTransport(textureLod(wetRefraction,uv,0.).rgb,leg,waterRim);
  float fres=poolFresnel(ray.x,poolIndex);
  return mix(vec3(.027,.073,.106),tiles,fres);
}
vec3 intoPool(vec3 p,vec3 ray) {
  float reach=tankLimit(p,ray);
  vec4 start=waterRefractVP*vec4(p,1.);
  vec4 finish=waterRefractVP*vec4(p+ray*reach,1.);
  vec2 base=wetUV(start);
  vec4 delta=finish-start;
  // Most rays reach one of the planar sides exactly. The early samples
  // find submerged floats, rails or a return inlet between here and there.
  float lo=0.,hi=1.;
  bool blocked=false;
  for(int i=1;i<=4;i++) {
    float t=.0625*float(i*i);
    vec4 clip=start+t*delta;
    float gap=gapAt(clip,base);
    if(gap<-.014) { hi=t; blocked=true; break; }
    lo=t;
  }
  vec2 uv=boundedUV(base,wetUV(finish));
  float path=reach;
  if(blocked) {
    for(int i=0;i<4;i++) {
      float mid=(lo+hi)*.5;
      if(gapAt(start+mid*delta,base)<-.006)hi=mid;
      else lo=mid;
    }
    // Both sides of a depth edge can miss the physical ray entirely.
    // Compare their world-space residuals and allow a clear floor/wall
    // intersection to win, so a thin rung cannot drag the tiles with it.
    vec4 a=poolCandidate(start+lo*delta,base,p+(lo*reach)*ray,lo*reach);
    vec4 b=poolCandidate(start+hi*delta,base,p+(hi*reach)*ray,hi*reach);
    vec4 hit=a.w<b.w?a:b;
    if(hit.w>.075) {
      vec4 endHit=poolCandidate(finish,base,p+reach*ray,reach);
      if(endHit.w<hit.w) hit=endHit;
    }
    uv=hit.xy;
    path=mix(hit.z,reach,smoothstep(.07,.34,hit.w));
  }
  vec3 hit=p+path*ray;
  vec3 color=textureLod(wetRefraction,uv,0.).rgb;
  if(abs(hit.x-5.)<.003 && hit.y<-.47 && hit.y> -2.35 && hit.z< -69. && hit.z> -87.) {
    if(textureLod(wetRefractDepth,uv,0.).x>=.999998)color=eastWindow(hit,ray,base);
  }
  return wetTravel(color,p,ray,path);
}

// Only the cone of directions below the critical angle sees air from
// underwater. The rest of the interface is a mirror of the illuminated tank.
vec3 intoAir(vec3 p,vec3 ray) {
  vec2 uv=wetUV(waterRefractVP*vec4(p,1.));
  float d=textureLod(wetRefractDepth,uv,0.).x;
  float reach=clamp(length(restored(waterRefractInv,uv,d)-p),.02,60.);
  vec2 bent=boundedUV(uv,wetUV(waterRefractVP*vec4(p+ray*reach,1.)));
  return textureLod(wetRefraction,bent,0.).rgb;
}

float glint(vec3 n,vec3 v,vec3 l,float variation,float source) {
  vec3 h=normalize(v+l);
  float nl=max(0.,dot(n,l));
  float nv=max(.025,dot(n,v));
  float nh=max(0.,dot(n,h));
  // Integrate unresolved slope variance and the finite solar disc into
  // the visible glints. A bounded peak protects HDR bloom at grazing views.
  float a2=source+min(.006,1.31*variation);
  float d=1.-nh*nh*(1.-a2);
  float density=a2/max(1.e-9,d*d);
  float distribution=nl*density*.5/max(.0001,nl*sqrt(nv*nv+a2)+nv*sqrt(nl*nl+a2));
  float fres=poolFresnel(dot(h,v),1./poolIndex);
  return min(26.,fres*distribution);
}
vec3 sparkle(vec3 p,vec3 n,vec3 v,float variation,float vis) {
  vec3 power=irisTank(waterRim)?irisPower*irisTint(p):poolDayBeam;
  return power*vis*glint(n,v,waterSunDirection,variation,.000084);
}
vec3 lampReflection(vec3 p,vec3 n,vec3 v,float variation) {
  vec3 delta=torchPosition-p;
  float d2=max(.01,dot(delta,delta));
  // The lens subtends a larger angle as it approaches the water. Read
  // the actual reflector pattern and compare against toy and rail depth.
  vec4 h=torchVP*vec4(p+.003*n,1.);
  vec3 incident=beam(h)*((.67+h.w*h.w)/(.67+d2));
  return incident*.31831*glint(n,v,delta*inversesqrt(d2),variation,.00014+.000368/d2);
}

// Millimetre air pockets have a bright rim and a tiny solar highlight.
// Resolve them only when close enough. The broad scattering lobe persists
// when discrete bubbles are smaller than the screen pixel.
vec2 bubbles(vec2 p,float width) {
  vec3 hash=fract(floor(p).xyx*vec3(.1031,.103,.0973));
  hash+=dot(hash,hash.yzx+33.33);
  vec3 rnd=fract((hash.xxy+hash.yzz)*hash.zyx);
  vec2 q=fract(p)-.5-(rnd.xy-.5)*.406;
  float radius=.083+.201*rnd.z*rnd.z;
  float d=length(q);
  float aa=clamp(width*.61,.025,.32);
  float body=1.-smoothstep(radius-aa,radius+aa,d);
  float shell=body*smoothstep(radius*.57-aa,radius*.57+aa,d);
  float spot=length(q-radius*.68*waterSunDirection.xz);
  float gleam=1.-smoothstep(.01,.059+aa,spot);
  return vec2(shell*.66-body*.14,gleam*body)*(1.-smoothstep(.21,.76,width));
}

void main() {
  vec3 p=surfacePoint;
  vec3 v=normalize(cameraPosition-p);
  bool below=cameraPosition.y<waterTop;
  vec2 uv=waterCoordinates(p.xz,waterTime);
  vec4 low=texture(waveField,uv);
  vec4 high=texture(shortField,waterCapillaryUV(uv));
  bool iris=irisTank(waterRim);
  float detail=iris?waterIrisDetail:1.;
  vec3 field=waterCombine(low.xyz,high.xyz*detail);
  vec4 wake=texture(wakeMap,waterContact(p.xz,p.xz));
  float footprint=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
  float agitation=waterTop>-.08?waterBathGain:iris?waterIrisGain:1.;
  vec2 toLow=p.xz-waterRim.xy, toHigh=waterRim.zw-p.xz;
  vec2 wall=min(toLow,toHigh);
  float margin=min(wall.x,wall.y);
  vec2 bend=(exp(-max(toHigh,vec2(0.))*136.)-exp(-max(toLow,vec2(0.))*136.))*.28;
  vec2 slope=(waterGradient(p.xz,waterTime,field.xz)*agitation+wake.rg)*smoothstep(.0,.071,margin)+bend;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y))*(below?-1.:1.);
  n=normalize(n+v*max(.0,.015-dot(n,v)));
  float variance=max(0.,low.w-dot(low.xz,low.xz))+.1156*detail*detail*max(0.,high.w-dot(high.xz,high.xz));
  variance*=agitation*agitation;
  variance+=.11*(dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n)));
  float eta=below?poolIndex:1./poolIndex;
  float fres=poolFresnel(dot(n,v),eta);
  vec3 r=reflect(-v,n);
  r.y=below?min(-.0001,r.y):max(.0001,r.y);
  vec3 reflection=reflectedRoom(p,normalize(r),below);
  vec3 transmitted=vec3(.126,.45,.61);
  if(fres<.99999 && hasWetRefraction) {
    vec3 tr=refract(-v,n,eta);
    transmitted=below?intoAir(p,tr):intoPool(p,tr);
    // The lantern is attenuated as irradiance at entry. Convert the wet
    // radiance back into the dry viewing cone, conserving L / n².
    if(iris)transmitted*=eta*eta;
  }
  float contact=clamp(1.+min(0.,wake.a),.31,1.);
  vec3 radiance=mix(transmitted*contact,reflection,fres);
  if(below) {
    vec2 span=poolInterval(cameraPosition,p,waterRim,waterTop,waterBottom);
    float path=length(p-cameraPosition)*max(0.,span.y-span.x);
    radiance=wetTravel(radiance,mix(cameraPosition,p,span.x),-v,path);
  } else {
    float vis=poolShadow(p);
    radiance+=sparkle(p,n,v,variance,vis);
    if(wetTorch&&torchPower>0.)radiance+=lampReflection(p,n,v,variance);
    // Entrained air in the impact band breaks into sparse, moving bubbles.
    if(wake.a>.003) {
      vec3 churn=textureLod(waveField,uv*8.15+field.xz,1.).xyz;
      float film=.47+.33*clamp(22.*churn.x+6.*churn.z,-1.,1.);
      float air=clamp(wake.a*film,0.,.81);
      vec3 foam=vec3(.28,.39,.45)+vec3(1.42,1.12,.792)*vis;
      if(footprint<.023) {
        vec2 q=p.xz+.16*field.xz+.047*churn.xz;
        if(p.x<13.&&p.z< -60.) q.x+=.216*waterTime;
        if(p.x>13.&&p.z> -74.) q.y+=.171*waterTime;
        vec2 micro=bubbles(q*33.,footprint*33.);
        micro+=bubbles(mat2(.8,.6,-.6,.8)*q*62.,footprint*62.);
        air=clamp(air+.66*micro.x*smoothstep(.018,.21,wake.a),0.,.94);
        foam+=vec3(3.2,2.4,1.9)*micro.y*vis;
      }
      radiance=mix(radiance,foam,air);
    }
  }
  fragColor=vec4(clamp(radiance,vec3(0.),vec3(4096.)),1.);
}
`,is=mo+Ao+No+Ji,Rt=e=>e.replace("#include <waves>",mo).replace("#include <iris>",jt).replace("#include <transport>",Ao).replace("#include <scatter>",No).replace("#include <contact>",Qi),Eo=[[-11,-90,5,-64,-.13,-2.72,.094],[16,-82,25,-70,-.13,-.38,.078],[-4,-57.8,-1,-55,-.03,-.125,.039],[15.5,-51.5,25.5,-37.5,-.13,-1.55,.077]],ss=[[-10.79,-87.5],[-10.79,-66.5],[4.79,-81],[4.79,-66.5]],cs=[[20.5,-51.452,-Math.PI/2],[20.5,-37.548,Math.PI/2],[15.548,-44.5,0],[25.452,-44.5,Math.PI]],Qn=320,ls=18,Vo={depthTest:!1,depthWrite:!1,side:Re,blending:bn,blendSrc:St,blendDst:St,blendEquation:ja,forceSinglePass:!0};function Jt(e,t,n=1){const s=new it(e,e,{count:n,type:uo,depthBuffer:!1,minFilter:Vt,magFilter:ge});for(const o of s.textures)o.generateMipmaps=!0,t&&(o.wrapS=o.wrapT=At);return s}function Bo(e,t,n){const s=new Et(t,t,e,e).translate(n,n,0),o=new kn;return o.setAttribute("position",s.attributes.position),o.setIndex(s.index),o}function pn(e,t){const n=new te(e,t);return n.frustumCulled=!1,n}function ds(e,[t,n,s,o,r,a,l]){const c=s-t,i=o-n,d=new Et(c,i,Math.ceil(c/l),Math.ceil(i/l));d.rotateX(-Math.PI*.5),d.translate((s+t)*.5,r,(n+o)*.5),d.deleteAttribute("normal"),d.deleteAttribute("uv"),d.computeBoundingSphere(),d.computeBoundingBox(),d.boundingBox.expandByScalar(.036),d.boundingSphere.radius+=.03;const f=Q(Rt(as),pe+Rt(rs),{...e,waterRim:h(new ue(t,n,s,o)),waterBottom:h(a),waterTop:h(r)},{side:Re}),p=new te(d,f);return p.name=r>-.08?"Pédiluve":n>-58?"Bassin des Iris":t>0?"Pataugeoire":"Bassin de natation",p}function fs(){const e=Bo(1,2,0);function t(u){const v=new Tt(new Float32Array(Qn*4),4);return v.setUsage(Ia),e.setAttribute(u,v),v}const n=t("contactShape"),s=t("contactState"),o=t("contactMotion"),r=pn(e,Q(Rt(ns),os,{},Vo)),a=[];function l(u,v,m,g,x=1.3){Eo.some(([y,b,P,z])=>u>=y&&u<=P&&m>=b&&m<=z)&&(a.length===ls&&a.shift(),a.push({x:u,z:m,time:g,strength:sn.clamp(x*.61,.35,1.34)}))}let c=0;function i(u,v,m,g,x,y,b,P,z,k){c>=Qn||m<=0||g<=0||(n.setXYZW(c,u,v,m,g),s.setXYZW(c,Math.cos(x),Math.sin(x),y,k),o.setXYZW(c,b,P,z,c*2.39996323),c++)}function d(u){for(const v of[15.728,25.272])for(const m of[-49.8,-49.2])i(v,m,.024,.024,0,0,1,u,.21,.53);for(const[v,m,g]of cs){const x=.86+.13*Math.cos(.64*u+v-m);i(v,m,.019,.019,g,0,6,u,x,3.86)}}function f(u,v){const m=ln(u),g=ln(u-.36),x=m>g&&m<.2?0:m*.77+g*.23,y=1.54+.07*m;for(const[b,P]of ss)for(const z of[-.265,.265])i(b,P+z,.021,.021,0,0,1,u,.46,.54);i(21.7,-78.9,.273,.273,0,0,1,u,.63,.54),i(21.7,-78.9,y,y,0,0,2,u,x,1.41),i(2.45,-88.08,.487,.351,Math.PI,0,3,u,1,1.24),i(19.2,-71.85,.329,.222,Math.PI*.5,0,3,u,.78,1.12);for(const[b,P]of v.entries()){if(!P.visible||!P.userData.toyContact)continue;const{x:z,z:k}=P.position,{rx:T,rz:M,hole:S=0,ox:A=0,oz:N=0}=P.userData.toyContact,q=P.rotation.y,E=Math.cos(q),U=Math.sin(q),I=.48+.22*Math.sin(u*.94+b)+.28*Math.min(1,T+M);i(z+E*A+U*N,k-U*A+E*N,T,M,q,S,0,u,I,.64)}for(const b of[-1,1]){const P=b<0?(u+.27)%4.66:(u+2.12)%7.03;P>=0&&P<2.3&&i(-2.5+b*1.443,-57.108,.01,.01,0,0,5,P,.18,P*1.1+.433)}}function p(u,v,m){c=0,m?d(u):f(u,v);for(const g of a){if((g.x>13&&g.z>-58)!==m)continue;const x=u-g.time;x>=0&&x<2.8&&i(g.x,g.z,.01,.01,0,0,4,x,g.strength,x*1.1+.433)}e.instanceCount=c;for(const g of[n,s,o])g.needsUpdate=!0}return{mesh:r,step:l,update:p}}function eo(e={},t=[0,1,2,3]){const n=new fe,s=Jt(256,!0,2),o=Jt(640,!0),r=Jt(896,!1),a=h(!1),l={waterTime:h(0),poolFlux:h(o.texture),irisProjection:a},c=h(new L(-.873,.29,-.405).normalize()),i={...l,waterSunDirection:c,torchPower:e.torchPower??h(0),torchPosition:e.torchPosition??h(new L),torchVP:e.torchVP??h(new O),torchDepth:e.torchDepth??h(null),opticsTable:e.opticsTable??h(null),waveField:h(s.texture),shortField:h(s.textures[1]),wakeMap:h(r.texture),wetReflection:h(null),wetRefraction:h(null),wetReflectDepth:h(null),wetRefractDepth:h(null),waterReflectVP:h(new O),waterReflectInv:h(new O),waterRefractVP:h(new O),waterRefractInv:h(new O),hasWetReflection:h(!1),hasWetRefraction:h(!1),wetTorch:h(!1),wetShadow:h(null),wetSolarVP:h(new O),wetShadowStep:h(new st),hasWetShadow:h(!1),irisPane:h(null),hasWetMobile:h(!1),wetMobileDepth:h(null),wetMobileVP:h(new O)},d={wetReflection:h(null),wetReflectDepth:h(null),waterReflectVP:h(new O),waterReflectInv:h(new O)};for(const M of t)n.add(ds(M===2?{...i,...d}:i,Eo[M]));const f=new fo,p=new Se;p.setAttribute("position",new rt([-1,-1,0,3,-1,0,-1,3,0],3));const u=pn(p,Q(Bt,Ja,{waterTime:l.waterTime,irisProjection:a},{depthTest:!1,depthWrite:!1})),v=176,m=Bo(v,1,.5);m.instanceCount=4;const g=h(o.width),x=pn(m,Q(Rt(es),ts,{waveField:i.waveField,shortField:i.shortField,waterSunDirection:c,fluxPixels:g,fluxSegments:h(v),irisProjection:a},Vo)),y=fs();let b=[];function P({reflection:M,refraction:S,reflectVP:A,refractVP:N,invRefractVP:q,sun:E,shadowMap:U,sunMatrix:I,shadowStep:R,settings:j,toys:w,irisPane:F,mobileDepth:B,mobileSun:V,rinseTarget:W=M,rinseVP:J=A}){w&&(b=w),E&&c.value.copy(E).normalize(),i.hasWetShadow.value=!!(U&&I),i.wetShadow.value=U??null,i.irisPane.value=F??null,i.hasWetMobile.value=!!(B&&V),i.wetMobileDepth.value=B??U??null,V&&i.wetMobileVP.value.copy(V),I&&i.wetSolarVP.value.copy(I),R&&i.wetShadowStep.value.copy(R),i.hasWetReflection.value=!!(M?.texture&&M.depthTexture&&A),i.hasWetRefraction.value=!!(S?.texture&&S.depthTexture&&N),i.wetReflection.value=M?.texture??null,i.wetReflectDepth.value=M?.depthTexture??null,i.wetRefraction.value=S?.texture??null,i.wetRefractDepth.value=S?.depthTexture??null,A&&(i.waterReflectVP.value.copy(A),i.waterReflectInv.value.copy(A).invert()),d.wetReflection.value=W?.texture??null,d.wetReflectDepth.value=W?.depthTexture??null,J&&(d.waterReflectVP.value.copy(J),d.waterReflectInv.value.copy(J).invert()),N&&(i.waterRefractVP.value.copy(N),q?i.waterRefractInv.value.copy(q):i.waterRefractInv.value.copy(N).invert()),i.wetTorch.value=!!j?.torch}const z=new at;function k(M,S,A,N={}){l.waterTime.value=S,a.value=c.value.y>.72,m.instanceCount=a.value?2:4;const q=N.quality==="low",E=N.quality==="ultra",U=q?384:E?896:640,I=q?640:E?1152:896;U!==o.width&&(o.setSize(U,U),r.setSize(I,I),g.value=U),y.update(S,b,a.value);const R=M.getRenderTarget(),j=M.getActiveCubeFace(),w=M.getActiveMipmapLevel(),F=M.autoClear,B=M.getClearAlpha();M.getClearColor(z);try{M.autoClear=!1,M.setClearColor(0,0),M.setRenderTarget(s),M.render(u,f),M.setRenderTarget(o),M.clear(!0,!1,!1),M.render(x,f),M.setRenderTarget(r),M.clear(!0,!1,!1),M.render(y.mesh,f)}finally{M.setRenderTarget(R,j,w),M.setClearColor(z,B),M.autoClear=F}}function T(){for(const M of[u,x,y.mesh,...n.children])M.geometry.dispose(),M.material.dispose();for(const M of[s,o,r])M.dispose();n.clear(),b=[]}return{scene:n,update:k,bind:P,uniforms:l,dispose:T,step:y.step}}const to=`precision highp float;
precision highp int;
uniform highp sampler2D actors;
uniform float time;
uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,normal;
in vec4 tint,finish,flags;
in vec4 parkLight;
in vec2 uv,extent;
in vec2 atlasUV;
out vec3 transferUV;
out vec3 world,norm,rest;
out vec2 st;
out vec4 dye;
out vec4 terrace;
flat out vec4 details;
flat out vec4 spec;
void main(){
  vec3 p=position,N=normal;
  int row=int(flags.r*255.+.5);
  if(row>0){
    mat4 motion=mat4(texelFetch(actors,ivec2(0,row),0),texelFetch(actors,ivec2(1,row),0),
                     texelFetch(actors,ivec2(2,row),0),texelFetch(actors,ivec2(3,row),0));
    p=(motion*vec4(p,1.)).xyz;
    mat3 M=mat3(motion);
    N=mat3(cross(M[1],M[2]),cross(M[2],M[0]),cross(M[0],M[1]))*N;
  }
  // Long threads break up as they fall. Keep their attachment at the
  // shower plate, curtain lip and the foot of the flume stationary.
  if(int(finish.z*255.+.5)==19){
    if(p.z> -55.){
      float fall=clamp((1.85-p.y)*.54,0.,1.);
      float jet=floor(uv.x/.047+.01);
      float t=uv.y*8.83-time*36.2;
      p.xz+=fall*fall*vec2(.0071*sin(t+jet*2.83),.0112*cos(t*.76-jet));
    }else if(p.x>19.87&&p.z< -75.){
      vec2 radial=p.xz-vec2(21.7,-78.9);
      float down=clamp((1.834-p.y)*.505,0.,1.);
      float f=sin(dot(radial,vec2(23.7,14.2))+down*19.-time*32.);
      p.xz+=radial*(.016*f+.011*cos(uv.x*38.+down*14.-time*22.))*down;
    }else{
      p.y+=.003*sin(uv.y*8.56-time*14.+sin(uv.x*18.))+.0021*cos(uv.y*28.-time*39.+uv.x*10.);
      if(p.x<12.&&p.y>3.){
        float bank=uv.x/.35-1.;
        float current=uv.y-time*2.9;
        p.y-=.016*bank*bank;
        p.y+=.0041*sin(current*14.+bank*bank*4.43)+.0042*bank*cos(uv.y*6.28-time*8.);
        p.z+=.0067*sin(current*7.361+bank*.89);
      }
    }
  }
  world=p;
  rest=position;
  norm=normalize(N+vec3(1e-20));
  vec4 v=viewMatrix*vec4(p,1.);
  st=uv;
  transferUV=vec3(atlasUV,flags.a);
  terrace=vec4(2.*parkLight.rgb*parkLight.rgb,parkLight.a);
  dye=vec4(tint.rgb*tint.rgb,tint.a);
  details=vec4(extent*.001,16.*flags.g,flags.b);
  spec=vec4(finish.rg,round(finish.b*255.),finish.a*.255);
  gl_Position=projectionMatrix*v;
}
`,us=`in vec3 world,norm,rest;
in vec2 st;
in vec3 transferUV;
in vec4 dye;
in vec4 terrace;
flat in vec4 details;
flat in vec4 spec;
out vec4 result;
uniform sampler2D art,normalMap;
uniform bool mapped,hasNormal;
uniform float cut,shadowPhase,indirect,environmentGain;
uniform vec3 cameraPosition;
uniform mat4 viewMatrix;
uniform vec2 sprayPixel;
uniform sampler2DShadow mobileDepth;
uniform mat4 mobileSun;
uniform vec2 shadowStep,mobileStep;
uniform int clipSign;
uniform float planeY;
uniform float floorGain;
uniform sampler2D floorMirror;
uniform mat4 floorVP;
uniform highp sampler2D irisPane;
#include <iris>
#include <pool>
#include <finish>
#include <lighting>
#include <torch>
#include <spray>

const float PI=3.14159265;
float solar(vec3 P,vec3 N){
  if(irisRoom(P)){
    vec3 q=(sunMatrix*vec4(P+.0058*N+.0061*irisSun,1.)).xyz;
    vec2 shift=shadowStep*1.12;
    return .2*(texture(shadowMap,q)+texture(shadowMap,q+vec3(shift,0.))+
      texture(shadowMap,q-vec3(shift,0.))+texture(shadowMap,q+vec3(shift.x,-shift.y,0.))+
      texture(shadowMap,q-vec3(shift.x,-shift.y,0.)));
  }
  vec3 v=P+N*(.0075+.008*(1.-abs(dot(N,sun))))+.008*sun;
  vec3 q=(sunMatrix*vec4(v,1.)).xyz;
  float radius=max(abs(q.x-.5),abs(q.y-.5));
  float remote=terrace.a>0.?sat((terrace.a*255.-1.)/254.):1.;
  if(radius>.498||q.z<0.||q.z>1.)return remote;
  float phase=samplePhase(gl_FragCoord.xy,int(shadowPhase))*6.283;
  vec2 axis=vec2(cos(phase),sin(phase))*1.13;
  float vis=texture(shadowMap,q)*.20;
  for(int j=0;j<5;j++){
    vis+=.16*texture(shadowMap,q+vec3(shadowStep*axis,0.));
    axis=mat2(.309,.951,-.951,.309)*axis;
  }
  vec3 d=(mobileSun*vec4(v+N*.012+sun*.013,1.)).xyz;
  if(max(abs(d.x-.5),abs(d.y-.5))<.496&&vis>.001){
    float z=texture(mobileDepth,d)*.4;
    z+=.2*texture(mobileDepth,d+vec3(mobileStep*vec2(.92,.44),0.));
    z+=.2*texture(mobileDepth,d+vec3(mobileStep*vec2(-.88,.5),0.));
    z+=.2*texture(mobileDepth,d+vec3(mobileStep*vec2(-.04,-.94),0.));
    vis*=z;
  }
  return mix(vis,remote,smoothstep(.467,.498,radius));
}
float fifth(float a){float b=a*a;return a*b*b;}
// Find the point where a ray from the handheld light enters a level
// interface. The horizontal distance is the sum of its dry and wet runs.
// Solve for tan(theta_air) so the spot on the floor stays beneath the
// refracted cone, even when the beam is almost parallel to the pool.
vec3 lampInWater(vec3 p,float top,vec4 rim,out vec3 L){
  vec3 delta=torchPosition-p;
  float height=max(.003,torchPosition.y-top),depth=top-p.y;
  float span=length(delta.xz);
  vec2 toward=delta.xz/max(.00001,span);
  const float n2=poolIndex*poolIndex;
  float slope=span/(height+depth/poolIndex);
  for(int j=0;j<3;j++){
    float k=inversesqrt(n2+(n2-1.)*slope*slope);
    slope+=(span-slope*(height+depth*k))/(height+depth*n2*k*k*k);
  }
  vec3 dry=normalize(vec3(toward.x*slope,1.,toward.y*slope));
  L=-refract(-dry,poolUp,1./poolIndex);
  float immersed=depth/L.y;
  vec3 at=p+L*immersed;
  float aperture=smoothstep(-.018,.027,poolMargin(at.xz,rim));
  if(aperture<=0.)return vec3(0.);
  float dryLength=height/dry.y,total=dryLength+immersed;
  vec3 flux=directHandLight(at,poolUp,dry,dryLength);
  float falloff=(.67+dryLength*dryLength)/(.67+total*total);
  return flux*exp(-poolAbsorption(rim)*immersed)*(aperture*poolEnergy(dry,L)*falloff);
}
vec3 specular(vec3 F0,float rough,vec3 N,vec3 V,vec3 L){
  float nl=sat(dot(N,L)),nv=max(.012,dot(N,V));
  if(nl<=0.)return vec3(0.);
  vec3 H=normalize(V+L);
  float nh=sat(dot(N,H)),vh=sat(dot(V,H));
  float a=rough*rough,a2=max(.000027,a*a);
  float f=(nh*a2-nh)*nh+1.;
  float D=a2/(PI*f*f);
  float mask=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  return nl*D*mask*(F0+(1.-F0)*fifth(1.-vh));
}
void main(){
  vec3 P=world;
  vec3 dx=dFdx(P),dy=dFdy(P);
  vec2 du=dFdx(st),dv=dFdy(st);
  // The garden and the ruined grounds have different horizons. When
  // looking from the old building, only the opening in the plant room
  // can see this wing. Preserve the view through its high windows.
  if(cameraPosition.z> -31.48){
    if(P.z> -31.6)discard;
    float u=(cameraPosition.z+31.5)/(cameraPosition.z-P.z);
    vec2 inset=mix(cameraPosition.xy,P.xy,u)-vec2(-2.885,1.175);
    if(any(greaterThan(abs(inset),vec2(.749,1.20))))discard;
  }
  vec4 rim; float top,bottom;
  poolVolume(P,rim,top,bottom);
  // The deep pool, marble bath and shallow foot rinse can all be in
  // view at once. Their transmission views share a camera but clip
  // against the local water line, ten centimetres higher at the rinse.
  float plane=planeY<0.?top:planeY;
  if(clipSign!=0&&float(clipSign)*(P.y-plane)<-.003)discard;
  bool submerged=P.y<top&&poolMargin(P.xz,rim)>-.018&&P.y>=bottom-.036;
  if(clipSign<0&&!submerged&&P.y<plane-.002)discard;
  vec4 texel=mapped?textureGrad(art,st,du,dv):vec4(1.);
  if(texel.a<cut)discard;
  vec3 G=normalize(norm);
  if(!gl_FrontFacing)G=-G;
  vec3 N=G;
  vec3 base=texel.rgb*dye.rgb;
  float alpha=texel.a*dye.a;
  vec3 toEye=cameraPosition-P;
  float distanceToEye=length(toEye);
  vec3 V=toEye/max(distanceToEye,.00001);
  float rough=spec.r,metal=spec.g;
  int kind=int(spec.b+.5);
  if(kind==31){
    float grain=texture(noiseMap,st*4.51).g;
    vec3 raised=pow(max(vec3(.0001),base),vec3(1.047));
    float lead=1.-smoothstep(.007,.05,luminance(raised));
    vec3 lightGlass=raised*(3.74+.53*grain+.62*(1.-distance(st,vec2(.5))));
    result=vec4(mix(lightGlass,vec3(.018,.014,.011)+grain*.022,lead),1.);
    return;
  }
  surface(base,rough,N,G,kind,spec.w,dx,dy,du,dv,distanceToEye);
  float foam=0.,body=0.,cover=1.;
  if(kind==19)streamSurface(P,G,N,rough,foam,body,cover);
  bool atrium=irisRoom(P);
  vec3 axis=atrium?irisSun:sun;
  vec3 L=axis,entry=P,atten=vec3(1.);
  if(submerged)L=waterSun(P,axis,entry,atten);
  float vis=solar(entry,submerged?poolUp:G);
  vec3 direct=(atrium?irisPower*irisTint(entry):poolDayBeam)*atten*vis;
  bool behind=P.y<-.264&&P.x>5.04&&P.x<9.43&&P.z< -67.7&&P.z> -88.3;
  if(behind){
    float path=(P.x-5.)/max(.001,-sun.x);
    vec3 landing=P+path*sun;
    float depth=max(.0,-.13-landing.y);
    vec3 beamEntry,filterColor;
    L=waterSun(vec3(4.989,landing.y,landing.z),sun,beamEntry,filterColor);
    float through=solar(beamEntry,poolUp);
    direct=poolBeamRGB*filterColor*vis*through*vec3(.312,.786,.864)*smoothstep(.025,.183,depth);
  }
  float nl=max(0.,dot(N,L)),nv=max(.001,dot(N,V));
  vec3 R=reflect(-V,N);
  vec3 highlight;
  vec3 tubes=localLight(P,N,R,rough,highlight);
  vec3 indirectLight=roomDiffuse(P,N,G);
  if(submerged&&!atrium)indirectLight*=mix(vec3(.56,.91,1.065),vec3(1.),exp(-1.26*(top-P.y)));
  vec3 caustic=poolCaustics(P,N,axis,vis);
  if((P.z> -54.&&!atrium)||P.y<-.27&&!submerged)caustic=vec3(0.);
  if(behind)indirectLight+=vec3(.006,.026,.037)*(.5+max(0.,-N.x));
  vec3 diffuse=max(vec3(.001),(nl*direct+caustic+tubes)/PI+indirectLight);
  if(kind==17)diffuse+=direct*max(-dot(N,L),0.)*.144;
  // Two thin, coloured membranes transmit a little of the low sun
  // through an inflatable. The dark printed areas stay opaque.
  if(kind==2){
    float back=smoothstep(-.075,.836,-dot(G,L));
    float wrap=pow(max(0.,dot(V,-L)),4.);
    diffuse+=direct*back*sqrt(max(base,vec3(0.)))*(.044+.105*wrap);
  }
  vec3 F0=mix(vec3(kind==19?.02036:kind==2?.048:.04),base,metal);
  vec3 light=direct*specular(F0,rough,N,V,L);
  if(torchPower>0.){
    vec3 reach=torchPosition-P;
    float d=length(reach);
    vec3 F=reach/max(.001,d);
    vec3 flash;
    if(submerged&&torchPosition.y>top+.003)flash=lampInWater(P,top,rim,F);
    else{
      flash=directHandLight(P,G,F,d);
      if(submerged){
        vec2 wet=poolInterval(torchPosition,P,rim,top,bottom);
        flash*=exp(-poolAbsorption(rim)*(max(0.,wet.y-wet.x)*d));
      }
    }
    diffuse+=flash*max(0.,dot(F,N))*.63+indirect*secondaryHandLight(P,N);
    light+=flash*specular(F0,max(.146,rough),N,V,F);
  }
  vec3 env=roomRadiance(P,R,rough)*mix(.59,1.,transferUV.z);
  if(floorGain>0.&&G.y>.96&&rough<.57&&abs(P.y)<.085){
    vec4 clip=floorVP*vec4(P.x,0.,P.z,1.);
    vec2 xy=clip.xy/clip.w*.5+.5;
    xy+=N.xz*.052;
    float center=max(abs(xy.x-.5),abs(xy.y-.5));
    float level=clamp(rough*rough*26.+.29,0.,6.);
    vec4 reflectedFloor=textureLod(floorMirror,xy,level);
    env=mix(env,reflectedFloor.rgb+env*(1.-reflectedFloor.a),(1.-smoothstep(.43,.5,center))*.9*floorGain);
  }
  vec2 lut=integratedGGX(nv,rough);
  vec3 fresnel=F0*lut.x+lut.y;
  vec3 reflected=(env*environmentGain+highlight)*fresnel;
  vec3 c=base*diffuse*(1.-metal)*(1.-fresnel)+light+reflected+details.z*base;
  if(kind==26||kind==27){
    c+=base*direct*(.031*sat(.4+nl)+.021*pow(1.-nv,3.));
  }
  if(kind==7||kind==8||kind==20||kind==23){
    float grazing=fifth(1.-nv);
    float opacity=kind==8?alpha:alpha*.38;
    alpha=clamp(opacity+.044+grazing*.46,0.,.85);
    vec3 foreground=light+reflected;
    if(kind==20)foreground*=.38;
    c=base*diffuse*opacity*.54+foreground/max(.037,alpha);
  }
  if(kind==19){
    vec4 sheet=fallingWater(N,distanceToEye,base,diffuse,reflected,light,foam,body,fifth(1.-nv));
    c=sheet.rgb;
    alpha=sheet.a*cover;
  }
  if(clipSign==0)c=waterPath(c,cameraPosition,P);
  result=vec4(clamp(c,vec3(0.),vec3(175.)),alpha);
}
`,ps=`precision highp float;
in vec2 st;
in vec4 dye;
flat in vec4 spec;
uniform sampler2D art;
uniform bool mapped;
uniform float cut;
out vec4 flux;
void main(){
  vec4 a=mapped?texture(art,st):vec4(1.);
  if(a.a<cut)discard;
  flux=vec4(min(dye.rgb*a.rgb*(.84-.68*spec.y),vec3(.88)),1./gl_FragCoord.w);
}
`,hs=`// Analytic residual for local fluorescent tubes, including the rectangular
// highlight of their cover in polished surfaces. Luminances in scene units.
vec3 tube(vec3 p,vec3 N,vec3 R,vec3 centre,vec3 axis,vec3 flux,float rough,out vec3 refl){
  vec3 closest=centre+axis*clamp(dot(axis,p-centre)/dot(axis,axis),-1.,1.);
  vec3 L=closest-p;
  float sq=dot(L,L);
  float scale=max(0.,dot(N,L))*max(0.,L.y)/(.12+sq);
  float size=length(axis)*.208;
  vec3 value=flux*scale*size/(.13+sq);
  float t=R.y>.001?(centre.y-p.y)/R.y:-1.;
  vec3 q=p+R*t-centre;
  q-=axis*clamp(dot(axis,q)/dot(axis,axis),-1.,1.);
  float width=.048+rough*rough*max(.1,t);
  refl=t>0.?flux*exp(-dot(q,q)/(width*width))*.05/width:vec3(0.);
  return value;
}
vec3 localLight(vec3 p,vec3 N,vec3 R,float rough,out vec3 shine){
  vec3 sum=vec3(0.);
  shine=vec3(0.);
  bool atrium=irisRoom(p);
  if(atrium||(p.x>12.2&&p.x<22.6&&p.z>=-66.99&&p.z< -57.2)){
    const vec3 lamps[14]=vec3[](
      vec3(8.445,3.055,-47.),vec3(8.445,3.055,-42.),
      vec3(32.555,3.055,-47.),vec3(32.555,3.055,-42.),
      vec3(17.31,3.055,-32.445),vec3(23.69,3.055,-32.445),
      vec3(14.4,3.55,-62.),vec3(20.5,3.55,-62.),
      vec3(12.73,2.38,-65.364),vec3(16.07,2.38,-65.364),
      vec3(17.45,2.38,-63.67),vec3(17.45,2.38,-60.33),
      vec3(18.83,2.38,-58.63),vec3(22.17,2.38,-58.63));
    for(int i=atrium?0:6;i<(atrium?6:14);i++){
      vec3 ray=lamps[i]-p;
      float d2=dot(ray,ray);
      if(d2>=34.)continue;
      float inv=inversesqrt(max(d2,.034));
      vec3 flux=vec3(1.,.559,.21)*(i==6||i==7?1.32:.29)*(1.-smoothstep(12.,34.,d2));
      sum+=flux*max(0.,dot(N,ray)*inv)/(.14+d2);
      float size=.165*inv+rough*rough*.6;
      shine+=flux*1.52*pow(max(0.,dot(R,ray)*inv),1./(.002+size*size))*(.15*inv/size);
    }
    return sum;
  }
  if(p.z> -42.){
    for(int i=0;i<4;i++){
      vec3 lamp=vec3(-2.885,vec4(2.51,1.99,2.11,2.46)[i],vec4(-33.16,-35.86,-38.45,-40.85)[i]);
      vec3 highlight;
      vec3 hue=mix(vec3(1.,.648,.291),vec3(.69,.94,1.),float(i)/3.);
      sum+=tube(p,N,R,lamp,vec3(.543,0.,0.),hue*vec4(.45,.66,1.77,2.88)[i],rough,highlight);
      shine+=highlight;
    }
  }else if(p.z> -58.) {
    for(int i=0;i<3;i++){
      float x=vec3(-7.1,-2.5,2.56)[i];
      bool bath=p.z< -49.3;
      for(int j=0;j<2;j++){
        if(bath&&j==1&&i!=1)continue;
        if(bath&&j==0&&i==1)continue;
        float z=bath?(j==1?-56.37:-52.05):(j==1?-47.48:-43.97);
        vec3 highlight;
        sum+=tube(p,N,R,vec3(x,bath&&j==1?3.11:3.31,z),vec3(.75,0.,0.),vec3(2.77,3.04,3.33),rough,highlight);
        shine+=highlight;
      }
    }
  }else if(p.x>5.24&&p.x<9.36&&p.y<-.31){
    float z=-70.5-3.*clamp(round((-p.z-70.5)/3.),0.,5.);
    sum+=tube(p,N,R,vec3(8.94,-.418,z),vec3(0.,0.,1.04),vec3(1.16,.65,.27),rough,shine);
  }
  return sum;
}

vec3 fallbackDiffuse(vec3 p,vec3 N){
  if(irisRoom(p))return vec3(.145,.116,.108)*(.89+.41*N.y);
  if(p.x>12.&&p.z> -67.)return vec3(.043,.025,.013);
  vec3 sky=vec3(.23,.358,.52);
  vec3 floorLight=vec3(.244,.213,.162);
  vec3 sideLight=vec3(.21,.282,.346);
  vec3 light=mix(sideLight,N.y>0.?sky:floorLight,abs(N.y));
  light*=.82+.24*max(0.,-N.x);
  if(p.z> -42.)return mix(vec3(.016,.020,.023),vec3(.079,.147,.162),smoothstep(32.,42.,-p.z));
  if(p.z> -58.)return light*(.25+.64*smoothstep(-1.,10.,-p.x));
  if(p.y< -.26&&p.x>5.05&&p.x<12.){
    float stair=smoothstep(-69.8,-66.,p.z)*smoothstep(8.,10.,p.x);
    return mix(vec3(.019,.087,.127)*(.67+max(-N.x,0.)),light*.72,stair);
  }
  if(p.x< -16.12||p.z< -96.13||p.x>28.05)return mix(vec3(.35,.34,.29),vec3(.81,1.15,1.66),sat(.51+N.y*.49));
  return light;
}

vec3 fallbackRadiance(vec3 p,vec3 R,float rough){
  vec3 environment=mix(vec3(.22,.26,.27),vec3(.43,.32,.217),max(0.,R.y));
  if(p.z> -42.)return environment*.14;
  if(p.z> -58.)return environment*mix(.47,3.,smoothstep(.82,.93,-R.x));
  if(p.y<-.29&&p.x>5.)return vec3(.02,.132,.16)*(.7+max(0.,-R.x));
  vec3 lo=p.x>12.?vec3(12.,-.15,-85.):vec3(-16.,-.15,-96.);
  vec3 hi=p.x>12.?vec3(28.,8.,-67.):vec3(12.,11.1,-58.);
  vec3 hit=max((lo-p)/(R+.000001),(hi-p)/(R+.000001));
  vec3 q=p+R*min(hit.x,min(hit.y,hit.z));
  vec2 panel=abs(fract(q.xz/(p.x>12.?4.5:6.333))-.5);
  float gate=1.-smoothstep(.023,.1+rough*.13,min(panel.x,panel.y));
  float window=1.-smoothstep(0.,.062+rough*.4,min(abs(q.x-(p.x>12.?28.:-16.)),abs(q.z-lo.z)));
  vec3 daylight=mix(vec3(1.55,2.31,3.13),vec3(5.,3.4,1.87),pow(max(0.,dot(R,sun)),3.));
  environment=mix(environment,daylight,window*smoothstep(.35,1.04,q.y)*(1.-gate));
  environment+=max(0.,R.y)*.45*daylight*(1.-smoothstep(1.,2.,abs(q.x+2.)));
  return environment;
}

uniform highp sampler3D angular;
uniform highp sampler2D planar,glints;
uniform vec3 fieldOrigin,fieldSize,centres[25];
uniform float fieldPitch;
uniform bool hasBakedField,hasCharts,hasCourtGI;
bool outsideRoom(vec3 p){
  if(irisRoom(p))return false;
  if(p.z> -67.&&p.x>12.&&p.x<22.56)return false;
  if(p.z> -58.)return p.x>6.04||p.x< -10.04;
  if(p.z>=-85.12&&p.z<=-67.&&p.x>12.08)return p.x>28.12;
  return p.x< -16.12||p.z< -96.13||p.x>12.1;
}
vec4 readDirection(vec3 q,int axis,float signN){
  q.xy+=vec2(signN<0.?1.:0.,float(axis))*fieldSize.xy;
  return texture(angular,q/(fieldSize*vec3(2.,3.,1.)));
}
vec3 unpackDiffuse(vec4 sampleValue){
  float ambient=sat((sampleValue.a*255.-1.)/254.);
  return 1.6*sampleValue.rgb*sampleValue.rgb*mix(ambient,1.,indirect);
}
vec3 roomDiffuse(vec3 P,vec3 N,vec3 G){
  bool court=irisRoom(P);
  if(terrace.a>0.&&outsideRoom(P)){
    // Keep a small sky floor around the isolated edge vertices in
    // foliage and the mortar joints of faraway buildings.
    vec3 fill=vec3(.039,.047,.061)*(.77+.23*N.y);
    return (fill+terrace.rgb*vec3(.86,.937,1.04))*(.36+.64*indirect);
  }
  if(!hasBakedField||outsideRoom(P)||(!hasCourtGI&&court))return fallbackDiffuse(P,N)*(.35+.65*indirect);
  vec3 bounced;
  if(hasCharts&&transferUV.x>0.){
    vec4 s=texture(planar,transferUV.xy);
    bounced=unpackDiffuse(s)*clamp(1.02-.24*length(N-G),.72,1.);
  }else{
    vec3 p=P+G*.257;
    // A one-sided guard band keeps probe interpolation within the
    // receiving space where two rooms or a slab share a thin wall.
    if(court)p=clamp(p,vec3(8.31,-1.34,-56.76),vec3(32.69,11.1,-32.26));
    else if(P.x<6.1&&P.z> -57.87){
      if(P.z> -42.1)p=clamp(p,vec3(-3.74,-.33,-41.83),vec3(-2.01,2.35,-32.14));
      else p=clamp(p,vec3(-9.57,.275,-57.58),vec3(5.45,3.28,-42.36));
    }else if(P.x>5.24&&P.y<-.31&&P.z< -67.9&&P.z> -88.){
      p=clamp(p,vec3(5.49,-2.36,-87.77),vec3(9.071,-.64,-68.23));
    }else if(P.y>=-.2)p.y=max(.271,p.y);
    vec3 q=clamp((p-fieldOrigin)/fieldPitch,vec3(0.),fieldSize-1.)+.5;
    vec3 a=N*N;
    bounced=unpackDiffuse(readDirection(q,0,N.x))*a.x+
            unpackDiffuse(readDirection(q,1,N.y))*a.y+
            unpackDiffuse(readDirection(q,2,N.z))*a.z;
    bounced*=mix(1.,transferUV.z,.87);
  }
  vec3 balance=court?vec3(.69,.664,.63):vec3(.72,.74,.777);
  if(P.z> -58.&&P.x<6.2)balance=vec3(.68,.72,.69);
  return bounced*balance;
}

// Parallax-corrected full-sphere probes in mirrored octahedral tiles.
// Each level is preintegrated with the GGX normal distribution.
vec3 lookupGlint(int id,vec3 direction,int lod){
  vec3 d=direction/max(.0001,dot(abs(direction),vec3(1.)));
  vec2 q=d.y<0.?(1.-abs(d.zx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),d.xz)):d.xz;
  float span=float(256>>lod);
  vec2 dimensions=vec2(textureSize(glints,0));
  vec2 xy=vec2(id%5,id/5)*span+vec2(0.,(256.-span)*(2.*dimensions.y/496.));
  xy+=2.+(.5+.5*q)*(span-4.);
  vec3 value=textureLod(glints,xy/dimensions,0.).rgb;
  return (exp2(value*10.)-1.)*(1./64.);
}
vec3 probe(int id,vec3 target,float lod){
  int level=min(int(lod),3);
  vec3 d=target-centres[id];
  return mix(lookupGlint(id,d,level),lookupGlint(id,d,level+1),lod-float(level));
}
vec3 roomRadiance(vec3 p,vec3 R,float rough){
  bool court=irisRoom(p);
  if(terrace.a>0.&&outsideRoom(p)){
    int id=p.z< -96.?22:p.x>12.?23:p.z> -58.?24:p.z> -77.?20:21;
    float lod=clamp(rough*5.555-.18,0.,4.);
    // The local horizon travels with the eye. Anchor the ground to
    // the terrace and use the more distant shell for the tree line.
    float reach=min(39.,(max(.012,p.y+.26))/max(.0003,-R.y));
    return probe(id,p+reach*R,lod);
  }
  if(!hasBakedField||outsideRoom(p)||(!hasCourtGI&&court)){
    if(court)return R.y>0.?irisTint(p+(R-irisSun)*(11.36-p.y)/max(.01,R.y))*3.4:vec3(.05);
    return fallbackRadiance(p,R,rough);
  }
  int id=0,other=0;
  float f=0.;
  vec3 lo,hi;
  bool mainHall=false;
  if(court){
    lo=vec3(8.,-.15,-57.);hi=vec3(33.,11.36,-32.);
    float fz=clamp((p.z+52.3)/7.81,0.,2.);
    id=17+int(fz);other=min(19,id+1);f=fract(fz);
  }else if(p.x>12.19&&p.z> -67.){
    lo=vec3(12.3,0.,-67.);hi=vec3(22.46,4.35,-57.1);id=16;
  }else if(p.z> -41.97){
    lo=vec3(-4.05,-.6,-42.);hi=vec3(-1.72,2.65,-31.84);id=13;
  }else if(p.z> -58.){
    id=p.z> -49.45?14:15;
    lo=vec3(-9.8,-.01,id==14?-49.45:-58.);hi=vec3(5.8,3.55,id==14?-42.:-49.45);
  }else if(p.y<-.26&&p.x>5.16&&p.z> -88.){
    lo=vec3(5.26,-2.69,-88.);hi=vec3(9.35,-.26,-68.);
    id=9;other=10;f=smoothstep(72.,83.,-p.z);
  }else if(p.x>12.07){
    lo=vec3(12.2,-.13,-85.);hi=vec3(28.,6.45,-67.);
    id=11;other=12;f=smoothstep(72.,81.,-p.z);
  }else{
    mainHall=true;
    lo=vec3(-16.,-.13,-96.);hi=vec3(12.,11.63,-58.);
  }
  vec3 q=clamp(p,lo+.01,hi-.01);
  vec3 t=max((lo-q)/(R+vec3(1.e-7)),(hi-q)/(R+vec3(1.e-7)));
  vec3 target=q+R*min(t.x,min(t.y,t.z));
  float lod=clamp(rough*5.555-.18,0.,4.);
  if(mainHall){
    vec2 grid=clamp(vec2((p.x+12.02)/9.22,(-p.z-65.3)/11.64),0.,1.999);
    ivec2 ij=ivec2(grid);vec2 weights=smoothstep(.04,.96,fract(grid));
    id=ij.x+ij.y*3;
    vec3 south=mix(probe(id,target,lod),probe(id+1,target,lod),weights.x);
    vec3 north=mix(probe(id+3,target,lod),probe(id+4,target,lod),weights.x);
    return mix(south,north,weights.y);
  }
  vec3 a=probe(id,target,lod);
  if(f>0.)a=mix(a,probe(other,target,lod),f);
  if(court&&R.y>0.&&rough<.43){
    vec2 uv=(target.xz-vec2(12.1,-52.9))/16.8;
    float margin=max(abs(uv.x-.5),abs(uv.y-.5));
    float mask=(1.-smoothstep(.48,.5,margin))*smoothstep(11.25,11.36,target.y);
    vec3 glass=textureLod(irisPane,uv,clamp(12.*rough+.6,0.,6.)).rgb;
    a=mix(a,glass*4.5,mask*(1.-smoothstep(.16,.42,rough))*.48);
  }
  return a;
}
`,ms=`uniform highp sampler3D mineral;
// Metric details. A broad joint, a rolled shoulder, and an optically
// smoother glaze are filtered independently of the albedo of each tile.
float hashCell(vec2 p){
  vec3 v=fract(p.xyx*vec3(.1093,.0927,.0973));
  v+=dot(v,v.zxy+31.7);
  return fract((v.x+v.z)*v.y);
}
void surface(inout vec3 color,inout float rough,inout vec3 N,vec3 G,int kind,float span,
             vec3 dx,vec3 dy,vec2 du,vec2 dv,float distanceToEye){
  vec3 ng=abs(G);
  vec3 A=ng.x>max(ng.y,ng.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);
  vec3 B=ng.y>max(ng.x,ng.z)?vec3(0.,0.,1.):vec3(0.,1.,0.);
  vec2 q=vec2(dot(A,rest),dot(B,rest));
  float footprint=max(.00001,max(length(dx),length(dy)));
  vec2 detailUV=q*.426;
  vec4 micro=texture(noiseMap,detailUV);
  vec4 irregular=texture(noiseMap,q*.157+vec2(.231,.891));
  vec2 grit=(micro.ag-.5)*1.7;
  vec3 bend=vec3(0.);
  if(span>.001){
    vec2 grid=q/span+vec2(.0002);
    vec2 id=floor(grid),center=fract(grid)-.5;
    float seed=hashCell(id);
    vec2 edge=span*(.5-abs(center));
    float seam=span<.055?.00107:.00176;
    float width=span<.055?.0021:.0054;
    vec2 aa=clamp(abs(vec2(dot(A,dx),dot(B,dx)))+abs(vec2(dot(A,dy),dot(B,dy))),.00007,span*.36);
    float fade=1.-smoothstep(.23,1.42,footprint/span);
    vec2 joint=1.-smoothstep(seam-aa*.52,seam+aa*.52,edge);
    float grout=mix(min(.22,4.*seam/span),max(joint.x,joint.y),fade);
    vec2 lip=smoothstep(-aa*.31,seam+aa*.1,edge)*(1.-smoothstep(vec2(seam),width+aa,edge));
    vec2 tilt=vec2(seed-.5,hashCell(-id-2.37)-.5);
    vec2 slope=(lip*sign(center)*.312+tilt*.016+center*.018)*fade;
    bool deck=kind==4;
    float glaze=(1.-grout);
    vec2 waviness=irregular.rb-.5;
    slope+=(grit*(deck?.095:.017)+waviness*.011)*glaze;
    bend+=slope.x*A+slope.y*B;
    color*=1.+(seed-.5)*.064*fade+.032*(micro.r-.5);
    vec3 fill=mix(color,vec3(.44,.451,.384),.46)*(.63+.21*micro.g);
    color=mix(color,fill,grout);
    color*=1.-(lip.x+lip.y)*.129*fade;
    rough+=.044*(micro.g-.5)+.047*(seed-.5)*fade;
    if(deck){
      // Differential drying around the edge, finer anti-slip ridges on
      // tread tops and broad patches where the water film bridges them.
      vec4 rim; float top,bottom;
      poolVolume(world,rim,top,bottom);
      float nearEdge=1.-smoothstep(0.,2.4,-poolMargin(world.xz,rim));
      float wet=smoothstep(.43,.69,irregular.g*.67+micro.r*.33+nearEdge*.16);
      if(world.z> -49.||world.y< -1.||G.y<.56)wet*=.1;
      if(world.z< -49.3&&world.z> -54.83&&G.y>.94){
        vec2 d=world.x< -5.?world.xz-vec2(-6.55,-53.87):
          world.xz-vec2(world.x< -1.38?-3.33:.62,-52.12);
        float rad=length(d);
        float pond=1.-smoothstep(.253,.873,rad+.221*(irregular.r-.55)+.144*(micro.g-.5));
        float crest=sin(82.*rad-time*23.+micro.g*7.)+.482*cos(142.*rad-time*35.);
        float ripple=(1.-smoothstep(.045,.593,rad))*(1.-smoothstep(.009,.051,footprint));
        bend+=ripple*(.22*crest*vec3(d.x,0.,d.y)/max(.076,rad)+.216*vec3(grit.x,0.,grit.y));
        wet=max(wet,pond);
      }
      rough=mix(rough,.087+.053*micro.b,wet);
      color*=1.-.145*wet;
      bend*=1.-.78*wet;
    }
    rough=mix(rough,.765,grout);
  }else if(kind>=24&&kind<=28){
    // A sawn piece of folded rock, sampled as a solid. Fissures branch
    // where two fine strata follow either side of a larger inclusion.
    bool green=kind==25,onyx=kind==26,carved=kind==27,pore=kind==28;
    vec3 loc=world;
    if(!carved&&details.x>0.){
      loc+=vec3(.11,.23,-.074)*dot(details.xy,vec2(4.32,-5.27));
    }
    loc+=float(kind)*vec3(.481,1.93,-.365);
    vec3 r=vec3(dot(loc,vec3(.70,-.47,.53)),dot(loc,vec3(-.31,.91,.39)),dot(loc,vec3(.63,.22,-.76)));
    if(pore)r=loc*vec3(.58,4.14,.63);
    float scale=green?.34:carved?.169:.196;
    float lod=log2(max(.01,footprint*.76*scale*float(textureSize(mineral,0).x)));
    vec4 strata=textureLod(mineral,r*scale,lod)-.5;
    vec3 flow=r*scale+strata.gbr*vec3(.064,.037,.021)+strata.a*.008;
    vec4 bands=textureLod(mineral,flow*vec3(.72,1.78,1.11),lod+.45)-.5;
    vec4 fleck=textureLod(mineral,3.8*flow.yzx+.073*bands.grb,lod+2.21)-.5;
    vec4 dust=textureLod(mineral,r.zxy*(scale*18.34)+.17*fleck.grb,lod+4.22)-.5;
    float line=bands.r+.21*bands.g+.078*bands.b+.031*bands.a+.024*fleck.g+.012*fleck.a+.006*dust.g;
    float branch=line+.12*fleck.r+.045*fleck.b+.042*bands.b;
    float aa=clamp(footprint*scale*1.52,0.,.26);
    float width=.004+.013*smoothstep(-.16,.22,strata.b);
    float fine=(1.-smoothstep(.0,width+.008+aa,abs(line+.073)))*width/(width+aa);
    float diffuse=1.-smoothstep(.005,.076+aa,abs(line+.073));
    float secondary=(1.-smoothstep(0.,.009+aa,abs(branch+.073)))*.009/(.009+aa);
    float fracture=(fine+.44*secondary)*(.62+.94*fleck.r+.61*fleck.g+.31*dust.r);
    float wisp=(diffuse*.13+.39*fracture)*(.83+bands.b+.43*strata.b);
    float body=.12*strata.r+.11*bands.g+.077*fleck.g+.043*dust.r;
    if(green){
      color*=1.+body*3.1;
      color+=vec3(.158,.191,.132)*(1.43*wisp+.09*abs(fleck.g));
      color+=vec3(.063,.043,.024)*fine*max(0.,strata.a);
    }else if(onyx){
      float layer=sin(line*49.+fleck.b*.69)*exp(-27.*aa);
      color*=1.+vec3(.55,.83,1.09)*(body*1.8+.067*layer-.49*wisp);
    }else if(pore){
      float voids=smoothstep(.153,.364,dust.r+.254*fleck.b+.3*bands.r);
      color*=1.+vec3(.77,.91,1.12)*(1.43*body-.43*voids);
      rough+=voids*.18;
      bend+=(grit.x*A+grit.y*B)*(.024+.139*voids);
    }else{
      float opacity=carved?.37:(mapped?.44:1.);
      color*=1.+opacity*vec3(1.,.976,.86)*(body*1.4-wisp);
      color+=vec3(.083,.059,.022)*opacity*secondary*max(0.,.67+fleck.g);
    }
    rough+=.055*fracture+.083*dust.b+.039*strata.b+.067*fleck.r;
    vec3 textureSlope=dust.rgb*.028+fleck.gbr*.012+bands.grb*.006;
    bend+=textureSlope*(carved?1.52:.67)+.014*fracture*vec3(.53,.73,-.37);
  }else if(kind==29||kind==30){
    vec4 brush=texture(noiseMap,q*vec2(.43,7.23));
    rough+=(brush.r-.5)*.11+(micro.a-.5)*.078+(irregular.r-.5)*.092;
    color*=1.+(brush.g-.5)*.083+(micro.g-.5)*.051;
    bend+=(grit.x*A+grit.y*B)*(kind==29?.016:.031)+(brush.r-.5)*B*.025;
  }else if(kind==2||kind==1||kind==5){
    // Sample the cast skin in its bind pose. A wet patch follows a
    // spinning ball even when its principal projection axis changes.
    float lod=log2(max(.88,footprint*80.));
    vec4 pressure=textureLod(mineral,rest*1.72,lod+.78)-.5;
    vec4 grain=textureLod(mineral,rest*19.1,lod+4.25)-.5;
    if(kind==5){
      // Closed-cell foam on kickboards and noodles.
      float cells=smoothstep(.04,.33,grain.r+.48*grain.b);
      color*=1.+.119*pressure.g+.13*grain.r-.15*cells;
      rough+=grain.g*.14+.055*cells;
      bend+=grain.bgr*.199+pressure.grb*.03;
    }else{
      vec4 rim; float top,bottom;
      poolVolume(world,rim,top,bottom);
      float wet=step(0.,poolMargin(world.xz,rim))*(1.-smoothstep(.012,.104,world.y-top+.087*pressure.b));
      float vinyl=kind==2?1.:0.;
      color*=1.+grain.r*.028+pressure.r*.032-wet*.038;
      rough=mix(rough+.056*pressure.g+.078*grain.a,.099+.04*grain.r,wet);
      bend+=(pressure.gbr*(.014+.042*vinyl)+grain.agr*.024)*(1.-wet*.59);
    }
  }else if(kind==17){
    // Light and dark wet cuticles share the same twig. Keep the
    // smooth changes over the branch separate from the tiny ridges.
    vec4 leaf=textureLod(mineral,rest*.697,log2(max(.92,footprint*55.8)))-.5;
    color*=1.+vec3(.578,.394,.578)*leaf.r+vec3(.352,.203,.033)*leaf.b;
    rough+=.18*leaf.g+.061*grit.y;
    bend+=.173*leaf.bgr+.044*(grit.x*A+grit.y*B);
  }else if(kind==3||kind==9||kind==6){
    color*=1.+(micro.r-.5)*.012;
    rough+=(micro.g-.5)*.058+(irregular.r-.5)*.028;
    bend+=(grit.x*A+grit.y*B)*.012;
    if(kind==6){
      float brush=texture(noiseMap,q*vec2(.28,6.2)).g;
      rough+=(brush-.5)*.077;
      color*=.972+brush*.056;
    }
  }else if(kind==12){
    vec2 timber=ng.y>.62?world.xz:q;
    vec4 fibres=texture(noiseMap,timber*vec2(.141,2.77));
    float ring=sin(timber.y*490.+fibres.b*42.+irregular.g*10.);
    color*=vec3(1.)+vec3(.42,.58,.68)*(fibres.g-.485)+ring*.034;
    bend+=(grit.x*A+grit.y*B)*.044;
    rough+=.12*(fibres.b-.5);
  }else if((kind>=10&&kind<=16)||kind==0){
    vec4 grain=texture(noiseMap,q*1.41);
    float towelling=kind==11?1.:0.;
    color*=1.+(irregular.r-.5)*.08+(grain.g-.5)*(.107+.49*towelling);
    bend+=((grain.a-.5)*A+(grain.g-.5)*B)*(.12+.37*towelling);
  }else if(kind==8){
    float flute=sin(q.x*319.);
    bend+=(flute*.085+grit.x*.07)*A+grit.y*.081*B;
  }
  // Recover the tangent frame from metric UVs. These are geometry
  // derivatives from outside the cutout and shadow branches.
  if(hasNormal||details.x>0.){
    vec3 x=cross(dy,G),y=cross(G,dx);
    vec3 tu=x*du.x+y*dv.x,tv=x*du.y+y*dv.y;
    float scale=inversesqrt(max(1.e-27,max(dot(tu,tu),dot(tv,tv))));
    tu*=scale;tv*=scale;
    if(hasNormal){
      vec2 n=texture(normalMap,st).xy*2.-1.;
      bend+=(tu*n.x+tv*n.y)*details.w;
    }
    if(details.x>0.&&details.y>0.&&distanceToEye<19.){
      // A sub-centimetre radius on sawn, extruded and kiln-fired edges.
      vec2 e=min(st,details.xy-st);
      vec2 aa=max(abs(du)+abs(dv),.00014);
      float r=min(.0037,.122*min(details.x,details.y));
      vec2 rounding=sign(st-.5*details.xy)*(1.-smoothstep(vec2(-.0001),vec2(r)+aa*.32,e))*r/(r+aa*.43);
      bend+=(tu*rounding.x+tv*rounding.y)*.78;
    }
  }
  N=normalize(G+bend-G*dot(G,bend));
  float variance=max(dot(dFdx(N),dFdx(N)),dot(dFdy(N),dFdy(N)));
  rough=clamp(sqrt(rough*rough+min(.038,variance*.24)),.056,.986);
}
`,vs=`// v measures path length for the slide, flight time for the shower,
// and height for the mushroom. Advect waves in the corresponding frame.
void streamSurface(vec3 P,vec3 G,inout vec3 N,out float rough,out float foam,out float body,out float cover){
  cover=1.;
  bool jet=P.z> -55.;
  bool sheet=P.x>19.87&&P.z< -75.;
  float down=clamp((1.84-P.y)*.548,0.,1.);
  float stream=jet?st.y-time*4.86:sheet?sqrt(down+.002)*2.34-time*3.48:st.y-time*1.58;
  vec2 q=vec2(st.x,stream);
  vec4 spray=texture(noiseMap,q*vec2(2.31,.513));
  vec4 ripple=texture(noiseMap,q*vec2(6.245,1.39)+.119*spray.gb);
  float strand=texture(noiseMap,vec2(st.x*.68,stream*.121)).a;
  vec3 disorder=vec3(spray.gr-.5,ripple.a-.5);
  float breaker=smoothstep(.35,.764,.64*strand+.36*ripple.g);
  if(jet){
    body=mix(.56,.008+.55*breaker,smoothstep(.019,.56,down));
    foam=(.12+.55*down)*breaker;
    N=normalize(G+.72*disorder);
  }else if(sheet){
    body=.07+.43*breaker+.18*spray.r;
    foam=breaker*down*.53+.16*strand;
    N=normalize(G+.75*disorder);
  }else{
    float halfWidth=P.x>12.?.2015:.35;
    float lateral=st.x/halfWidth-1.;
    float edge=abs(lateral);
    float entry=1.-smoothstep(.0,.54,st.y);
    // Narrow eddies pull away from the gelcoat, while the central
    // channel accelerates into the first descending section.
    float run=st.y-time*2.9+.034*sin(18.*st.y+time*11.);
    float width=.916+.129*(spray.g-.5)+.086*(ripple.r-.5)-.095*entry
      +.032*sin(run*19.+lateral*4.9)+.017*sin(run*37.+lateral*21.);
    float taper=smoothstep(.57,.98,edge);
    float crest=smoothstep(.34,.91,ripple.b+.11*sin(run*28.))*taper;
    float lip=1.-smoothstep(.023,.16,abs(edge-width+.094));
    float froth=lip*(.16+.75*breaker)+.44*crest+.73*smoothstep(.059,.214,-P.y);
    cover=1.-smoothstep(width-.061,width+.036,edge);
    body=.74+.24*min(froth,1.);
    foam=(froth+.134*breaker+.14*entry)*(.39+.61*ripple.g);
    float bank=.153*sign(lateral)*taper*(1.-smoothstep(2.7,3.47,st.y));
    float lift=.047*sin(run*34.+spray.a*7.+lateral*lateral*4.);
    N=normalize(G+vec3(disorder.x*.16+lift,0.,disorder.y*.32-bank)+
      vec3(ripple.g-.5,0.,ripple.b-.5)*(.21+.41*crest));
  }
  rough=.076+.122*foam;
}

// A thin film is nearly clear. Refract the opaque scene as well as the
// pool below. Let entrained air and specular glints supply white.
vec4 fallingWater(vec3 N,float d,vec3 base,vec3 diffuse,vec3 reflected,vec3 light,float foam,float body,float edge){
  bool nearby=sprayPixel.x>0.;
  vec3 behind=base*(.26*diffuse+vec3(.035,.081,.111));
  if(nearby){
    vec2 shift=(mat3(viewMatrix)*N).xy;
    float pixelWidth=clamp(.029/(.2+d),.00031,.024);
    vec2 uv=gl_FragCoord.xy*sprayPixel;
    vec2 offset=shift*vec2(sprayPixel.x/sprayPixel.y,1.)*pixelWidth;
    behind=textureLod(art,clamp(uv+offset,vec2(.001),vec2(.999)),0.).rgb;
  }
  bool flume=world.z< -55.&&(world.x<19.87||world.z> -75.);
  vec3 veil=flume?vec3(.9,.95,1.)*(.92*diffuse+vec3(.079,.095,.115)):
    base*(.78*diffuse+vec3(.094,.144,.186));
  float surface=.047+.81*edge;
  vec3 film=mix(behind*vec3(.943,.985,1.),veil,clamp(foam*.96+(flume?.018:.062),0.,.86));
  vec3 c=film*(1.-surface)+min(reflected,vec3(3.1))+min(light,vec3(12.));
  float alpha=clamp(body*(nearby?.81:.38)+sat(luminance(light)*.38)+.042*surface,.001,.95);
  if(world.z> -55.)alpha*=mix(1.,.04+.96*body,smoothstep(0.,1.4,1.81-world.y));
  return vec4(c,alpha);
}
`,gs=pe+us.replace("#include <iris>",jt).replace("#include <pool>",is).replace("#include <finish>",ms).replace("#include <torch>",zo).replace("#include <lighting>",hs).replace("#include <spray>",vs);function Qt(e,t,n,s,o){const r=new fe,a=new ho(-n/2,n/2,s/2,-s/2,.25,176);a.position.copy(e).addScaledVector(t,95),a.lookAt(e),a.updateMatrixWorld();const l=Math.round(o*s/n),c=new xn(o,l,yn);c.compareFunction=Pn,c.magFilter=c.minFilter=ge;const i=new it(o,l,{depthTexture:c,format:wn}),d=new O().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);return d.multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),{scene:r,texture:c,matrix:d,step:new st(1/o,1/l),render(f){f.setRenderTarget(i),f.render(r,a)}}}function xs(e){const t=new Se;t.setAttribute("position",new rt([-1,-1,0,3,-1,0,-1,3,0],3));const n=new te(t,Q(Bt,Do,e,{depthWrite:!1,depthTest:!0}));return n.frustumCulled=!1,n.renderOrder=10,n}function gt(){const e=new Nt,t=new O;return{camera:e,vp:t,update(n,s,o){e.copy(n,!1),o&&(e.position.y=s*2-n.position.y,e.quaternion.x*=-1,e.quaternion.z*=-1);const r=e.projectionMatrix;r.elements[0]/=1.124,r.elements[5]/=1.124,e.projectionMatrixInverse.copy(r).invert(),e.updateMatrixWorld(),t.multiplyMatrices(r,e.matrixWorldInverse)}}}function et(e){e.scissorTest=!1,e.viewport.set(0,0,e.width,e.height),e.scissor.copy(e.viewport)}const ys=[-16.24,-96.18,33.29,-31.68],qe=new po;function ws(e,t){qe.makeEmpty();for(const n of[-.091,.091])Tn(ys,n,e.vp,qe);return qe.isEmpty()?!1:(Ln(e.camera,t,qe,.093),!0)}function en(e,t,n){qe.makeEmpty();let s=!0;for(const o of n){if(!o.visible)continue;const{surface:r,top:a}=o.userData;a<-.08&&(s=!1);for(const l of[-.038,.038])Tn(r,a+l,e.vp,qe)}qe.isEmpty()||Ln(e.camera,t,qe,s?.205:.295)}function bs(e,t,n,s,o){const r=s.shared,a=r.sun.value,{palette:l,animate:c}=Ri(t.moving),i=eo(r,[0,1,2]),d=eo(r,[3]),f=e.capabilities.maxTextureSize,p=Qt(new L(3.1,3.8,-67.6),a,80,36,Math.min(o?3840:7680,f)),u=Qt(new L(5,2,-67),a,66,23,Math.min(o?1536:3328,f)),v=new L(...vr).normalize(),m=Qt(new L(20.5,4.6,-44.5),v,39,39,Math.min(o?2048:4608,f)),g=n.textures.get("/iris/iris.webp"),x=n.teaching,y={...r,...i.uniforms,actors:h(l),mineral:h(Vi()),irisPane:h(g??null),angular:h(x.angular??n.volume),planar:h(x.indirect??null),glints:h(x.specular??null),hasBakedField:h(x.hasField),hasCourtGI:h(x.hasGlass),hasCharts:h(x.complete),fieldOrigin:h(new L(...wt.origin)),fieldPitch:h(wt.pitch),fieldSize:h(new L(...wt.size)),centres:h(gr.map(D=>new L(...D))),sunMatrix:h(p.matrix),shadowMap:h(p.texture),shadowStep:h(p.step),mobileDepth:h(u.texture),mobileSun:h(u.matrix),mobileStep:h(u.step),skyMatrix:h(new O),clipSign:h(0),planeY:h(-.13),floorVP:h(new O),floorMirror:h(null),floorGain:h(0),sprayPixel:h(new st)},b=h(null),P=Xi(y),z=me(`precision highp float;
    in vec2 uv;
    uniform sampler2D frame;
    out vec4 result;
    void main(){result=texture(frame,uv);}
  `,{frame:h(null)}),k={extensionShadow:h(p.texture),extensionSun:h(p.matrix),wellDepth:h(m.texture),wellMatrix:h(m.matrix),irisPane:y.irisPane},T=Zi(y,k);let M=!1;const S={...d.uniforms,shadowMap:k.wellDepth,sunMatrix:k.wellMatrix,shadowStep:h(m.step)},A=new fe,N=new fe,q=xs(y),E=t.lamp=new fe,U=new Map,I=new Ye,R=Ui(),j=[],w=e.extensions.has("WEBGL_multi_draw");let F=!1;A.add(q);const B=Di({hall:Ei,link:ar});for(const D of[...t.batches,...B]){const K=n.textures.get(D.map),X=n.textures.get(D.normalMap),G={...y,art:h(K??null),mapped:h(!!K),normalMap:h(X??null),hasNormal:h(!!X),cut:h(D.cut)};_n.has(D.part)&&Object.assign(G,S),D.transparent&&!K&&(G.art=b);const ae=Q(to,gs,G,{side:D.side,transparent:D.transparent,depthWrite:!D.transparent,forceSinglePass:!0});ae.defaultAttributeValues.atlasUV=[0,0],ae.defaultAttributeValues.parkLight=[0,0,0,0];const $=new te(D.geometry,ae);$.name=ae.name=D.part,U.has(D.part)||U.set(D.part,[]),U.get(D.part).push($);const le=D.geometry.boundingBox;if($.userData.flume=D.part==="play"&&le.min.x<12.02,$.userData.bounds=D.dynamic?le.clone():D.transparent?le.clone().expandByScalar(.079):le,$.frustumCulled=!1,D.transparent?N.add($):A.add($),D.shadow){const se=Q(to,ps,G,{side:Re}),be=new te(D.geometry,se);D.dynamic?(u.scene.add(be),be.name=D.part):p.scene.add(be),(_n.has(D.part)||D.part==="link")&&m.scene.add(new te(D.geometry,se));const ee=$.userData.caster=new te(D.geometry,se);ee.frustumCulled=!1,E.add(ee)}const H=ji($,D,w);H&&j.push(H)}function V(D,K,X,G=!1){const ae=On(D,K,I),$=y.planeY.value,{all:le,through:H}=R(D.position);for(const[se,be]of U){const ee=ae[se]!==!1;for(const ut of be){const{draw:It,flume:Ae,bounds:Ne,caster:pt}=ut.userData,he=G?pt:ut;if(!he)continue;const Ee=le||(Ae?null:H.get(se));he.visible=(ee||Ae&&ae.hall)&&(F||I.intersectsBox(Ne))&&Ii(he,It,I,Ee,X,$,Dn,F)}}return ae}E.userData.prepare=D=>V(D,D.position,0,!0),p.render(e),m.render(e),u.render(e),e.setRenderTarget(null);const W=gt(),J=gt(),ce=gt(),xe=gt(),ye=ie(1,1,!0);ye.texture.generateMipmaps=!0,ye.texture.minFilter=Vt;const[Pe,ne,we]=i.scene.children,[Ue]=d.scene.children,Dn=[Pe,ne,we,Ue],Rn=[Pe,ne,Ue],Io=[we];for(const D of Dn){const K=D.userData.volume=D.geometry.boundingBox.clone().expandByScalar(.192);K.min.y=D.material.uniforms.waterBottom.value-.096,D.userData.surface=D.material.uniforms.waterRim.value.toArray(),D.userData.top=D.material.uniforms.waterTop.value}const dt=(D,K,X,G,ae,$)=>new Xe(new L(D,K,X),new L(G,ae,$)),Uo=dt(-9.85,-.04,-54.89,5.87,2.38,-49.32),Wo=dt(1.42,-.27,-89.16,11.44,6,-83.11),Go=dt(19.76,-.22,-80.84,23.72,1.94,-76.94),_o=dt(17.67,-.29,-75,20.25,1.84,-69.98),ft=new at;function Ze(D,K,X,G,ae,$=null){y.clipSign.value=X,y.skyMatrix.value.multiplyMatrices(D.matrixWorld,D.projectionMatrixInverse);const le=V(D,ae,X);q.visible=X>=0&&!G&&D!==ce.camera,e.autoClear=!G,e.setRenderTarget(K),e.render(A,D),e.autoClear=!1,X||((Pe.visible||ne.visible||we.visible)&&e.render(i.scene,D),Ue.visible&&e.render(d.scene,D));const H=!X&&le.showers&&I.intersectsBox(Uo),se=!X&&le.hall&&I.intersectsBox(Wo),be=!X&&le.play&&(I.intersectsBox(Go)||I.intersectsBox(_o));(H||se||be)&&(et($),z.uniforms.frame.value=K.texture,z.render(e,$),e.setRenderTarget(K),y.sprayPixel.value.set(1/K.width,1/K.height),b.value=$.texture),e.render(N,D),X||P(e,D,K,H,be,se),!X&&M&&T(e,D,K),y.sprayPixel.value.set(0,0),b.value=null,e.autoClear=!0}function Oo(D,K,X,G,ae,$,le){const H=D.position,se=y.time.value,be=le===3;M=G.dust,F=!!G.uncull,c(se,H);for(const re of j)re(l);le&1?s.draw(D,K,X,G,ae,$):s.prepareTorch(D,G,se,ae,$),y.indirect.value=G.gi,y.environmentGain.value=G.environment;const ee=On(D,H,I),{all:ut,through:It}=R(H),Ae=(re,Wt)=>{const Nn=re.geometry.boundingBox,En=ut||It.get(Wt);return I.intersectsBox(Nn)&&(F||!En||En.intersectsBox(Nn))};Pe.visible=ee.hall&&Ae(Pe,"hall"),ne.visible=ee.play&&Ae(ne,"play"),we.visible=ee.showers&&Ae(we,"showers"),Ue.visible=ee.court&&Ae(Ue,"court");const Ne=Pe.visible||ne.visible||Ue.visible,pt=Ne||we.visible,he=X[0],Ee=X[2],Fn=Ne&&we.visible&&G.reflections,Ut=Fn?ye:he;if(Fn&&(ye.setSize(he.width,he.height),et(ye)),ee.hall||ee.play||ee.showers){for(const re of u.scene.children)w||re.geometry.setDrawRange(0,1/0),re.visible=F||ee[re.name]!==!1||re.name==="play"&&ee.hall;u.render(e)}y.floorMirror.value=null,y.floorGain.value=0,y.planeY.value=-.13;const ht=H.y>-.13?1:-1;et(Ee),pt&&(et(he),G.reflections&&Ne&&W.update(D,-.13,!0),G.reflections&&we.visible&&xe.update(D,-.03,!0),J.update(D,-.13,!1),F||(ht<0&&en(J,Ee,Rn),G.reflections&&ht>0&&Ne&&en(W,he,Rn),G.reflections&&we.visible&&en(xe,Ut,Io)));const Cn={reflection:G.reflections?he:null,refraction:Ee,reflectVP:W.vp,refractVP:J.vp,settings:G,irisPane:g};if((ee.hall||ee.play||ee.showers)&&(i.bind({...Cn,sun:a,shadowMap:p.texture,sunMatrix:p.matrix,shadowStep:p.step,toys:t.waterToys,mobileDepth:u.texture,mobileSun:u.matrix,rinseTarget:G.reflections?Ut:null,rinseVP:xe.vp}),i.update(e,se,H,G)),ee.court&&(d.bind({...Cn,sun:v,shadowMap:m.texture,sunMatrix:m.matrix,shadowStep:m.step}),d.update(e,se,H,G)),pt){e.getClearColor(ft);const re=e.getClearAlpha();e.setClearColor(0,0),Ze(J.camera,Ee,-ht,!1,H),G.reflections&&(Ne&&Ze(W.camera,he,ht,!1,H),we.visible&&Ze(xe.camera,Ut,1,!1,H)),e.setClearColor(ft,re)}const An=sn.smoothstep(H.y,.076,.4)*(H.x>6.1?1:sn.smoothstep(-H.z,36,39));if(G.reflections&&An>0){const re=X[1];if(et(re),ce.update(D,0,!0),F||ws(ce,re)){y.planeY.value=.005,e.getClearColor(ft);const Wt=e.getClearAlpha();e.setClearColor(0,0),Ze(ce.camera,re,1,!1,H),e.setClearColor(ft,Wt),y.planeY.value=-.13,y.floorGain.value=An,y.floorVP.value.copy(ce.vp),y.floorMirror.value=re.texture}}Ze(D,K,0,be,H,Ee)}return{draw:Oo,water:i,atmosphere:k,pass:y}}const no=`in vec2 uv;
layout(location=0) out vec4 result;
#ifdef STAINED
layout(location=1) out vec4 chroma;
uniform sampler2DShadow wellDepth;
uniform mat4 wellMatrix;
#endif
uniform sampler2D depthTex;
uniform mat4 invVP;
uniform vec3 eye;
uniform vec2 pixel;
uniform float frame;
uniform float air;
uniform int steps;
uniform bool ao;
uniform sampler2DShadow extensionShadow;
uniform mat4 extensionSun;
vec3 position(vec2 xy) {
  float depth=texture(depthTex,xy).r;
  vec4 p=invVP*vec4(xy*2.-1.,depth*2.-1.,1.);
  return p.xyz/p.w;
}
vec3 nearer(vec3 a,vec3 b){return dot(a,a)<dot(b,b)?a:b;}
float ambient(vec3 P,float d,vec2 coord,float jitter) {
  if(!ao||d>26.)return 1.;
  vec3 dx=nearer(position(coord+vec2(pixel.x,0.))-P,P-position(coord-vec2(pixel.x,0.)));
  vec3 dy=nearer(position(coord+vec2(0.,pixel.y))-P,P-position(coord-vec2(0.,pixel.y)));
  vec3 n=normalize(cross(dx,dy)+vec3(1e-14));
  float freq=clamp(.19/d,pixel.y*3.,.15);
  float occlusion=0.;
  float phi=jitter*6.283;
  vec2 dir=vec2(cos(phi),sin(phi));
  for(int i=0;i<12;i++){
    float s=(float(i)+.51)/12.;
    vec2 offset=dir*vec2(pixel.x/pixel.y,1.)*(freq*s*s+pixel.y*1.5);
    vec3 dp=position(coord+offset)-P;
    float q=dot(dp,dp)+.000001;
    occlusion+=max(0.,(dot(n,dp)-.0024)*inversesqrt(q)-.105)*max(0.,1.-q*5.8);
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  return 1.-min(.74,occlusion*.159);
}
void main() {
  vec2 coord=(floor(uv/pixel)+.5)*pixel;
  vec3 pos=position(coord);
  vec3 ray=pos-eye;
  float d=length(ray);
  ray/=d;
  // Stop integrating at plaster, glass, or the boundary of the dusty interior.
  float len=airDistances(eye,ray,d).x;
  float jitter=samplePhase(gl_FragCoord.yx+vec2(23.,71.),int(frame));
  float occult=ambient(pos,d,coord,jitter);
  float shaft=0.;
  #ifdef STAINED
  vec3 stained=vec3(0.);
  #endif
  if(air>0.){
    vec3 sp=(sunMatrix*vec4(eye,1.)).xyz;
    vec3 stride=(sunMatrix*vec4(ray*len/float(steps),0.)).xyz;
    sp+=stride*jitter;
    for(int i=0;i<72;i++){
      if(i>=steps)break;
      float t=(float(i)+jitter)*(len/float(steps));
      vec3 p=eye+ray*t;
      float plume=smoothstep(-2.,3.2,p.y)*smoothstep(-4.,11.4,-p.x);
      float density=.15+plume*.83+smoothstep(1.38,7.2,p.y)*.22;
      float visible;
      #ifdef STAINED
      if(irisRoom(p)){
        vec3 q=(wellMatrix*vec4(p,1.)).xyz;
        float lit=textureLod(wellDepth,q,0.);
        vec2 st=irisUV(p);
        float border=max(abs(st.x-.5),abs(st.y-.5));
        if(lit>0.&&border<.499&&p.y>-.16){
          float haze=.7+.51*textureLod(noiseMap,p.xz*.069+vec2(time*.0041,p.y*.027),2.).g;
          vec3 light=textureLod(irisPane,st,4.75).rgb;
          stained+=lit*smoothstep(.12,1.66,t)*haze*light;
        }
        sp+=stride;
        continue;
      }
      #endif
      if(p.z< -31.82){
        vec3 q=(extensionSun*vec4(p,1.)).xyz;
        visible=texture(extensionShadow,q);
        density=.36+.23*smoothstep(-.4,1.3,p.y);
        if(p.z> -58.&&p.z< -49.){
          float steam=textureLod(noiseMap,p.xz*.127+p.y*.039+vec2(time*.013,-time*.007),1.5).g;
          density+=1.3*steam;
        }
        if(p.y< -.13)density*=.13;
      }else visible=visibility(sp);
      shaft+=visible*density*smoothstep(.1,2.5,t);
      sp+=stride;
    }
    shaft*=len/float(steps);
  }
  float cone=0.;
  if(torchPower>0.){
    float farT=min(16.,len);
    int count=min(steps,28);
    vec4 origin=torchVP*vec4(eye,1.);
    vec4 line=torchVP*vec4(ray,0.);
    // Use quadratic spacing to resolve the bright air close to the lamp.
    for(int i=0;i<28;i++){
      if(i>=count)break;
      float u=(float(i)+jitter)/float(count);
      float t=farT*u*u;
      vec3 illumination=beam(origin+line*t);
      cone+=luminance(illumination)*smoothstep(.31,1.3,t)*u;
    }
    cone*=2.*farT/float(count);
  }
  #ifdef STAINED
  float phase=mix(.41,2.1,pow(max(0.,dot(irisSun,ray)),3.));
  chroma=vec4(stained*irisPower*(len/float(steps))*.00237*phase,1.);
  #endif
  result=vec4(shaft,occult,cone,d);
}
`,zs=`in vec2 uv;
out vec4 result;
uniform vec3 eye;
uniform mat4 invVP,previousVP;
uniform sampler2D depthTex;
uniform sampler2D radiance;
uniform sampler2D atmosphere;
uniform sampler2D spectrum;
uniform bool hasSpectrum;
uniform sampler2D history;
uniform vec2 pixel;
uniform float stable,air;
uniform bool stationary;

vec3 airSample(float depth,out vec3 stained){
  stained=vec3(0.);
  vec2 dims=vec2(textureSize(atmosphere,0));
  vec2 xy=uv*dims-.5;
  vec2 f=fract(xy);
  vec3 total=vec3(0.);
  float sum=0.;
  for(int i=0;i<4;i++){
    vec2 offset=vec2(i&1,i>>1);
    vec4 s=texture(atmosphere,(floor(xy)+offset+.5)/dims);
    vec2 weight=mix(vec2(1.)-f,f,offset);
    float delta=(s.a-depth)/(.08+.041*depth);
    float amount=weight.x*weight.y/(1.+delta*delta);
    sum+=amount;
    total+=amount*s.rgb;
    if(hasSpectrum)stained+=amount*texture(spectrum,(floor(xy)+offset+.5)/dims).rgb;
  }
  stained/=max(1e-12,sum);
  return total/max(1e-12,sum);
}
void main(){
  float z=texture(depthTex,uv).r;
  vec4 pos=invVP*vec4(uv*2.-1.,z*2.-1.,1.);
  pos/=pos.w;
  vec3 ray=pos.xyz-eye;
  float d=length(ray);
  ray/=d;
  vec3 stained;
  vec3 fog=airSample(d,stained);
  float scatter=dot(sun,ray);
  float phase=.255+.68*pow(max(0.,scatter),1.6)+.76*pow(max(0.,scatter),7.);
  float optical=air*airDistances(eye,ray,d).y;
  vec3 extinction=exp(-vec3(.006,.007,.0085)*optical);
  vec3 shafts=vec3(.0112,.0066,.0032)*phase*fog.x*air;
  vec3 freeLight=shafts+stained*air+vec3(.027,.033,.039)*(1.-extinction);
  freeLight+=vec3(.00122,.00139,.00172)*fog.z*mix(.52,1.,air);
  vec3 transfer=extinction*fog.y;
  vec3 rawColor=texture(radiance,uv).rgb;
  vec3 color=transfer*rawColor+freeLight;
  if(stationary && stable>0.) {
    // All samples land on the same sensor pixel. Average once in linear
    // scene radiance before exposure, bloom, lens effects and the tone curve.
    color=mix(color,texelFetch(history,ivec2(gl_FragCoord.xy),0).rgb,stable);
  } else if(stable>0.) {
    // Reproject the current surface into the prior camera. Restrict its
    // history in radiance space to the footprint of this actual surface.
    vec4 prev=previousVP*pos;
    vec2 oldUV=prev.xy/prev.w*.5+.5;
    vec4 old=texture(history,oldUV);
    vec3 low=rawColor, high=rawColor;
    for(int i=0;i<4;i++){
      vec2 axis=i<2?vec2(1.,0.):vec2(0.,1.);
      vec3 nearColor=texture(radiance,uv+axis*pixel*(i%2==0?1.:-1.)).rgb;
      low=min(nearColor,low);
      high=max(nearColor,high);
    }
    vec3 lo=low*transfer+freeLight;
    vec3 hi=high*transfer+freeLight;
    vec3 slack=.008+.135*color+.14*(hi-lo);
    vec3 past=clamp(old.rgb,max(vec3(0.),lo-slack),hi+slack);
    float mixFactor=stable*exp(-.009*length((uv-oldUV)/pixel));
    mixFactor*=1.-smoothstep(.007,.12,abs(old.a-prev.w)/max(.3,prev.w));
    if(prev.w<0.||any(greaterThan(abs(oldUV-.5),vec2(.5))))mixFactor=0.;
    color=mix(color,past,mixFactor);
  }
  result=vec4(color,1.);
  // Clip W is positive view depth for a perspective projection.
  result.a=1./(invVP*vec4(uv*2.-1.,z*2.-1.,1.)).w;
}
`,Ms=`in vec2 uv;
out vec4 result;
uniform sampler2D sceneColor,bloom0,bloom1,bloom2,bloom3,bloom4,meter;
uniform float ev,grain,distort,fringe,halo,hdr,aspect,sharpness,bodycam;
uniform vec2 blur,disc;
uniform float tick;
#ifdef RECORDING
// Offline camera only. Reconstruct the visible point at the centre of
// the exposure. Its projections in the previous and following camera give
// the shutter path, including translation, yaw, breathing and roll.
uniform mat4 invVP,beforeVP,afterVP;
uniform vec3 eye;
uniform float shutter,blackout;
#ifdef SUBFRAME_CAMERA
uniform float subframes;
#endif
vec3 exposed(vec2 st,vec2 px,out float detail){
  vec4 centre=texture(sceneColor,st);
  vec4 f=invVP*vec4(st*2.-1.,1.,1.);
  vec4 P=vec4(eye+(f.xyz-eye*f.w)*centre.a,1.);
  vec4 start=beforeVP*P,end=afterVP*P;
  vec2 v=(end.xy/max(.03,end.w)-start.xy/max(.03,start.w))*.25;
  float speed=length(v/px);
  #ifdef SUBFRAME_CAMERA
  // Only the interval between samples needs reconstruction. Keep the
  // readout delay and the sharpening threshold tied to the full motion
  // so neither jumps when the camera changes its sample count.
  v*=min(1.,.53/(length(v)+.00001));
  float travel=length(v/px)*shutter;
  detail=1.-smoothstep(.72,4.,travel);
  vec2 tap=st+v*(.112*(st.y-.5)*(1.-detail));
  float subShutter=shutter*1.35/subframes;
  float extent=length(v/px)*subShutter;
  if(extent<.68)return textureLod(sceneColor,tap,0.).rgb;
  #else
  v*=min(1.,.139/(speed*px.x+.00001));
  // A short readout delay bends verticals slightly on a whip turn.
  vec2 tap=st+v*(.112*(st.y-.5));
  float extent=length(v/px)*shutter;
  detail=1.-smoothstep(.72,4.,extent);
  if(extent<.68)return centre.rgb;
  float subShutter=shutter;
  #endif
  int n=int(clamp(ceil(extent)+2.,4.,32.));
  float j=samplePhase(gl_FragCoord.xy,int(tick))-.5;
  float sum=0.;
  vec3 accum=vec3(0.);
  for(int i=0;i<32;i++){
    if(i>=n)break;
    float t=(float(i)+.5+.68*j)/float(n)-.5;
    vec4 s=textureLod(sceneColor,tap+t*subShutter*v,0.);
    float outside=smoothstep(.15,.55,abs(centre.a-s.a)/(.05+centre.a));
    float w=(1.-.56*t*t)*(1.-.65*outside);
    accum+=s.rgb*w;
    sum+=w;
  }
  return accum/sum;
}
#endif
float rnd(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
vec3 film(vec3 x){
  // Filmic shoulder and measured, neutral shadows. The secondary shoulder
  // is kept above reference white only for the extended-range compositor.
  x=max(vec3(0.),x-.0022);
  vec3 m=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);
  #ifdef HDR_MASTER
  // The reference-white film curve remains intact through the shadows
  // and midtones. Reserve the rest of the 1,000 nit range for a longer
  // shoulder, so variations in bright sky and reflected sunlight survive.
  vec3 h=max(vec3(0.),x-.63);
  vec3 extension=3.884*(1.-pow(1.+.185*h,vec3(-.72)));
  return m+smoothstep(vec3(0.),vec3(.62),h)*extension;
  #else
  vec3 extra=2.3*(1.-exp(-.23*max(vec3(0.),x-.89)));
  return clamp(m+hdr*extra,0.,1.+2.4*hdr);
  #endif
}
vec3 sunFlare(vec2 st,float visible){
  if(visible<.003)return vec3(0.);
  vec2 size=vec2(aspect,1.);
  vec2 d=(st-disc)*size;
  float r=length(d);
  float a=atan(d.y,d.x);
  float shape=pow(abs(cos(a*5.+.32)),38.);
  float blades=shape*.72/(1.+r*r*426.);
  float glow=.037/(r*r*235.+.019);
  vec3 color=vec3(1.,.51,.155)*(blades+glow);
  // Low-contrast internal reflections on two opposite elements.
  vec2 v=(disc-.5)*size;
  vec2 p=(st-.5)*size;
  float ring=length(p+.77*v);
  color+=vec3(.23,.45,.36)*.012*(1.-smoothstep(.028,.046,abs(ring-.073)));
  color+=vec3(.95,.49,.21)*.056*(1.-smoothstep(0.,.137,length(p-.42*v)));
  return color*visible;
}
void main(){
  vec2 p=uv*2.-1.;
  vec2 aspectScale=vec2(aspect,1.);
  float r2=dot(p*aspectScale,p*aspectScale)/dot(aspectScale,aspectScale);
  // Inverse radial distortion in sensor coordinates. Keep the centre of
  // the image sharp; chromatic offsets are limited to the outer image.
  float bend=1.+bodycam*distort*(r2+.31*r2*r2-.968);
  vec2 st=.5+.5*p*bend;
  st+=bodycam*blur*(.62*p.y);
  vec2 px=1./vec2(textureSize(sceneColor,0));
  vec2 drift=p*r2*r2*min(fringe,px.x*1.8)*bodycam;
  float crisp=1.;
  #ifdef RECORDING
  vec3 c=exposed(st,px,crisp);
  #else
  vec3 c=texture(sceneColor,st).rgb;
  if(dot(blur,blur)>px.y*px.y*.23){
    c+=texture(sceneColor,st+blur*.33).rgb;
    c+=texture(sceneColor,st-blur*.34).rgb;
    c/=3.;
  }
  #endif
  vec3 around=.25*(texture(sceneColor,st+vec2(px.x,0.)).rgb + texture(sceneColor,st-vec2(px.x,0.)).rgb
                   +texture(sceneColor,st+vec2(0.,px.y)).rgb + texture(sceneColor,st-vec2(0.,px.y)).rgb);
  c.r=mix(c.r,texture(sceneColor,st+drift).r,.67*crisp);
  c.b=mix(c.b,texture(sceneColor,st-drift).b,.72*crisp);
  vec3 high=c-around;
  c+=crisp*clamp(high*sharpness,-c*.20,c*.29);
  vec3 b=texture(bloom0,st).rgb*.26+texture(bloom1,st).rgb*.26
    +texture(bloom2,st).rgb*.22+texture(bloom3,st).rgb*.16+texture(bloom4,st).rgb*.10;
  vec4 smears=texture(noiseMap,st*aspectScale*.48);
  c+=b*(.84+.3*smears.a+.35*(smears.g-.5))*halo;
  vec3 reading=texture(meter,vec2(.5)).rgb;
  c+=sunFlare(st,reading.y)*mix(.53,1.35,bodycam);
  float overshoot=clamp((reading.x-reading.z)/max(.2,reading.x),-.5,.62);
  c*=exp2(ev+.245*bodycam*overshoot)*reading.x;
  c*=mix(1.-.16*r2,1.-.26*r2-.29*r2*r2,bodycam);
  float l=luminance(c);
  // Cool white balance at the low end preserves the amber light source.
  float toe=1.-smoothstep(.038,.43,l);
  vec3 balance=mix(vec3(1.,1.,1.02),vec3(.805,1.014,1.27),toe*bodycam);
  c=max(vec3(0.),mix(vec3(l),c,.92+.16*bodycam)*balance);
  c=film(c);
  c=pow(c,vec3(1./2.2));
  c+=vec3(-.011,.004,.021)*toe*bodycam;
  float noise=rnd(gl_FragCoord.xy+tick)-rnd(gl_FragCoord.yx-tick+14.);
  c+=noise*grain*(1.-.71*min(1.,luminance(c)))*mix(.35,1.,bodycam);
  // Soft fall-off at the physical edge of a small wide-angle lens. A
  // thin rounded housing masks the unused area beyond the image circle.
  vec2 d=abs(p*aspectScale)-aspectScale+.158*min(1.,aspect);
  float edge=min(min(st.x,st.y),min(1.-st.x,1.-st.y));
  float corner=length(max(d,vec2(0.)))-.158*min(1.,aspect);
  float bound=(1.-smoothstep(-.032,.003,corner))*smoothstep(-.003,.009,edge);
  c*=mix(1.,(.97+.03*bound)*bound,bodycam);
  #ifdef RECORDING
  c*=1.-blackout;
  #endif
  #ifdef HDR_MASTER
  // Linear D65 RGB in a floating-point attachment. Preserve the SDR
  // camera toe, unwrap the lens gamma above white and avoid the canvas.
  c=max(c,vec3(0.));
  vec3 base=mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));
  c=min(vec3(1000./203.),mix(base,pow(c,vec3(2.2)),step(vec3(1.),c)));
  #else
  // A bounded transfer through the SDR WebGL swap chain in HDR mode.
  c/=mix(1.,pow(3.4,1./2.2),hdr);
  #endif
  result=vec4(c,1.);
}
`,Ps=`precision highp float;
in vec2 uv;
uniform sampler2D src;
uniform float first;
out vec4 fragColor;
void main(){
  vec2 pixel=1./vec2(textureSize(src,0));
  vec3 sum=vec3(0.);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec3 c=texture(src,uv+vec2(i,j)*pixel*1.28).rgb;
    if(first>.5){
      float y=max(max(c.x,c.y),c.z);
      c*=smoothstep(.16,1.15,y)*min(1.,8./max(.0001,y));
    }
    sum+=c*float((2-abs(i))*(2-abs(j)));
  }
  fragColor=vec4(sum*.0625,1.);
}
`,ks=`precision highp float;
uniform sampler2D src, previousMeter;
uniform float dt, torchPower;
uniform vec2 disc;
uniform mat4 torchVP,invVP;
uniform vec3 eye;
uniform int initial;
out vec4 result;
float luminance(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
void main(){
  // Highlight-weighted auto exposure. Measure the actual HDR image, with
  // a ceiling on any single light source to keep the camera from hunting.
  float total=0.,weight=0.,bright=0.,spot=0.;
  float spotWeight=0.,hot=0.,closeWeight=0.;
  for(int y=0;y<20;y++)for(int x=0;x<32;x++){
    vec2 uv=(vec2(x,y)+.5)/vec2(32.,20.);
    vec4 sampleColor=texture(src,uv);
    float l=luminance(sampleColor.rgb);
    float w=1.1-.91*length(uv-.5);
    total+=w*log2(.0025+min(l,1.96));
    bright+=w*smoothstep(.86,4.,l);
    // The light sits below and to the right of the camera. Meter the
    // projected beam itself (including wrist lag and near-field parallax)
    // so the iris follows a close white object anywhere in that cone.
    if(torchPower>0.){
      vec4 f=invVP*vec4(uv*2.-1.,1.,1.);
      vec3 p=eye+(f.xyz-eye*f.w)*sampleColor.a;
      vec4 h=torchVP*vec4(p,1.);
      vec2 offset=h.xy/max(h.w,.03)-.5;
      float wLamp=(1.-smoothstep(.085,.344,length(offset)))*step(.065,h.w);
      float near=1.-smoothstep(1.16,4.7,h.w);
      float clipped=min(l,3.8);
      spot+=wLamp*clipped;
      hot+=wLamp*clipped*clipped;
      closeWeight+=wLamp*near;
      spotWeight+=wLamp;
    }
    weight+=w;
  }
  float avg=exp2(total/weight);
  float target=clamp(pow(.104/avg,.62+(.29*(1.-smoothstep(.017,.068,avg)))),.385,7.8);
  target/=1.+.69*smoothstep(.064,.39,bright/weight);
  float protect=0.;
  if(torchPower>0.) {
    float norm=1./max(4.,spotWeight);
    float mean=spot*norm;
    float rms=sqrt(hot*norm);
    protect=smoothstep(.03,.61,closeWeight*norm);
    float limitNear=.138+.613/(.076+mix(mean,rms,.82));
    float limitFar=.68+1.23/(.064+mean);
    target=min(target,mix(limitFar,limitNear,protect));
  }
  vec3 last=texture(previousMeter,vec2(.5)).rgb;
  float adapt=1.-exp(-dt*(target>last.x?1.69:3.47+8.8*protect));
  float value=mix(last.x,target,adapt);
  // A fast iris response with a short, damped overshoot relative to the
  // slower exposure estimate. Stored independently of user compensation.
  float trail=mix(last.z,value,1.-exp(-dt*1.72));
  float sun=0.;
  if(all(lessThan(abs(disc-.5),vec2(.5)))){
    vec2 size=vec2(textureSize(src,0));
    for(int k=0;k<16;k++){
      float a=float(k)*2.39996323;
      vec2 uv=disc+vec2(cos(a),sin(a))*sqrt(float(k))*.00095*size.y/size;
      sun+=smoothstep(8.7,30.,luminance(texture(src,uv).rgb))*.0625;
    }
  }
  float visible=mix(last.y,sun,1.-exp(-dt*31.));
  result=initial>0?vec4(target,sun,target,1.):vec4(value,visible,trail,1.);
}
`,tn=st,oo=O,ao=[[.5,1/3],[.25,2/3],[.75,1/9],[.125,4/9],[.625,7/9],[.375,2/9],[.875,5/9],[.0625,8/9]];function Ss(e=!1){return{gi:1,air:1,ao:!0,reflections:!0,environment:1,dust:!0,exposure:0,quality:e?"low":"high",grain:.019,halo:.032,fringe:62e-5,distort:.103,sharpness:.95,bodycam:1,hdr:!1,motion:1,temporal:!0,torch:!1}}const Ts={low:{maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35},balanced:{maxPixels:37e5,rayScale:.43,steps:36,reflectionScale:.45},high:{maxPixels:1/0,rayScale:.5,steps:48,reflectionScale:.56},ultra:{maxPixels:1/0,rayScale:.66,steps:72,reflectionScale:.85}};class Ls{constructor(t,n,s,o){this.renderer=t,this.settings=o;const r=o.quality==="low"?3840:7680;this.set=bi(t,n,s,Math.min(r,t.capabilities.maxTextureSize)),this.extension=n.second?bs(t,n.second,s,this.set,o.quality==="low"):null,this.frame=0,this.main=ie(1,1,!0),this.mirror=Array.from({length:3},(f,p)=>{const u=ie(1,1,!0);return p<2&&(u.texture.generateMipmaps=!0,u.texture.minFilter=Vt),u}),this.atmo=ie(),this.colored=ie(1,1,!1,2),this.frames=[ie(),ie()],this.glow=Array.from({length:5},()=>ie()),this.reading=[ie(),ie()];const a={...this.set.shared,invVP:h(new oo),previousVP:h(new oo),pixel:h(new tn),eye:h(new L),frame:h(0),air:h(1),depthTex:h(this.main.depthTexture)};this.uniforms=a;const l=this.extension?.atmosphere??{extensionShadow:a.shadowMap,extensionSun:a.sunMatrix},c={...a,...l,steps:h(48),ao:h(!0)};this.volume=me(pe+no,c),this.extension&&(this.well=me(pe+`
#define STAINED
uniform highp sampler2D irisPane;
`+jt+no,c)),this.resolve=me(pe+zs,{...a,atmosphere:h(this.atmo.texture),spectrum:h(null),hasSpectrum:h(!1),radiance:h(this.main.texture),history:h(null),stable:h(0),stationary:h(!1)}),this.bloom=me(Ps,{src:h(null),first:h(0)}),this.toDisc=new ue;const i=h(new tn),d=h(1);this.expose=me(ks,{disc:i,torchVP:a.torchVP,invVP:a.invVP,eye:a.eye,torchPower:a.torchPower,src:h(null),previousMeter:h(null),dt:h(.016),initial:h(1)}),this.final=me(pe+Ms,{...a,disc:i,bodycam:d,ev:h(0),sharpness:h(.95),halo:h(.12),grain:h(.025),fringe:h(73e-5),distort:h(.036),hdr:h(0),blur:h(new tn),tick:h(0),meter:h(null),sceneColor:h(null),aspect:h(1),bloom0:h(this.glow[0].texture),bloom1:h(this.glow[1].texture),bloom2:h(this.glow[2].texture),bloom3:h(this.glow[3].texture),bloom4:h(this.glow[4].texture)}),this.previousLook=new L,this.cameraDirection=new L,this.stats={},this.renderer.info.autoReset=!1}resize(t,n,s=1){const o=Ts[this.settings.quality],r=this.renderer.capabilities.maxTextureSize,a=Math.min(s,r/Math.max(t,n),Math.sqrt(o.maxPixels/(t*n))),l=Math.max(2,Math.round(t*a)),c=Math.max(2,Math.round(n*a));this.width=l,this.height=c,this.renderer.setSize(l,c,!1),this.uniforms.pixel.value.set(1/l,1/c),this.final.uniforms.aspect.value=l/c,this.volume.uniforms.steps.value=o.steps;const i=(d,f=1)=>d.setSize(Math.max(1,Math.floor(l*f)),Math.max(1,Math.floor(c*f)));i(this.main),this.mirror.forEach((d,f)=>i(d,o.reflectionScale*(f===2?1:.86))),i(this.atmo,o.rayScale),this.frames.forEach(d=>i(d)),this.glow.forEach((d,f)=>i(d,1/2**(f+1))),this.uniforms.depthTex.value=this.main.depthTexture,this.reset()}invalidate(){this.cut=!0}reset(){this.frame=0,this.invalidate()}render(t,n,s,o=null){const r=this.renderer,a=this.frame,l=this.uniforms,c=o?.settings??this.settings;r.info.reset(),t.updateMatrixWorld();const i=ao[a%ao.length];if(t.updateProjectionMatrix(),c.temporal){if(t.projectionMatrix.elements[8]+=2*(o?o.offset[0]:i[0]-.45)/this.width,t.projectionMatrix.elements[9]+=2*(o?o.offset[1]:i[1]-.5)/this.height,o){const S=t.projectionMatrix.elements;S[8]-=o.shiftX*S[0],S[9]-=o.shiftY*S[5]}t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}l.time.value=n,l.frame.value=a%1024,l.shadowPhase.value=c.temporal?a%8:0,l.air.value=c.air,l.eye.value.copy(t.position),l.invVP.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse);const d=this.extension?qo(t):1,f=!a||this.cut;this.mirrorReused&&d&1&&this.set.invalidateMirrors(),this.mirrorReused=!!(d&2),d&2?this.extension.draw(t,this.main,this.mirror,c,s,f,d):this.set.draw(t,this.main,this.mirror,c,s,f),this.previousBuilding=d,this.volume.uniforms.ao.value=c.ao;const p=!!this.well&&Lo(t.position)&&t.position.z<-31.75;p?(this.colored.setSize(this.atmo.width,this.atmo.height),this.well.render(r,this.colored)):this.volume.render(r,this.atmo),this.resolve.uniforms.atmosphere.value=p?this.colored.textures[0]:this.atmo.texture,this.resolve.uniforms.spectrum.value=p?this.colored.textures[1]:null,this.resolve.uniforms.hasSpectrum.value=p;const u=a%2,v=1-u,m=this.frames[u];this.resolve.uniforms.history.value=this.frames[v].texture,this.resolve.uniforms.stationary.value=!!o;const g=o?.sample??a;if(this.resolve.uniforms.stable.value=g&&!this.cut&&c.temporal?Math.min(g/(g+1),o?1:.73):0,this.resolve.render(r,m),o&&!o.last){this.cut=!1,this.frame++;return}l.previousVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);const x=this.expose.uniforms,y=this.toDisc.set(...l.sun.value,0);y.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix),y.w>.01?x.disc.value.set(y.x/y.w*.5+.5,y.y/y.w*.5+.5):x.disc.value.set(-4,-4),this.final.uniforms.bodycam.value=c.bodycam,x.src.value=m.texture;const b=o?.exposure??(o?0:a),P=o?.exposure==null?u:b%2;x.previousMeter.value=this.reading[1-P].texture,x.initial.value=b?0:1,x.dt.value=o?.frameTime??s,this.expose.render(r,this.reading[P]);let z=m;for(const S of this.glow)this.bloom.uniforms.src.value=z.texture,this.bloom.uniforms.first.value=z===m?1:0,this.bloom.render(r,S),z=S;const k=this.final.uniforms;k.sceneColor.value=m.texture,k.meter.value=this.reading[P].texture,k.tick.value=o?.tick??(n*30|0)%32768,k.ev.value=c.exposure,k.hdr.value=c.hdr?1:0;for(const S of["halo","grain","fringe","distort","sharpness"])k[S].value=c[S];t.getWorldDirection(this.cameraDirection);const T=this.previousLook.transformDirection(t.matrixWorldInverse),M=k.blur.value;b&&x.dt.value>0?M.set(T.x/t.aspect,T.y).multiplyScalar(Math.min(.51,.0021/x.dt.value)*c.motion).clampLength(0,.004):M.set(0,0),this.previousLook.copy(this.cameraDirection),this.final.render(r,this.lensTarget),this.stats={draws:r.info.render.calls,triangles:r.info.render.triangles,textures:r.info.memory.textures,resolution:[this.width,this.height]},this.cut=!1,this.frame++}}const qs=`
@group(0) @binding(0) var frame: texture_2d<f32>;

@vertex fn vertex(@builtin(vertex_index) n: u32) -> @builtin(position) vec4f {
  let uv = vec2f(f32((n<<1u)&2u),f32(n&2u));
  return vec4f(uv*2.-vec2f(1.),0.,1.);
}

@fragment fn present(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let signal = textureLoad(frame, vec2i(pos.xy), 0).rgb;
  let scale = pow(3.4,1./2.2);
  return vec4f(signal * scale, 1.);
}
`;async function Ds(e,t,n){if(!navigator.gpu||!isSecureContext)return null;const s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!s)return null;const o=t.getContext("webgpu");if(!o||typeof o.getConfiguration!="function")return null;const r=await s.requestDevice(),a="rgba16float",{RENDER_ATTACHMENT:l,COPY_SRC:c,COPY_DST:i,TEXTURE_BINDING:d}=GPUTextureUsage;if(r.pushErrorScope("validation"),o.configure({device:r,format:a,colorSpace:"srgb",alphaMode:"opaque",usage:l|c,toneMapping:{mode:"extended"}}),await r.popErrorScope()||o.getConfiguration()?.toneMapping?.mode!=="extended")return o.unconfigure(),r.destroy(),null;const p=r.createShaderModule({code:qs}),u=await r.createRenderPipelineAsync({layout:"auto",vertex:{module:p,entryPoint:"vertex"},fragment:{module:p,entryPoint:"present",targets:[{format:a}]}});let v,m,g=!0;function x(b){g&&(g=!1,console.warn("Disabling extended-range presentation",b?.message),t.hidden=!0,n())}r.lost.then(x),r.addEventListener("uncapturederror",b=>x(b.error));function y(b=!1){if(g)try{const P=e.width,z=e.height;(!v||v.width!==P||v.height!==z)&&(t.width=P,t.height=z,v?.destroy(),v=r.createTexture({size:[P,z],format:"rgba8unorm",usage:d|i|l}),m=r.createBindGroup({layout:u.getBindGroupLayout(0),entries:[{binding:0,resource:v.createView()}]})),r.queue.copyExternalImageToTexture({source:e},{texture:v,colorSpace:"srgb"},[P,z]);const k=o.getCurrentTexture(),T=r.createCommandEncoder(),M=T.beginRenderPass({colorAttachments:[{view:k.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});M.setPipeline(u),M.setBindGroup(0,m),M.draw(3),M.end();let S;const A=Math.ceil(P*8/256)*256;if(b&&(S=r.createBuffer({size:A*z,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),T.copyTextureToBuffer({texture:k},{buffer:S,bytesPerRow:A},[P,z])),r.queue.submit([T.finish()]),t.hidden=!1,S)return(async()=>{await S.mapAsync(GPUMapMode.READ);const N=new Uint16Array(S.getMappedRange());let q=0,E=0;for(let U=0;U<z;U++)for(let I=0;I<P;I++){const R=U*A/2+I*4,j=Math.max(N[R],N[R+1],N[R+2]);j>15360&&q++,E=Math.max(E,j)}return S.unmap(),S.destroy(),{format:a,mode:o.getConfiguration().toneMapping.mode,overWhite:q,pixels:P*z,peak:(1+(E&1023)/1024)*2**((E>>10)-15)}})()}catch(P){x(P)}}return{draw:y,hide(){t.hidden=!0}}}const C=e=>document.getElementById(e),Te=C("world"),Me=new URLSearchParams(location.search),Mt=matchMedia("(pointer:coarse)").matches,_=Ss(Mt),De=Me.has("qa"),jo=!(Me.has("clean")||De);let ro,_e=!1,tt;const hn="afterlight-recover";function Rs(){try{const e=JSON.parse(sessionStorage.getItem(hn));if(sessionStorage.removeItem(hn),e&&Date.now()-e.time<12e4)return e}catch{}}const Pt=De?null:Rs();function Fs(e){e.preventDefault(),_e=!0,tt?.pause();for(const t of["intro","panel","edr","pause","torch-toggle"])C(t).hidden=!0;if(C("loading").textContent="Graphics interrupted. Reopening the pool…",C("loader").hidden=!1,C("reopen").hidden=!1,!De&&tt){const{x:t,y:n,z:s}=tt.position,{yaw:o,pitch:r}=tt.motion;try{sessionStorage.setItem(hn,JSON.stringify({time:Date.now(),pose:{x:t,y:n,z:s,yaw:o,pitch:r},torch:_.torch}))}catch{}}}if(!Te)throw new Error("Required game canvas #world is missing from web/index.html");Te.addEventListener("webglcontextlost",Fs);Te.addEventListener("webglcontextrestored",()=>{!De&&!Pt?location.reload():C("loading").textContent="Graphics interrupted. Reload to try again."});C("reopen").onclick=()=>location.reload();function nn(e){jo&&(C("toast").textContent=e,C("toast").classList.add("show"),clearTimeout(ro),ro=setTimeout(()=>C("toast").classList.remove("show"),1350))}function Cs(){return new Promise((e,t)=>{const n=new Worker(new URL(""+new URL("scree.worker-0HoopEZn.js",import.meta.url).href,import.meta.url),{type:"module"});n.onmessage=({data:s})=>{n.terminate(),e(s)},n.onerror=s=>{n.terminate(),t(s)},n.postMessage(null)}).catch(async()=>(await sr(async()=>{const{buildScree:e}=await import("./pool-DNbJjOFX.js").then(t=>t.a3);return{buildScree:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).buildScree())}async function As(){["high","low","balanced","ultra"].includes(Me.get("quality"))&&(_.quality=Me.get("quality"));const e=new Ho({canvas:Te,alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:De});if(!e.extensions.has("EXT_color_buffer_float")&&!e.extensions.has("EXT_color_buffer_half_float"))throw Error("This scene needs a browser with floating-point WebGL 2 color buffers.");const t=new Nt(69,1,.038,148),n=await zr(),s=Cs(),o=pr(n.registry);o.second=qi(),o.atlas.missing&&console.info("New faces using volume lighting",o.atlas.missing),C("progress").style.width="14%",C("loading").textContent="Loading surfaces and light";const r=await Mr(o,e,n,w=>{C("progress").style.width=14+70*w+"%"},Mt&&_.quality==="low");if(_e)return;o.streams=Sr(o),o.scree=await s,C("loading").textContent="Developing the first frame";const a=new Ls(e,o,r,_);let l=!1,c=!1,i=!1,d=0,f=performance.now(),p=0;const u=new Ua(t,Te,[...o.blockers,...o.second.blockers],cr,w=>{l=w,c=!w,document.body.classList.toggle("active",w),C("panel").hidden=w,C("intro").hidden=!0,C("pause").hidden=C("torch-toggle").hidden=!(w&&Mt),w&&Te.focus()});tt=u;const v=Me.get("start"),m=C("arrival");if(m.value="",Object.hasOwn(Gt,v)){const w={passage:"Passage",changing:"Vestiaires",showers:"Douches",slide:"Toboggan",lantern:"Verrière"};Object.hasOwn(w,v)&&m.add(new Option(w[v],v)),m.value=v}function g(){const w=m.value;C("place").textContent=m.selectedOptions[0].text,Object.hasOwn(Gt,w)?u.teleport(Gt[w]):u.reset()}g(),Pt?.pose&&u.teleport(Pt.pose),u.onStep=(w,F,B,V,W)=>{F<-31.8?a.extension.water.step(w,B,F,d,W):a.set.step(w,B,F,d,W)},u.onDrip=(w,F,B)=>a.set.drop(w,B,F,d);const x=[[-7.71,-2.645,-8.49],[-9.57,.025,-24.65],[4.2,.025,-28.45]];let y=1.5,b=0,P=null,z=null;const k=typeof matchMedia==="function"?matchMedia("(dynamic-range: high)"):null;function T(){_.hdr=!!P&&(z??!!k?.matches),_.hdr||P?.hide(),C("hdr").disabled=!P,C("hdr").checked=_.hdr,C("display").textContent="16-bit scene · "+(_.hdr?"Extended HDR output":P?"SDR output":"SDR tone mapping"),p=0}function M(){P=null,T()}async function S(){if(!P&&(k?.matches||De||Me.has("hdr")))try{P=await Ds(Te,C("edr"),M)}catch(w){console.warn("Extended HDR unavailable",w.message)}T()}Me.has("hdr")&&(z=Me.get("hdr")!=="0"),typeof k?.addEventListener==="function"?k.addEventListener("change",S):typeof k?.addListener==="function"&&k.addListener(S),C("hdr").onchange=w=>{z=w.target.checked,T()};const A=()=>{t.aspect=innerWidth/innerHeight,t.fov=t.aspect<1?83:74,a.resize(innerWidth,innerHeight,devicePixelRatio);const w=Math.abs(a.width-innerWidth*devicePixelRatio)<1.1;C("dimensions").textContent=a.width+" × "+a.height+(w?" · Native":" · Scaled"),p=0};A(),window.addEventListener("resize",A);function N(){const w=typeof matchMedia==="function"?matchMedia("(resolution: "+devicePixelRatio+"dppx)"):null,v=()=>{A(),N()};typeof w?.addEventListener==="function"?w.addEventListener("change",v,{once:!0}):typeof w?.addListener==="function"&&w.addListener(v)}N();function q(w){if(d+=w,u.sound.sceneTime=d,l&&u.update(w),l&&!u.audio&&d>y){const F=x[b%3];a.set.drop(...F,d),y=d+1.63+Math.sin(++b*1.617)*.97}a.render(t,d,w),_.hdr&&P.draw()}let E=0;function U(w){if(requestAnimationFrame(U),_e||document.hidden||i||(p||(E=w),!l&&p>15&&(c||w-E>6500||w-f<1e3/12)))return;const F=Math.max(5e-4,Math.min(.1,(w-f)/1e3));f=w,p=l?0:p+1,q(F)}function I(){!l&&!i&&!_e&&u.start()}function R(){l&&u.pause(),c=!0,p=0,C("intro").hidden=!0,C("panel").hidden=!1,C("resume").textContent=d>1?"Resume":"Explore"}C("still").onclick=async()=>{if(i||l)return;i=!0;const w=C("panel");w.setAttribute("aria-busy","true"),w.inert=!0;try{const F=await In(a,t,d,{samples:8,type:"image/jpeg",quality:.96,onProgress:(V,W)=>{C("shutter").textContent="Saving "+V+" / "+W}}),B=document.createElement("a");B.href=URL.createObjectURL(F),B.download="Afterlight-"+new Date().toISOString().slice(0,19).replaceAll(":","-")+".jpg",B.click(),setTimeout(()=>URL.revokeObjectURL(B.href),3e4)}catch(F){nn(F.message)}finally{w.inert=!1,w.removeAttribute("aria-busy"),C("shutter").textContent="Save still",i=!1,p=0}},C("enter").onclick=I,m.onchange=()=>{g(),a.reset(),p=0;const w=new URL(window.location.href);m.value?w.searchParams.set("start",m.value):w.searchParams.delete("start"),history.replaceState(history.state,"",w)},C("resume").onclick=I,C("controls").onclick=R,C("pause").onclick=R,C("close").onclick=I;function j(w){_.torch=w,C("torch").checked=w,C("torch-toggle").setAttribute("aria-pressed",String(w)),u.flashlight(w),a.invalidate(),p=0}C("torch").onchange=w=>j(w.target.checked),C("torch-toggle").onclick=()=>{j(!_.torch),Te.focus()},C("reset").onclick=()=>{g(),j(!1),a.reset(),I()},(Me.has("torch")||Pt?.torch)&&j(!0),Te.addEventListener("click",()=>{l||I()}),C("quality").value=_.quality,C("quality").onchange=w=>{_.quality=w.target.value,A()},C("sharpness").oninput=w=>{_.sharpness=+w.target.value,p=0},C("bodycam").oninput=w=>{_.bodycam=+w.target.value,p=0},C("motion").oninput=w=>{_.motion=+w.target.value,u.setMotion(_.motion)},C("exposure").oninput=w=>{_.exposure=+w.target.value,C("stops").textContent=(_.exposure>0?"+":"")+_.exposure+" EV",p=0},C("sound").onchange=w=>u.setAudio(w.target.checked);for(const w of["gi","air","reflections"])C(w).onchange=F=>{_[w]=+F.target.checked,a.invalidate(),p=0};await S(),Mt&&(C("guide").textContent="Drag left side to walk · Drag right side to look",C("keys").textContent=C("guide").textContent),document.addEventListener("keydown",w=>{_e||i||w.repeat||w.metaKey||w.altKey||w.ctrlKey||(w.code==="Escape"&&!l&&!c&&w.target!==m&&R(),!w.target.matches("input,select,button")&&((w.code==="Enter"||w.code==="Space")&&!l&&(w.preventDefault(),I()),w.code==="KeyG"&&(_.gi=1-_.gi,C("gi").checked=!!_.gi,a.invalidate(),p=0,nn(_.gi?"Bounced light on":"Bounced light off")),(w.code==="KeyF"&&!w.shiftKey||w.code==="KeyL")&&(w.preventDefault(),j(!_.torch)),w.code==="KeyF"&&w.shiftKey&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>nn("Full screen unavailable")))))}),C("progress").style.width="95%",await new Promise(w=>requestAnimationFrame(w)),!_e&&(q(0),C("loader").hidden=!0,C("intro").hidden=!jo,De&&(window.afterlight={world:o,renderer:e,camera:t,pipeline:a,walker:u,s:_,draw:q,photograph:(w,F)=>In(a,t,w,F),async checkHDR(){if(!P)return null;const w=_.hdr;_.hdr=!0,a.render(t,d,1/60);const F=await P.draw(!0);return _.hdr=w,w||P.hide(),F},pose(w,F,B,V,W,J=0){t.position.set(w,F,B),t.rotation.set(W,V,J,"YXZ"),a.reset()},render(w=1,F=1/60){for(let B=0;B<w;B++)q(F);return a.stats},resize:A}),Me.has("android")&&(window.DystopiaAndroidGame=Object.freeze({walker:u,teleport:pose=>u.teleport(pose),reset:()=>u.reset(),getPose:()=>({x:u.position.x,y:u.position.y,z:u.position.z,yaw:u.yaw,pitch:u.pitch})}),window.dispatchEvent(new Event("dystopia:engine-ready"))),(!De||Me.has("auto"))&&requestAnimationFrame(U),console.info("Afterlight ready",o.summary,a.stats))}As().catch(e=>{console.error(e),C("loading").textContent=e.message,C("reopen").hidden=!1,C("loader").hidden=!1});
