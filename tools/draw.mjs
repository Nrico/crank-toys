// Turns a toy's CAD model into SVG line drawings: flat fills, true edges, hidden lines removed.
import fs from 'node:fs';import zlib from 'node:zlib';
let D,SCULPT=[],frame=0;
export const load=(name,sculpt=[])=>{D=JSON.parse(zlib.gunzipSync(fs.readFileSync(import.meta.dirname+'/models/'+name+'.json.gz')));SCULPT=sculpt;frame=0;for(const k in shapes)delete shapes[k];return D};
// Which moment of the crank's turn to draw, out of D.poses
export const pose=i=>{frame=i};
const f32=s=>{const b=Buffer.from(s,'base64');return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
const u32=s=>{const b=Buffer.from(s,'base64');return new Uint32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],norm=a=>mul(a,1/(Math.hypot(...a)||1));
export const INK='#1c1d1f',NEW='#ffcf1f',RED='#d8321f',STEEL='#dfe3e6';
function mesh(pos,idx,face){ // weld corners, keep triangles
 const key=new Map(),V=[],map=[];for(let i=0;i<pos.length;i+=3){const k=[0,1,2].map(j=>Math.round(pos[i+j]*500)).join();let n=key.get(k);if(n==null){n=V.length;key.set(k,n);V.push([pos[i],pos[i+1],pos[i+2]])}map.push(n)}
 const T=[];for(let i=0;i<idx.length;i+=3){const a=map[idx[i]],b=map[idx[i+1]],c=map[idx[i+2]];if(a==b||b==c||a==c)continue;const n=cross(sub(V[b],V[a]),sub(V[c],V[a]));if(Math.hypot(...n)<1e-7)continue;T.push({v:[a,b,c],n:norm(n),f:face?face(i):0})}
 return{V,T}}
const shapes={};
const shapeOf=b=>shapes[b.shape]??=mesh(f32(D.shapes[b.shape].positions),u32(D.shapes[b.shape].indices));
export const at=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
export function part(id,o={}){ // o: low (wings-down pose), move, turn(point)->point, color, ghost
 const b=D.bodies.find(b=>b.id==id);if(!b)throw id;const s=shapeOf(b),m=D.poses[o.pose??frame][D.bodies.indexOf(b)];
 let V=s.V.map(p=>at(m,p));if(o.turn)V=V.map(o.turn);if(o.move)V=V.map(p=>add(p,o.move));
 return{V,T:s.T.map(t=>({v:t.v,c:o.color||b.color})),ghost:o.ghost,soft:SCULPT.includes(b.file),name:id}}
export function raw(V,T,color,o={}){return{V,T:T.map(v=>({v,c:color})),ghost:o.ghost}}
export function box(c,s,color,o={}){const V=[];for(const z of[-.5,.5])for(const y of[-.5,.5])for(const x of[-.5,.5])V.push([c[0]+x*s[0],c[1]+y*s[1],c[2]+z*s[2]]);
 const q=[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]];return raw(V,q.flatMap(([a,b,c,d])=>[[a,b,c],[a,c,d]]),color,o)}
export function lathe(o,dir,prof,color,n=28){const z=norm(dir),x=norm(cross(Math.abs(z[2])>.9?[1,0,0]:[0,0,1],z)),y=cross(z,x),V=[],T=[];
 prof.forEach(([r,h])=>{for(let i=0;i<n;i++){const a=i/n*6.283185;V.push(add(o,add(mul(z,h),add(mul(x,r*Math.cos(a)),mul(y,r*Math.sin(a))))))}});
 for(let k=0;k+1<prof.length;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=k*n+i,b=k*n+j,c=a+n,d=b+n;T.push([a,b,d],[a,d,c])}
 return{V,T:T.map(v=>({v,c:color}))}}
