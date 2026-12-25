// Every picture in the snowy owl instructions. Millimetres, the owl's face is toward -Y, up is +Z, +X is on your right when you face the owl.
import {load,pose,scene,part as part0,svg,text,arrow,call,dash,INK,RED} from './draw.mjs';
import TOYS from './toys.mjs';
// Pictures normally show the wings up; {low:1} shows them down.
const part=(i,o={})=>part0(i,o.low?{...o,pose:0}:o);
const g={ghost:true},P_=(l,o)=>l.map(i=>part(i,o)),mv=(x,y,z,o={})=>({move:[x,y,z],...o});
const R=(P,p,dx,dy,t,o={})=>{const q=P(p);return call(q,q[0]+dx,q[1]+dy,t,{size:19,...o})};
const S_={a:'start',size:19},E_={a:'end',size:19},M_={a:'middle',size:19};
const cams=['flap_cams[0]','flap_cams[1]'],crank=['crank','knob'],shaft=['bar',...cams,...crank,'cap'],rods=['flap_rods[0]','flap_rods[1]'];
const face=['eyes','pupils[0]','pupils[1]','beak'],wr=['wing_right','tips_right'],wl=['wing_left','tips_left'],bird=['owl',...face],base=['stand',...shaft];
// A curved arrow round the crank
const spin=(P,z=118,x=62,r=36,a0=-50,a1=70)=>{const pt=a=>P([x,-r*Math.cos(a*Math.PI/180),z+r*Math.sin(a*Math.PI/180)]),L=[];for(let a=a0;a<=a1-12;a+=4)L.push(pt(a));const d='M'+L.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L');
 return`<path fill="none" stroke="#fff" stroke-width="9.5" d="${d}"/><path fill="none" stroke="${RED}" stroke-width="6.5" d="${d}"/>`+arrow(pt(a1-16),pt(a1+8),{w:6.5})};
const F={};

F.exploded=()=>scene({w:620,from:[.4,-.9,.3],pad:[14,74,14,74],
 parts:[part('stand'),part('bar',mv(0,-58,0)),part(cams[0],mv(34,-58,0)),part(cams[1],mv(-34,-58,0)),...P_(crank,mv(62,-58,0)),part('cap',mv(-62,-58,0)),part('perch',mv(0,0,42)),...P_(rods,mv(0,0,108)),part('owl',mv(0,0,138)),part('eyes',mv(0,-34,138)),...P_(['pupils[0]','pupils[1]'],mv(0,-60,138)),part('beak',mv(0,-60,120)),part(wr[0],mv(56,0,138)),part(wr[1],mv(56,40,160)),part(wl[0],mv(-116,0,138)),part(wl[1],mv(-116,40,160))],
 alt:'Exploded view with every part named. From the top: dark feathers, wings, owl, eyes, pupils, beak, rods, log, cams with the shaft bar, crank and end cap, and the frame with its grip.',
 over:P=>R(P,[6,6,415],24,-24,'Owl',S_)+R(P,[-17,-54,394],-22,-46,'Eyes',E_)+R(P,[-11,-83,389],-50,46,'Pupil ×2',E_)+R(P,[0,-86,364],-54,58,'Beak',E_)
 +R(P,[-181,40,440],110,-14,'Dark feathers ×2',S_)+R(P,[121,0,372],-4,84,'Wing ×2',M_)+R(P,[18.5,0,275],110,10,'Rod ×2',S_)+R(P,[31,20,206],90,0,'Log',S_)+R(P,[100,-58,132],20,-50,['Crank','and knob'],M_)+R(P,[56,-58,104],70,56,'Cam ×2',S_)+R(P,[-6,-58,114],-90,76,'Shaft bar',E_)+R(P,[-96,-58,108],-20,46,'End cap',E_)+R(P,[17,0,40],90,24,'Frame',S_)});
