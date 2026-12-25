// Works out every picture from the steps in toys.mjs: what is already together, what gets added, and from where.
import {load,pose,scene,part,at,text,arrow,call,svg,dot,cross,norm,add,mul,RED} from './draw.mjs';
import TOYS from './toys.mjs';
const LOW=36; // a moment with the rods near their lowest
const points=p=>{ // evenly spread over the surface, so big flat faces count too
 const o=[];for(const{v}of p.T){const[a,b,c]=v.map(i=>p.V[i]),n=Math.min(12,Math.max(1,Math.ceil(Math.max(...[0,1,2].map(i=>Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i]-c[i]),Math.abs(b[i]-c[i]))))/2.5)));
  for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,w=j/n,t=1-u-w;o.push([0,1,2].map(k=>a[k]*t+b[k]*u+c[k]*w))}}return o};
// How far `moving` has to go along dir to be clear of everything standing in its way
function clearance(moving,still,dir,gap){
 const d=norm(dir),x=norm(cross(Math.abs(d[2])>.9?[1,0,0]:[0,0,1],d)),y=cross(d,x),key=p=>Math.round(dot(p,x)/3)+','+Math.round(dot(p,y)/3),top=new Map();
 for(const s of still)for(const p of points(s)){const k=key(p),h=dot(p,d);if(!(top.get(k)>=h))top.set(k,h)}
 let m=0;for(const s of moving)for(const p of points(s)){const h=top.get(key(p));if(h!=null)m=Math.max(m,h-dot(p,d))}
 return m+gap}
export function figures(id){
 const t=TOYS[id],D=load(t.model,t.soft),F={},ids=D.bodies.map(b=>b.id),comp=new Map(ids.map(i=>[i,new Set([i])]));
 const join=(a,b)=>{const u=new Set([...comp.get(a),...comp.get(b)]);u.forEach(i=>comp.set(i,u))};
 join('crank','knob');(t.join||[]).forEach(p=>join(...p));
 const spin=P=>{const x=62,r=36,p=a=>P([x,-r*Math.cos(a*Math.PI/180),118+r*Math.sin(a*Math.PI/180)]),L=[];for(let a=-50;a<=58;a+=4)L.push(p(a));const d='M'+L.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L');
  return`<path fill="none" stroke="#fff" stroke-width="9.5" d="${d}"/><path fill="none" stroke="${RED}" stroke-width="6.5" d="${d}"/>`+arrow(p(54),p(80),{w:6.5})};
 // Names down the right-hand side, each with a line to the part's nearest visible bit
 const names=(P,parts,view,W,custom={})=>{const seen=new Map();for(const p of parts){const n=custom[p.name]||t.names[p.name];if(!n)continue;seen.has(n)?seen.get(n).push(p):seen.set(n,[p])}
  const L=[...seen].map(([n,ps])=>{let best,bs=-1e9;for(const p of ps){const c=p.V.reduce((a,v)=>add(a,v),[0,0,0]).map(v=>v/p.V.length),pc=P(c);for(const v of p.V){const q=P(v),s=dot(v,norm(view))-.55*Math.hypot(q[0]-pc[0],q[1]-pc[1])+.25*q[0];if(s>bs){bs=s;best=q}}}return{n:n+(ps.length>1?' ×'+ps.length:''),p:best,y:best[1]}}).sort((a,b)=>a.y-b.y);
  for(let i=1;i<L.length;i++)L[i].y=Math.max(L[i].y,L[i-1].y+(L[i-1].n.length>15?46:27));
  return L.map(l=>call(l.p,W-142,l.y+6,l.n.length>15?l.n.replace(/ (?=\S+$)/,'\n').split('\n'):l.n,{a:'start',size:18})).join('')};
 t.steps.forEach((s,n)=>{
  pose(s.pose??0);const view=s.view||t.view,W=520;
  if(s.show){const list=s.show=='built'?[...comp.get('stand')]:s.show,parts=list.map(i=>part(i));
   F[n+1]=[scene({w:W,maxh:s.color?640:480,from:view,pad:[24,s.label?170:120,20,s.label?20:120],parts,alt:s.t+': '+(s.show=='built'?'everything put together so far, with an arrow showing the crank turning.':'the parts for this step.'),over:P=>(s.spin?spin(P):'')+(s.label?names(P,parts,view,W,s.label):'')})];return}
  const before=new Map(comp),groups=[];
  for(const[adds,on,dir]of s.moves){
   const mv=new Set(adds.flatMap(a=>[...comp.get(a)])),base=[...before.get(on)];
   let g=groups.find(g=>g.parts.has(on));if(!g){g={parts:new Map(base.map(i=>[i,part(i,{ghost:true})])),arrows:[]};groups.push(g)}
   const put=[...mv].map(i=>part(i,s.trial?{pose:LOW}:{})),k=clearance(put,[...g.parts.values()],dir,9),off=mul(norm(dir),k),moved=[...mv].map(i=>part(i,{move:off,...(s.trial?{pose:LOW}:{})}));
   moved.forEach(p=>g.parts.set(p.name,p));g.arrows.push({dir:norm(dir),k,parts:moved});
   if(!s.trial)adds.forEach(a=>join(a,on))}
  F[n+1]=groups.map(g=>{const fresh=g.arrows.flatMap(a=>a.parts),big=fresh.filter(p=>adds1(s).includes(p.name));
   return scene({w:W,maxh:groups.length>1?360:560,from:view,pad:[30,156,30,44],parts:[...g.parts.values()],alt:`${s.t}: ${[...new Set(big.map(p=>t.names[p.name]).filter(Boolean))].join(', ').toLowerCase()} going onto the ${(t.names[s.moves[0][1]]||'').toLowerCase()}.`,
    over:P=>{const by=new Map();for(const a of g.arrows){const k=a.dir.map(v=>v.toFixed(2)).join();by.has(k)?by.get(k).parts.push(...a.parts):by.set(k,{dir:a.dir,k:a.k,parts:[...a.parts]})}
     let o='';for(const a of by.values()){const o0=P([0,0,0]),q=P(mul(a.dir,-1)),dx=q[0]-o0[0],dy=q[1]-o0[1],l=Math.hypot(dx,dy),u=[dx/l,dy/l];let n=[-u[1],u[0]];if(Math.abs(u[1])>.7?n[0]>0:n[1]>0)n=[-n[0],-n[1]];
      let side=-1e9,lo=1e9,hi=-1e9;for(const p of a.parts)for(const v of p.V){const q=P(v);side=Math.max(side,q[0]*n[0]+q[1]*n[1]);const h=q[0]*u[0]+q[1]*u[1];lo=Math.min(lo,h);hi=Math.max(hi,h)}
      const len=Math.min(58,Math.max(34,a.k*l*.8)),m=Math.max(lo,hi-(hi-lo)*.5-len/2),c=side+15,A=[u[0]*m+n[0]*c,u[1]*m+n[1]*c];o+=arrow(A,[A[0]+u[0]*len,A[1]+u[1]*len],{w:7})}
     return o+names(P,big,view,W,s.say)}})})});
 return F}