// Pan-head screw: o is under the head, dir points to the tip
export function screw(o,dir,len,color=STEEL,d=2){const p=[[.02,-1.5],[1.3,-1.5],[1.9,-.9],[1.9,0],[.85,0]];for(let h=.4;h<len-1;h+=.75)p.push([.72*d/2,h],[d/2,h+.38]);p.push([.7*d/2,len-.9],[.02,len]);return lathe(o,dir,p,color,24)}
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const shade=(c,k)=>'#'+hex(c).map(v=>Math.round(k<1?v*k:v+(255-v)*(k-1)).toString(16).padStart(2,'0')).join('');
export const BG='#e6e9e4';const ghosted=c=>{const g=hex(BG);return'#'+hex(c).map((v,i)=>Math.round(v*.2+g[i]*.8).toString(16).padStart(2,'0')).join('')};
const SS=4;
function dp(p,e){if(p.length<3)return p;const keep=new Uint8Array(p.length);keep[0]=keep[p.length-1]=1;const st=[[0,p.length-1]];while(st.length){const[a,b]=st.pop();let m=0,mi=0;const[ax,ay]=p[a],dx=p[b][0]-ax,dy=p[b][1]-ay,l=Math.hypot(dx,dy);for(let i=a+1;i<b;i++){const q=l?Math.abs((p[i][0]-ax)*dy-(p[i][1]-ay)*dx)/l:Math.hypot(p[i][0]-ax,p[i][1]-ay);if(q>m){m=q;mi=i}}if(m>e){keep[mi]=1;st.push([a,mi],[mi,b])}}return p.filter((_,i)=>keep[i])}
function trace(lab,W,H,e){ // borders of every label as closed loops
 const next=new Map(),out=new Map(),L=(x,y)=>x<0||y<0||x>=W||y>=H?0:lab[y*W+x],N=W+1;
 const put=(l,a,b)=>{let m=next.get(l);if(!m)next.set(l,m=new Map());const q=m.get(a);q?q.push(b):m.set(a,[b])};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const l=lab[y*W+x];if(!l)continue;if(L(x,y-1)!=l)put(l,y*N+x,y*N+x+1);if(L(x+1,y)!=l)put(l,y*N+x+1,(y+1)*N+x+1);if(L(x,y+1)!=l)put(l,(y+1)*N+x+1,(y+1)*N+x);if(L(x-1,y)!=l)put(l,(y+1)*N+x,y*N+x)}
 for(const[l,m]of next){const loops=[];while(m.size){const s=m.keys().next().value;let c=s,pr=0;const p=[];do{p.push([c%N,Math.floor(c/N)]);const q=m.get(c);let i=0;if(q.length>1){i=q.findIndex(n=>{const d=n-c;return pr==1?d==N:pr==N?d==-1:pr==-1?d==-N:d==1});if(i<0)i=0}const n=q.splice(i,1)[0];if(!q.length)m.delete(c);pr=n-c;c=n}while(c!=s&&m.has(c));
   if(p.length<14)continue;const h=p.length>>1;loops.push([...dp(p.slice(0,h+1),e).slice(0,-1),...dp([...p.slice(h),p[0]],e).slice(0,-1)])}
  out.set(l,loops)}
 return out}