const V=[.6,-.8,.45],th=(l,from=V,o={})=>scene({w:220,maxh:150,pad:[6,6,6,6],parts:P_(l),from,alt:'',...o});
const items=[[()=>th(['stand']),'Frame ×1'],[()=>th(['perch']),'Log ×1'],[()=>th(['owl']),'Owl ×1'],[()=>th([wr[0]],[.2,-1,.15]),'Wing ×2'],[()=>th([wr[1]],[.2,1,.15]),'Dark feathers ×2'],[()=>th([rods[0]],[.8,-.6,.2]),'Rod ×2'],[()=>th([cams[0]],[.8,-.5,.4]),'Cam ×2'],[()=>th(['bar'],[.5,-.8,.5]),'Shaft bar ×1'],[()=>th(crank,[.8,-.5,.4]),'Crank with knob ×1'],[()=>th(['cap'],[-.8,-.5,.4]),'End cap ×1'],[()=>th(['eyes'],[.3,-.9,.35]),'Eyes ×1'],[()=>th(['pupils[0]'],[.8,-.6,.4]),'Pupil ×2'],[()=>th(['beak'],[.8,-.6,.3]),'Beak ×1']];
F.printed=()=>{const c=3,cw=200,h=188;return svg(c*cw,Math.ceil(items.length/c)*h,items.map(([f,n],i)=>{const s=f(),v=s.match(/viewBox="0 0 (\S+) (\S+)"/),k=Math.min((cw-20)/v[1],136/v[2]),w=v[1]*k,ht=v[2]*k,last=i==items.length-1?cw:0,x=i%c*cw+last,y=Math.floor(i/c)*h;return`<svg x="${x+(cw-w)/2}" y="${y+10+(136-ht)/2}" width="${w}" height="${ht}" viewBox="0 0 ${v[1]} ${v[2]}">${s.replace(/^<svg[^>]*>/,'')}`+text(x+cw/2,y+172,n,{a:'middle',size:19,w:700})}).join(''),'The printed parts with their names. They are not drawn to the same scale.')};