const adds1=s=>s.moves.flatMap(m=>m[0]);
// One small picture of each different part
export function partsGrid(id){
 const t=TOYS[id],D=load(t.model,t.soft),by=new Map();for(const b of D.bodies)by.has(b.file)?by.get(b.file).n++:by.set(b.file,{b,n:1});
 const list=[...by.values()].filter(({b})=>t.names[b.id]&&b.id!='knob'),c=4,cw=190,h=176;
 return svg(c*cw,Math.ceil(list.length/c)*h,list.map(({b,n},i)=>{const isCrank=b.id=='crank',legs=b.id.startsWith('legs['),ids=isCrank?['crank','knob']:legs?['legs[0].thigh','legs[0].shin']:[b.id];
  const s=scene({w:220,maxh:150,pad:[6,6,6,6],parts:ids.map(i=>part(i,{pose:0})),from:/cam|rod|bar|crank|leg/.test(b.id)?[.85,-.45,.35]:/^cap|pin/.test(b.id)?[-.8,-.5,.4]:[.45,-.85,.35],alt:''});
  const v=s.match(/viewBox="0 0 (\S+) (\S+)"/),k=Math.min((cw-24)/v[1],124/v[2]),w=v[1]*k,ht=v[2]*k,x=i%c*cw,y=Math.floor(i/c)*h;
  return`<svg x="${x+(cw-w)/2}" y="${y+10+(124-ht)/2}" width="${w}" height="${ht}" viewBox="0 0 ${v[1]} ${v[2]}">${s.replace(/^<svg[^>]*>/,'')}`+text(x+cw/2,y+158,(isCrank?'Crank with knob':t.names[b.id])+' ×'+n,{a:'middle',size:16,w:700})}).join(''),'The printed parts with their names.')}
// The finished toy through one whole turn, 48 pictures of the same size
export function turn(id,w,h,which=[...Array(48).keys()]){
 const t=TOYS[id],D=load(t.model,t.soft),ids=D.bodies.map(b=>b.id),extra=[];
 for(let i=0;i<48;i+=2)for(const j of ids){const p=part(j,{pose:i});for(let k=0;k<p.V.length;k+=7)extra.push(p.V[k])}
 return which.map(i=>{pose(i);return scene({w,maxh:h,from:t.view,pad:[8,8,8,8],parts:ids.map(j=>part(j)),extra,alt:''})})}