const r1=v=>+(v/SS).toFixed(1);
const pathOf=(ls,z)=>ls.map(l=>{let s='M'+r1(l[0][0])+' '+r1(l[0][1]),x=r1(l[0][0]),y=r1(l[0][1]);for(let i=1;i<l.length;i++){const a=r1(l[i][0]),b=r1(l[i][1]),dx=+(a-x).toFixed(1),dy=+(b-y).toFixed(1);if(!dx&&!dy)continue;s+=(i==1||1?'l':'')+dx+(dy<0?'':' ')+dy;x=a;y=b}return s+(z?'z':'')}).join('');
export function smooth(p,n=10){const o=[];for(let i=0;i+1<p.length;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}o.push(p.at(-1));return o}
/* scene: {parts, from:[toward camera], up, w, pad:[t,r,b,l], extra:[points kept in frame], wires:[{p,color,d}], over(P,k)->svg, under(P,k)->svg, alt} */
export function scene(s){
 const t=norm(s.from),up=s.up||[0,0,1],r=norm(cross(up,t)),u=cross(t,r),W=s.w||480,[pt,pr,pb,pl]=s.pad||[20,20,20,20];
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const see=p=>{const x=dot(p,r),y=-dot(p,u);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)};
 s.parts.forEach(b=>b.V.forEach(see));(s.extra||[]).forEach(see);(s.wires||[]).forEach(w=>w.p.forEach(see));
 let k=s.scale||(W-pl-pr)/(x1-x0);if(s.maxh)k=Math.min(k,(s.maxh-pt-pb)/(y1-y0));let ox=pl+((W-pl-pr)-(x1-x0)*k)/2-x0*k,oy=pt-y0*k,H=Math.ceil(pt+pb+(y1-y0)*k);
 if(s.focus){H=s.h;ox=W/2-dot(s.focus,r)*k;oy=H/2+dot(s.focus,u)*k}
 const P=p=>[dot(p,r)*k+ox,-dot(p,u)*k+oy],w=W*SS,h=H*SS,Z=new Float32Array(w*h).fill(1e9),C=new Uint16Array(w*h),B=new Uint16Array(w*h),cols=[null],ci=new Map();
 const light=norm(add(add(mul(t,.5),mul(u,.95)),mul(r,-.45)));
 const pb2=s.parts.map((b,bi)=>{const Q=b.V.map(p=>{const q=P(p);return[q[0]*SS,q[1]*SS,-dot(p,t)]});
  const N=b.T.map(({v})=>norm(cross(sub(b.V[v[1]],b.V[v[0]]),sub(b.V[v[2]],b.V[v[0]]))));
  b.T.forEach(({v,c},ti)=>{const[a,q,d]=v.map(i=>Q[i]),n=N[ti],ar=(q[0]-a[0])*(d[1]-a[1])-(q[1]-a[1])*(d[0]-a[0]);if(Math.abs(ar)<1e-6)return;if(dot(n,t)<=0)return;
   const lv=Math.round((dot(n,light)*.5+.5)*6)/6,cc=b.ghost&&c==INK?INK:shade(b.ghost?ghosted(c):c,b.ghost?.94+.1*lv:.62+.52*lv);let id=ci.get(cc);if(!id){id=cols.push(cc)-1;ci.set(cc,id)}
   const X0=Math.max(0,Math.floor(Math.min(a[0],q[0],d[0]))),X1=Math.min(w-1,Math.ceil(Math.max(a[0],q[0],d[0]))),Y0=Math.max(0,Math.floor(Math.min(a[1],q[1],d[1]))),Y1=Math.min(h-1,Math.ceil(Math.max(a[1],q[1],d[1])));
   for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const px=x+.5,py=y+.5,w0=((q[0]-px)*(d[1]-py)-(q[1]-py)*(d[0]-px))/ar,w1=((d[0]-px)*(a[1]-py)-(d[1]-py)*(a[0]-px))/ar,w2=1-w0-w1;if(w0<-1e-6||w1<-1e-6||w2<-1e-6)continue;const z=w0*a[2]+w1*q[2]+w2*d[2],i=y*w+x;if(z<Z[i]-1e-4){Z[i]=z;C[i]=id;B[i]=bi+1}}});
  return{Q,N}});
 const seen=(x,y,z,bias=.3)=>{let n=0;x|=0;y|=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const a=x+i,c=y+j;if(a<0||c<0||a>=w||c>=h||Z[c*w+a]>=z-bias)n++}return n>=3};
 const lines={new:[],ghost:[]};
 s.parts.forEach((b,bi)=>{const{Q,N}=pb2[bi],E=new Map();b.T.forEach(({v},ti)=>{for(let i=0;i<3;i++){const a=v[i],c=v[(i+1)%3],q=a<c?a+'_'+c:c+'_'+a;const e=E.get(q);e?e.push(ti):E.set(q,[ti])}});
  const segs=[];for(const[q,ts]of E){const F=ts.map(i=>dot(N[i],t)>1e-4);if(!F.some(x=>x))continue;let ok=ts.length!=2;if(!ok){const cr=dot(N[ts[0]],N[ts[1]]);ok=cr<(b.soft?.8:.9)||F[0]!=F[1]}if(!ok)continue;
   const[a,c]=q.split('_').map(i=>Q[i]),len=Math.hypot(c[0]-a[0],c[1]-a[1]);if(len<1.5)continue;const n=Math.max(1,Math.ceil(len/3));let run=null;
   for(let i=0;i<=n;i++){const f=i/n,p=[a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f],v=seen(p[0],p[1],a[2]+(c[2]-a[2])*f);if(v){run?run[1]=p:run=[p,p]}if((!v||i==n)&&run){if(Math.hypot(run[1][0]-run[0][0],run[1][1]-run[0][1])>4||len<5)segs.push(run);run=null}}}
  // join end to end
  const K=p=>Math.round(p[0])+','+Math.round(p[1]),ends=new Map();segs.forEach((g,i)=>g.forEach(p=>{const q=K(p);ends.has(q)?ends.get(q).push(i):ends.set(q,[i])}));const used=new Uint8Array(segs.length),out=b.ghost?lines.ghost:lines.new;
  segs.forEach((g,i)=>{if(used[i])return;used[i]=1;const c=[g[0],g[1]];for(;;){const n=(ends.get(K(c.at(-1)))||[]).find(j=>!used[j]);if(n==null)break;used[n]=1;const[a,d]=segs[n];c.push(K(a)==K(c.at(-1))?d:a)}out.push(dp(c,.8))})});
 const fill=trace(C,w,h,.9),edge=trace(B,w,h,.9);let g='';
 for(const[id,ls]of fill)if(ls.length)g+=`<path fill="${cols[id]}" stroke="${cols[id]}" d="${pathOf(ls,1)}"/>`;
 const eg=[],en=[];for(const[id,ls]of edge)(s.parts[id-1].ghost?eg:en).push(...ls);
 const ln=(d,c,sw)=>d.length?`<path fill="none" stroke="${c}" stroke-width="${sw}" d="${d}"/>`:'';
 let body=`<g stroke-width=".7" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd">${g}${ln(pathOf(lines.ghost),'#8d9396',.6)}${ln(pathOf(eg,1),'#7b8185',.9)}${ln(pathOf(lines.new),INK,.75)}${ln(pathOf(en,1),INK,1.35)}</g>`;
 // Wires sit in front of or behind the parts
 let ws='';for(const q of s.wires||[]){const pts=smooth(q.p,q.n||12),runs=[];let run=null;pts.forEach((p,i)=>{const[x,y]=P(p),v=q.top||seen(x*SS,y*SS,-dot(p,t),(q.d||1.2)+.6);if(v){run?run.push([x*SS,y*SS]):run=[[x*SS,y*SS]]}if((!v||i==pts.length-1)&&run){if(run.length>1)runs.push(dp(run,.6));run=null}});const d=pathOf(runs),wd=(q.d||1.2)*k;ws+=`<path fill="none" stroke-linejoin="round" stroke="${q.ghost?'#7b8185':INK}" stroke-width="${(wd+1.7).toFixed(1)}" d="${d}"/><path fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="${q.color}" stroke-width="${wd.toFixed(1)}" d="${d}"/>`}
 return svg(W,H,(s.under?s.under(P,k):'')+body+ws+(s.over?s.over(P,k):''),s.alt)}
