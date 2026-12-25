"use strict";
const N=48,COLS=8,$=id=>document.getElementById(id),cv=$("toy").querySelector("canvas"),g=cv.getContext("2d"),still=matchMedia("(prefers-reduced-motion: reduce)").matches;
let cur=0,angle=0,auto=0,sheet=null,touched=false;
const sheets={};
function draw(){
  const i=((Math.round(angle/360*N)%N)+N)%N;
  if(sheet&&sheet.complete&&sheet.naturalWidth){const w=sheet.naturalWidth/COLS,h=sheet.naturalHeight/(N/COLS);if(cv.width!==w){cv.width=w;cv.height=h}g.clearRect(0,0,w,h);g.drawImage(sheet,i%COLS*w,Math.floor(i/COLS)*h,w,h,0,0,w,h)}
  $("arm").setAttribute("transform",`rotate(${angle.toFixed(1)} 100 100)`);
  $("wheel").setAttribute("aria-valuenow",Math.round((angle%360+360)%360));
}
function choose(n){
  cur=n;const t=TOYS[n];document.documentElement.style.setProperty("--stage",t.bg);
  [...$("pick").children].forEach((b,i)=>{b.setAttribute("aria-checked",i===n);b.tabIndex=i===n?0:-1});
  $("name").textContent=t.name;$("does").textContent=t.does;$("facts").textContent=t.facts;cv.setAttribute("aria-label",t.alt);
  $("build").href=t.id+".html";$("get").href="print/"+t.id+".zip";
  sheet=sheets[t.id]??=Object.assign(new Image(),{onload:draw,src:"img/"+t.id+"-turn.webp"});
  history.replaceState(null,"","#"+t.id);draw();if(!still)spin(1)}
// One slow turn by itself, to show what the crank does
function spin(turns){cancelAnimationFrame(auto);const from=angle,t0=performance.now(),ms=turns*3600;(function step(now){const f=Math.min(1,Math.max(0,(now-t0)/ms));angle=from+360*turns*f;draw();if(f<1)auto=requestAnimationFrame(step)})(t0)}
const stop=()=>{cancelAnimationFrame(auto);if(!touched){touched=true}};
[...$("pick").children].forEach((b,i,all)=>{b.onclick=()=>choose(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const k=(i+d+all.length)%all.length;choose(k);all[k].focus()}}});
const wheel=$("wheel"),dirOf=e=>{const r=wheel.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
let last=null;
wheel.onpointerdown=e=>{stop();last=dirOf(e);wheel.setPointerCapture(e.pointerId)};
wheel.onpointermove=e=>{if(last===null)return;const a=dirOf(e);angle+=((a-last+540)%360)-180;last=a;draw()};
wheel.onpointerup=wheel.onpointercancel=()=>{last=null};
wheel.onkeydown=e=>{const d={ArrowRight:7.5,ArrowUp:7.5,ArrowLeft:-7.5,ArrowDown:-7.5}[e.key];if(d){e.preventDefault();stop();angle+=d;draw()}};
choose(Math.max(0,TOYS.findIndex(t=>"#"+t.id===location.hash)));