// 1 free the knob, try the rods
F.s1=()=>scene({w:480,maxh:330,parts:P_(crank,{low:1}),from:[.75,-.62,.25],pad:[24,170,24,20],alt:'The crank with its knob. The knob turns inside the crank.',over:P=>R(P,[66,-8,150],74,-6,['Twist the knob','until it spins'],S_)+R(P,[42,-8,112],96,6,'Crank',S_)});
F.s1b=()=>scene({w:480,maxh:420,parts:[part('stand'),part(rods[0],mv(0,0,52))],from:[.6,-.75,.62],pad:[30,130,20,110],alt:'A rod above its slot in the top of the box.',over:P=>arrow(P([15.5,-34,222]),P([15.5,-34,190]),{w:8})+R(P,[18.5,0,235],50,-10,['Rod','should drop','by itself'],S_)+R(P,[-15.5,0,150],-60,-40,['Slot in','the box'],E_)});
// 2 cams
F.s2=()=>scene({w:480,parts:[part('bar'),part(cams[0],mv(46,0,0)),part(cams[1],mv(-46,0,0))],from:[.45,-.8,.4],pad:[70,44,56,44],alt:'A cam on each side of the shaft bar, with their round ends facing out.',under:P=>dash(P([-94,0,118]),P([94,0,118])),over:P=>arrow(P([64,-34,118]),P([40,-34,118]),{w:7})+arrow(P([-64,-34,118]),P([-40,-34,118]),{w:7})+R(P,[75,0,125.5],-20,-78,['Round','end out'],M_)+R(P,[-75,0,125.5],4,-70,['Round','end out'],M_)+R(P,[0,0,122],0,-60,'Shaft bar',M_)});
F.s2b=()=>scene({w:480,h:320,scale:5,focus:[0,2,120],parts:[part('bar',mv(0,-26,0,{low:1})),part(cams[0],mv(0,18,0,{low:1}))],from:[1,0,0],alt:'The shaft bar and a cam seen from the end. The bar has one flattened corner, and so does the hole in the cam.',over:P=>text(P([40,-26,0])[0],306,'End of the bar',M_)+text(P([40,18,0])[0],306,'Hole in the cam',M_)+R(P,[41,-26,121.8],0,-66,['Flattened','corner'],M_)+R(P,[34,18,122],-62,-86,['Flattened','corner'],{a:'middle'})});
// 3 crank and cap
F.s3=()=>scene({w:480,parts:[...P_(['bar',...cams],{ghost:true,low:1}),...P_(crank,mv(32,0,0,{low:1})),part('cap',mv(-32,0,0,{low:1}))],from:[.45,-.8,.4],pad:[70,40,44,66],alt:'The crank lines up with one end of the shaft bar and the end cap with the other.',over:P=>arrow(P([94,-24,108]),P([68,-24,108]),{w:7})+arrow(P([-88,-24,104]),P([-64,-24,104]),{w:7})+R(P,[69,-6,140],-46,-30,'Crank',E_)+R(P,[-69,0,131],0,-46,'End cap',M_)});
// 4 shaft into the box
F.s4=()=>scene({w:480,maxh:520,parts:[part('stand',g),...P_(shaft,mv(0,-62,0))],from:[.62,-.7,.42],pad:[20,60,20,60],alt:'The finished shaft in front of the open box, with the crank on the right.',over:P=>arrow(P([34,-46,118]),P([34,-22,118]),{w:7})+arrow(P([-32,-46,118]),P([-32,-22,118]),{w:7})+R(P,[-25.5,-8,127.6],-40,-60,['Springy','opening'],E_)+R(P,[43,-66,108],-60,84,['Crank on','your right'],E_)});
// 5 test
F.s5=()=>scene({w:480,maxh:480,parts:P_(base),from:[.62,-.75,.3],pad:[20,60,20,150],alt:'The shaft snapped into the box, with an arrow showing the crank turning.',over:P=>spin(P)+R(P,[-10,-20,126],-64,-50,['Candle wax','here if stiff'],E_)});
// 6 log
F.s6=()=>scene({w:480,maxh:560,parts:[...P_(base,g),part('perch',mv(0,0,58))],from:[.6,-.75,.4],pad:[20,130,20,130],alt:'The log above the box. The branch stub faces the front.',over:P=>arrow(P([0,-30,196]),P([0,-30,172]),{w:8})+R(P,[-18,-22,226],-46,-30,['Branch stub','to the front'],E_)+R(P,[9.5,35,180],84,-8,'Tall hooks',S_)+R(P,[17,24,156],76,20,'Rails',S_)});
// 7 rods
F.s7=()=>scene({w:480,maxh:560,parts:[...P_([...base,'perch'],g),...P_(rods,mv(0,0,86))],from:[.6,-.75,.45],pad:[30,116,20,116],alt:'The two rods above their slots in the log, with the wide round ends down.',over:P=>arrow(P([0,-6,232]),P([0,-6,204]),{w:8})+R(P,[18.5,0,295],60,0,['Narrow edge','up'],S_)+R(P,[18.5,0,230],70,20,['Wide round','foot down'],S_)});
// 8 eyes, 9 beak
F.s8=()=>scene({w:480,parts:[part('owl'),part('eyes',mv(0,-26,0)),...P_(['pupils[0]','pupils[1]'],mv(0,-58,0))],from:[.75,-.72,.18],maxh:520,pad:[34,20,20,70],alt:'The yellow eyes in front of the face, with the two dark pupils in front of them.',over:P=>R(P,[-13,-46,260],-20,-40,'Eyes',E_)+R(P,[-11,-81,249],-6,60,'Pupils',M_)+arrow(P([24,-92,236]),P([24,-62,236]),{w:7})});
F.s9=()=>scene({w:480,parts:[...P_(['owl','eyes','pupils[0]','pupils[1]'],g),part('beak',mv(0,-34,0))],from:[.8,-.6,.12],maxh:520,pad:[34,20,20,96],alt:'The beak in front of the square hole between the eyes, with its hook pointing down.',over:P=>R(P,[0,-60,242],-6,66,['Hook','points down'],M_)+R(P,[0,-44,254],-30,-58,'Forked end',E_)+arrow(P([12,-66,233]),P([12,-42,233]),{w:7})});
// 10 owl onto the log
F.s10=()=>scene({w:480,maxh:600,parts:[...P_([...base,'perch',...rods],g),...P_(bird,mv(0,0,62))],from:[.6,-.75,.36],pad:[20,130,16,120],alt:'The finished owl above the log, with the rods and hooks pointing up into it.',over:P=>arrow(P([0,-34,236]),P([0,-34,206]),{w:8})+R(P,[15.5,0,208],110,-22,'Rods',S_)+R(P,[9.5,35,194],96,20,'Hooks',S_)+R(P,[22,36,284],50,-40,['Press down','on its back'],S_)});
// pegs and holes sit at (20,4) and (40,10.5) on the wing, which is turned down in this pose
const hole=(P,k,t)=>{const w=(x,z)=>[6.5+x*.9483+z*.3173,k>0?-1:1,216-x*.3173+z*.9483],a=P(w(20,4)),b=P(w(40,10.5)),x=(a[0]+b[0])/2,y=Math.max(a[1],b[1])+(k>0?96:92);return[a,b].map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="17" fill="none" stroke="#fff" stroke-width="6"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="17" fill="none" stroke="${RED}" stroke-width="3.2"/>`).join('')+text(k>0?20:460,28+24,t,{a:k>0?'start':'end',size:19,c:RED,w:700})};
// 11 feathers onto the wing, from behind
F.s11=()=>{const o={w:480,pad:[50,20,16,20]},a=scene({...o,parts:[part(wr[0],{low:1})],from:[0,1,.05],alt:'',over:P=>text(20,28,'White wing, back side',S_)+hole(P,-1,'Two holes')}),b=scene({...o,parts:[part(wr[1],{low:1})],from:[0,-1,.05],alt:'',over:P=>text(20,28,'Dark feathers, front side',S_)+hole(P,1,'Two pegs')}),H=s=>+s.match(/0 0 \S+ (\S+)"/)[1],ha=H(a),hb=H(b),put=(s,y)=>`<svg y="${y}" width="480" height="${H(s)}" viewBox="0 0 480 ${H(s)}">${s.replace(/^<svg[^>]*>/,'')}`;
 return svg(480,ha+hb,put(a,0)+put(b,ha),'The back of a white wing, which has two round holes, and the front of the dark feathers, which has two round pegs.')};
// 12 wings on
F.s12=()=>scene({w:480,maxh:560,parts:[...P_(['stand',...shaft,'perch',...rods,...bird],{low:1,ghost:true}),...P_(wr,mv(54,0,24,{low:1})),...P_(wl,mv(-54,0,24,{low:1}))],from:[.12,-1,.2],pad:[20,10,16,10],alt:'A wing on each side of the owl, about to slide into the slots in its sides.',over:P=>arrow(P([94,0,262]),P([62,0,248]),{w:7})+arrow(P([-94,0,262]),P([-62,0,248]),{w:7})+text(P([116,0,150])[0],P([116,0,152])[1],'Long feathers',M_)+text(P([116,0,150])[0],P([116,0,152])[1]+21,'to the outside',M_)+text(P([-108,0,150])[0],P([-108,0,152])[1],'White side',M_)+text(P([-108,0,150])[0],P([-108,0,152])[1]+21,'to the front',M_)});
F.s12b=()=>scene({w:480,h:390,scale:5,focus:[0,0,206],parts:[part('perch',{low:1,ghost:true}),...P_(rods,{low:1}),...P_([...wr,...wl],{low:1})],from:[.06,-1,.06],alt:'The wings and rods with the owl left out, so you can see that each wing’s flat lever sits on top of its rod.',over:P=>text(240,28,'Owl left out to show the inside',M_)+R(P,[15.5,-3,190],70,34,'Rod',S_)+R(P,[-14,-4,210],-18,-84,['Lever sits on','top of the rod'],E_)+R(P,[8,-4,222],36,-46,'Jaws',S_)});
// 13 done
const all=['stand',...shaft,'perch',...rods,...bird,...wr,...wl];
F.s13=()=>{const o={w:300,from:[.25,-1,.14],scale:1.12,pad:[10,8,34,8]},a=scene({...o,parts:P_(all),alt:''}),b=scene({...o,parts:P_(all,{low:1}),alt:''}),H=s=>+s.match(/0 0 \S+ (\S+)"/)[1],h=Math.max(H(a),H(b)),put=(s,x)=>`<svg x="${x}" y="${h-H(s)}" width="300" height="${H(s)}" viewBox="0 0 300 ${H(s)}">${s.replace(/^<svg[^>]*>/,'')}`;
 return svg(620,h+6,put(a,5)+put(b,315)+text(155,h-8,'Wings up',{a:'middle',size:20,w:700})+text(465,h-8,'Wings down',{a:'middle',size:20,w:700}),'The finished owl twice: with its wings up, and with its wings down.')};

export default()=>{load('owl',TOYS.owl.soft);pose(8);const o={};TOYS.owl.steps.forEach((t,i)=>o[i+1]=t.figs.map(k=>F[k]()));o.parts=[F.printed()];return o};