export const svg=(W,H,x,alt)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt.replace(/"/g,'&quot;')}">${x}</svg>`;
// ---- marks drawn on top
const q=v=>(+v).toFixed(1);
export const text=(x,y,s,o={})=>`<text x="${q(x)}" y="${q(y)}" font-size="${o.size||16}" font-weight="${o.w||600}" text-anchor="${o.a||'start'}" fill="${o.c||INK}">${s}</text>`;
export const arrow=(a,b,o={})=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),x=dx/l,y=dy/l,w=o.w||7,hw=w*1.35,hl=w*2.1,c=[b[0]-x*hl,b[1]-y*hl],p=(m,s,n)=>q(m[0]-y*n*s)+' '+q(m[1]+x*n*s);return`<path fill="${o.c||RED}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" d="M${p(a,1,w/2)}L${p(c,1,w/2)}L${p(c,1,hw)}L${q(b[0])} ${q(b[1])}L${p(c,-1,hw)}L${p(c,-1,w/2)}L${p(a,-1,w/2)}z"/>`};
export const dash=(a,b)=>`<path fill="none" stroke="#5c6265" stroke-width="1" stroke-dasharray="4 3.5" d="M${q(a[0])} ${q(a[1])}L${q(b[0])} ${q(b[1])}"/>`;
// Label at x,y with a line to the point
export const call=(p,x,y,s,o={})=>{const L=[].concat(s),a=o.a||(x>p[0]?'start':'end'),sz=o.size||16,wd=Math.max(...L.map(l=>l.length))*sz*.5,x0=a=='start'?x:a=='end'?x-wd:x-wd/2,x1=x0+wd,y0=y-sz*.85,y1=y+(L.length-1)*sz*1.12+sz*.3,
 g=4,out=p[0]<x0-g?[x0-g,Math.min(y1-sz*.4,Math.max(y0+sz*.5,p[1]))]:p[0]>x1+g?[x1+g,Math.min(y1-sz*.4,Math.max(y0+sz*.5,p[1]))]:[p[0],p[1]<y0?y0-g:y1+g],ex=out[0],ey=out[1];
 return`<path fill="none" stroke="#fff" stroke-width="3.4" d="M${q(ex)} ${q(ey)}L${q(p[0])} ${q(p[1])}"/><path fill="none" stroke="${INK}" stroke-width="1.1" d="M${q(ex)} ${q(ey)}L${q(p[0])} ${q(p[1])}"/><circle cx="${q(p[0])}" cy="${q(p[1])}" r="2.8" fill="${INK}" stroke="#fff"/>`+(o.mute?[]:L).map((l,i)=>text(x,y+i*sz*1.12,l,{...o,a})).join('')};
export const badge=(x,y,n,o={})=>`<circle cx="${q(x)}" cy="${q(y)}" r="${o.r||13}" fill="${o.f||INK}" stroke="#fff" stroke-width="1.5"/>`+text(x,y+5.4,n,{a:'middle',c:o.c||'#fff',w:700});
export const tag=(p,x,y,n,o={})=>`<path stroke="${INK}" stroke-width="1.1" d="M${q(x)} ${q(y)}L${q(p[0])} ${q(p[1])}"/><circle cx="${q(p[0])}" cy="${q(p[1])}" r="2.6" fill="${INK}" stroke="#fff"/>`+badge(x,y,n,o);
