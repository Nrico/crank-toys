// Draws every picture and writes the pages in ../docs.   node make.mjs [toy ...]   or   node make.mjs pages   (needs Google Chrome)
import {spawn,execFileSync} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import TOYS from './toys.mjs';import {figures,partsGrid,turn} from './figures.mjs';import owl from './figures-owl.mjs';
const HERE=import.meta.dirname,DOCS=HERE+'/../docs',IMG=DOCS+'/img',ORDER=['jackalope','santa','hippogriff','owl'],only=process.argv.slice(2),todo=only[0]=='pages'?[]:only.length?only:ORDER;fs.mkdirSync(IMG,{recursive:true});
const FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Grandstander:wght@800&display=swap">';
const CW=460,CH=620,REPO='https://github.com/Nrico/crank-toys';
// ---- a small remote control for Chrome
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'toys-')),port=9300+Math.floor(Math.random()*600);
const chrome=spawn(process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--user-data-dir='+prof,'--no-first-run','--hide-scrollbars','--remote-debugging-port='+port,'about:blank'],{stdio:'ignore'});
let tab;for(let i=0;i<60&&!tab;i++){await new Promise(r=>setTimeout(r,200));try{tab=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type=='page')}catch{}}
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const wait={};ws.onmessage=m=>{m=JSON.parse(m.data);wait[m.id]?.(m)};
const c=(method,params={})=>new Promise((r,j)=>{wait[++id]=m=>m.error?j(new Error(method+' '+m.error.message)):r(m.result);ws.send(JSON.stringify({id,method,params}))});
const js=async expression=>(await c('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})).result.value;
await c('Page.enable');
async function show(html,w,h,scale){await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:scale,mobile:false});await c('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
 fs.writeFileSync(prof+'/p.html','<!DOCTYPE html><meta charset="utf-8">'+FONTS+'<style>body{margin:0}svg{display:block;font-family:"Atkinson Hyperlegible",Arial}</style>'+html);
 await c('Page.navigate',{url:'about:blank'});await c('Page.navigate',{url:'file://'+prof+'/p.html'});await new Promise(r=>setTimeout(r,500));await js("new Promise(r=>document.readyState=='complete'?r():addEventListener('load',r)).then(()=>document.fonts.ready).then(()=>1)")}
async function shot(file,x,y,w,h,quality){const s=await c('Page.captureScreenshot',{format:'webp',quality,captureBeyondViewport:true,clip:{x,y,width:w,height:h,scale:1}});fs.writeFileSync(file,Buffer.from(s.data,'base64'))}
const facts=fs.existsSync(IMG+'/sizes.json')?JSON.parse(fs.readFileSync(IMG+'/sizes.json')):{};
for(const t of todo){
 const F=t=='owl'?owl():{...figures(t),parts:[partsGrid(t)]},all=Object.entries(F).flatMap(([k,l])=>l.map((s,i)=>[t+'-'+k+(l.length>1?'abc'[i]:''),s]));
 await show(all.map(([k,s])=>`<div id="${k}" style="background:#e6e9e4;width:640px">${s}</div>`).join(''),640,900,2);
 const boxes=await js(`[...document.querySelectorAll('body>div')].map(d=>{const R=d.getBoundingClientRect(),cut=[...d.querySelectorAll('text')].filter(t=>{const r=t.getBoundingClientRect();return r.left<R.left||r.right>R.right||r.top<R.top-1||r.bottom>R.bottom+1}).map(t=>t.textContent);return{k:d.id,y:R.y,h:R.height,alt:d.firstChild.getAttribute('aria-label'),cut}})`);
 facts[t]=[];for(const b of boxes){if(b.cut.length)console.log('CUT OFF',b.k,b.cut);await shot(`${IMG}/${b.k}.webp`,0,Math.round(b.y),640,Math.floor(b.h),86);facts[t].push({k:b.k,h:Math.floor(b.h),alt:b.alt})}
 // every moment of a turn, on one big sheet
 const T=turn(t,CW,CH),cell=s=>{const[,w,h]=s.match(/viewBox="0 0 (\S+) (\S+)"/);return`<div style="width:${CW}px;height:${CH}px;display:flex;align-items:end;justify-content:center"><div style="width:${w}px">${s}</div></div>`};
 await show(`<div style="display:grid;grid-template-columns:repeat(8,${CW}px)">${T.map(cell).join('')}</div>`,CW*8,CH*6,1.1);await shot(`${IMG}/${t}-turn.webp`,0,0,CW*8,CH*6,82);
 await show(cell(T[t=='owl'?8:0]),CW,CH,2);await shot(`${IMG}/${t}.webp`,0,0,CW,CH,88);
 console.log(t,all.length,'pictures')}
fs.writeFileSync(IMG+'/sizes.json',JSON.stringify(facts));ws.close();chrome.kill();
// ---- pages
const ul=l=>`<ul>${l.map(i=>`<li>${i}</li>`).join('')}</ul>`,ol=l=>`<ol>${l.map(i=>`<li>${i}</li>`).join('')}</ol>`,esc=s=>s.replace(/"/g,'&quot;');
const css=fs.readFileSync(HERE+'/page.css','utf8'),icon=`<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M8 24 24 8' stroke='%231c1d1f' stroke-width='11' stroke-linecap='round'/%3E%3Cpath d='M8 24 24 8' stroke='%23f2b632' stroke-width='6' stroke-linecap='round'/%3E%3Ccircle cx='24' cy='8' r='6' fill='%23d8321f' stroke='%231c1d1f' stroke-width='2.500'/%3E%3C/svg%3E">`;
const head=(title,desc,bg)=>`<!DOCTYPE html>\n<html lang="en"${bg?` style="--stage:${bg}"`:''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${esc(desc)}">${icon}${FONTS}<style>${css}</style></head>`;
const img=(t,k)=>{const f=facts[t].find(f=>f.k==t+'-'+k);return`<figure><img src="img/${f.k}.webp" width="640" height="${f.h}" loading="lazy" alt="${esc(f.alt)}"></figure>`},figs=(t,k)=>facts[t].filter(f=>f.k.replace(/[abc]$/,'')==t+'-'+k||f.k==t+'-'+k).map(f=>img(t,f.k.slice(t.length+1))).join('');
const NOT='None of these toys has been printed yet. They work in a computer simulation, but snaps and gaps often need small changes on a real printer. Print the small test pieces first.';
const SAFE='They have small parts and haven’t been checked for child safety, so keep them away from young children.';
const label={'crank':'Crank and knob'};
for(const t of ORDER){const T=TOYS[t];
 const set=new Map();for(const f of fs.readdirSync(`${HERE}/../design/${t}`).filter(f=>f.endsWith('.part.txt'))){let s=fs.readFileSync(`${HERE}/../design/${t}/${f}`,'utf8'),m=s.match(/made by print\(walls: (\d+), infill: (\d+)/),n=s.match(/^part "([^"]+)"/m)[1].replace('Bow rod','Neck rod').replace('Head and neck half','Head half').replace('Grassy hill','Hill').replace('Frame and grip','Frame');if(!m||/^knob|^thigh/.test(f))continue;const k=`${m[1]} walls, ${m[2]}% infill`;set.set(k,[...(set.get(k)||[]),f=='crank.part.txt'?'Crank and knob':f=='shin.part.txt'?'Legs':n])}
 const settings=[...set].sort((a,b)=>+a[0].match(/(\d+)%/)[1]-b[0].match(/(\d+)%/)[1]).map(([k,l])=>`<strong>${k}:</strong> ${l.map((n,i)=>i?n[0].toLowerCase()+n.slice(1):n).join(', ')}`);
 fs.rmSync(`${DOCS}/print/${t}.zip`,{force:true});execFileSync('zip',['-qrX',`../${t}.zip`,'.','-i','*.3mf'],{cwd:`${DOCS}/print/${t}`});
 const low=T.name[0].toLowerCase()+T.name.slice(1);
 fs.writeFileSync(`${DOCS}/${t}.html`,`${head('Build the '+low,`Step-by-step pictures for a 3D-printed, hand-cranked toy: ${low}. ${T.line}`,T.bg)}<body><main class="sheet">
<p class="no-print"><a href="./#${t}">All four toys</a></p>
<div class="top"><div><h1>Build the ${low.replace('laughing Santa','laughing Santa')}</h1>${ul([`${T.line.slice(0,-1)} on every turn of the crank`,`${T.size}, from about ${T.weight}&nbsp;g of filament`,'Snaps together, with no screws or glue'])}</div><img src="img/${t}.webp" width="460" height="620" alt="Drawing of the finished toy on its hand grip, with the crank on the right."></div>
<div class="note"><h2>It hasn’t been printed yet</h2><p>${NOT.replace('None of these toys has been printed yet. They work','It works')} It’s a display piece for adults. ${SAFE.replace('They have small parts and haven’t','It has small parts and hasn’t').replace('keep them','keep it')}</p></div>
<h2>Parts</h2>${img(t,'parts')}<p>The parts aren’t drawn to the same scale. The knob prints inside the crank, already joined.</p>
<h2>Print a test first</h2>${ol(T.test)}
<h2>Print the rest</h2><p><a class="button no-print" href="print/${t}.zip">Download all the files</a></p><br><p>Each file holds one color and carries its own settings, for a 256 mm bed such as the Bambu Lab A1’s.</p>
<table><tr><th>File</th><th>What’s in it</th></tr>${T.files.map(([f,w])=>`<tr><td><a href="print/${t}/${f}">${f}</a></td><td>${w}</td></tr>`).join('')}</table>
<h3>Settings</h3>${ul(['Use PLA or PETG, 0.2 mm layers and no supports.','Leave every part the way it lies, at full size.','The walls and infill below matter most for the shaft bar and the pins, which carry the load. Check them in your slicer, since some drop them when a file is opened.'])}${ul(settings)}
<h2>Put it together</h2><p>You need a craft knife or flush cutters to clean up the prints. A plain candle helps too, since its wax lets the cams and rods slide.</p><p>The parts you’re adding are in full color and the parts already in place are pale. Left and right are as you see them when you face the toy.</p>
${T.steps.map((s,i)=>`<h3 id="step-${i+1}">Step ${i+1}. ${s.t}</h3>${figs(t,i+1)}${ol(s.p)}`).join('\n')}
<h2>If something isn’t right</h2>${ul(T.fixes.map(([a,b])=>`<strong>${a}</strong> ${b}`))}
<h2>Using it</h2>${ul(['Hold it upright. The moving parts fall back by gravity, so it won’t work lying down.','Keep fingers out of the open box while you crank.',T.tip])}
<h2 id="change">Changing a part</h2><p>The <a href="${REPO}/tree/main/design/${t}">design files</a> describe each part in plain text, with its sizes and gaps at the top. If you print one, please <a href="${REPO}/issues">tell me how it went</a>. That’s how the fits will get better.</p>
</main></body></html>`)}
fs.writeFileSync(DOCS+'/index.html',`${head('Crank Toys','Four hand-cranked toys to 3D print: a kicking jackalope, a laughing Santa, a bowing hippogriff and a snowy owl. Turn the crank on the page to see them move.')}<body><main>
<div id="stage"><div class="wrap"><div id="say"><h1>Crank<br> Toys</h1><p>Four toys to 3D print and snap together. No motor, no batteries. Turn the crank and the cams inside do the rest.</p><h2 id="name" style="font-size:30px;margin-top:30px"></h2><p id="does" style="margin-top:6px"></p><div id="do"><a class="button" id="build">How to build it</a><a class="button plain" id="get">Print files</a></div></div>
<div id="toy"><canvas role="img" width="506" height="682"></canvas></div>
<div><svg id="wheel" viewBox="0 0 200 200" role="slider" tabindex="0" aria-label="Crank" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0"><circle cx="100" cy="100" r="92" fill="#ffffff55" stroke="#1c1d1f" stroke-width="2.500" stroke-dasharray="3 9" stroke-linecap="round"/><g id="arm"><path d="M100 100V36" stroke="#1c1d1f" stroke-width="41" stroke-linecap="round"/><path d="M100 100V36" stroke="#e0a11b" stroke-width="35" stroke-linecap="round"/><circle cx="100" cy="36" r="24" fill="#d8321f" stroke="#1c1d1f" stroke-width="3"/><ellipse cx="93" cy="28" rx="7" ry="5" fill="#fff" opacity=".6"/><path d="M91 91h14l4 4v14H91z" fill="#f4ead6" stroke="#1c1d1f" stroke-width="2.500"/></g></svg><p id="hint">Drag the crank round</p></div></div></div>
<div id="pick" role="radiogroup" aria-label="Toy">${ORDER.map(t=>`<button type="button" role="radio" style="--c:${TOYS[t].bg}"><img src="img/${t}.webp" width="71" height="96" alt=""><span class="big">${TOYS[t].name}</span></button>`).join('')}</div>
<div class="wrap" id="about"><div><h2>How they work</h2><p>Each toy stands on a box with a hand grip. Turning the crank turns a row of cams, which are wheels that aren’t round. Every bump on a cam pushes up a rod or a leg, and gravity brings it back down.</p><p>So the shape of a cam is the toy’s script. Santa’s laugh cam has three bumps close together and then a flat stretch, and that’s why he goes ho, ho, ho and stops for breath.</p>
<h2>What you need</h2><ul style="padding-left:1.2em"><li>A 3D printer with a bed of about 256 mm, and PLA or PETG</li><li>215 to 365 g of filament for a toy, in five to eight colors or just one</li><li>A craft knife, and a plain candle to wax the cams</li></ul><p id="facts" style="margin-top:12px;font-weight:700"></p></div>
<div><div class="note"><h2>Not printed yet</h2><p>${NOT}</p><p>They’re display pieces for adults. ${SAFE}</p></div><p style="margin-top:22px"><a href="${REPO}">All the files on GitHub</a>. If you print one, <a href="${REPO}/issues">tell me how it went</a>.</p></div></div>
</main><script>const TOYS=${JSON.stringify(ORDER.map(t=>({id:t,name:TOYS[t].name,does:TOYS[t].line.slice(0,-1)+' on every turn.',facts:`${TOYS[t].name}: ${TOYS[t].size[0].toLowerCase()+TOYS[t].size.slice(1)}, about ${TOYS[t].weight} g.`,bg:TOYS[t].bg,alt:TOYS[t].name+' on its hand grip. Turn the crank to see it move.'})))};\n${fs.readFileSync(HERE+'/front.js','utf8')}</script></body></html>`);
fs.writeFileSync(DOCS+'/.nojekyll','');console.log('pages written');setTimeout(()=>{fs.rmSync(prof,{recursive:true,force:true,maxRetries:5});process.exit(0)},400);
