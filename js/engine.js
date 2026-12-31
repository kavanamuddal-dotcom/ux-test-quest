/* =========================================================
   ENGINE: state, persistence, feedback FX, shared UI helpers
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const KEY="uxtestquest.v2";
const DEF={name:"",avatar:"🧑🏽‍💻",xp:0,best:{},badges:[],streak:0,bestStreak:0,sound:true,answered:0,correct:0,onboarded:false,coach:true,free:false,seen:{},last:null,plays:0,studied:{},mynotes:{}};
let S=JSON.parse(JSON.stringify(DEF));
/* State lives in the browser database (see db.js). loadState() runs once at boot. */
function loadState(st){ S=Object.assign(JSON.parse(JSON.stringify(DEF)),st||{}); }
function save(){ DB.saveState(S); }
window.addEventListener("pagehide",()=>DB.flush(S));
try{const t=localStorage.getItem(KEY+".theme"); if(t) document.documentElement.dataset.theme=t;}catch(e){}

const XP_PER=400;
function rank(xp=S.xp){const l=Math.floor(xp/XP_PER);return {lvl:l+1,name:RANKS[Math.min(l,RANKS.length-1)],pct:(xp%XP_PER)/XP_PER*100,into:xp%XP_PER};}
const stars=p=>p>=90?3:p>=70?2:p>=40?1:0;
const starHTML=n=>`<span class="stars">${[0,1,2].map(i=>`<i class="${i<n?"on":""}">★</i>`).join("")}</span>`;

/* ---------- mission helpers ---------- */
function missionTitle(m){
  if(m.kind==="hunt") return HUNTS[m.mod].levels[m.li].name;
  if(m.kind==="sim") return SESSIONS[m.mod].title.replace("Observation Room: ","");
  if(m.mod==="exam") return "Final Certification Exam";
  return QUIZZES[m.mod].title;
}
function missionType(m){
  if(m.kind==="hunt") return HUNTS[m.mod].type;
  if(m.kind==="sim") return "Live observation";
  if(m.mod==="exam") return "Exam";
  return m.mod==="triage"?"Severity rating":m.mod==="duel"?"Design duel":"Scenario challenge";
}
function missionIcon(m){
  if(m.kind==="hunt") return HUNTS[m.mod].mi;
  if(m.kind==="sim") return "🎥";
  if(m.mod==="exam") return "🎓";
  return QUIZZES[m.mod].icon;
}
const mById=id=>MISSIONS.find(m=>m.id===id);
const isDone=id=>S.best[id]!=null;
function isUnlocked(i){ if(S.free||i===0) return true; return isDone(MISSIONS[i-1].id)||isDone(MISSIONS[i].id); }
function nextMission(){ return MISSIONS.find((m,i)=>!isDone(m.id)&&isUnlocked(i))||null; }
function skillScore(sk){const ms=MISSIONS.filter(m=>m.skill===sk);return Math.round(ms.reduce((a,m)=>a+(S.best[m.id]||0),0)/ms.length);}
function chapterProgress(ci){const ms=MISSIONS.filter(m=>m.ch===ci);return {done:ms.filter(m=>isDone(m.id)).length,total:ms.length};}

/* ---------- sound ---------- */
let AC=null;
function beep(kind){
  if(!S.sound) return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    const seq={good:[660,990],bad:[240,180],click:[620],soft:[520],win:[523,659,784,1047],level:[440,554,659,880],flag:[880,1320]}[kind]||[440];
    seq.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=kind==="bad"?"triangle":"sine";o.frequency.value=f;
      const t=AC.currentTime+i*0.085;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(kind==="soft"?0.05:0.11,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+0.17);
      o.connect(g).connect(AC.destination);o.start(t);o.stop(t+0.2);});
  }catch(e){}
}
function toggleSound(){S.sound=!S.sound;save();renderNav();beep("click");}
function toggleTheme(){
  const cur=document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  const nx=cur==="dark"?"light":"dark";document.documentElement.dataset.theme=nx;try{localStorage.setItem(KEY+".theme",nx);}catch(e){}
}

/* ---------- FX ---------- */
function toast(msg,ms=2600){$$(".toast").forEach(t=>t.remove());const t=document.createElement("div");t.className="toast";t.innerHTML=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),ms);}
let lastPt={x:innerWidth/2,y:innerHeight/2};
document.addEventListener("pointerdown",e=>{lastPt={x:e.clientX,y:e.clientY};},true);
function xpPop(n,pt){
  if(!n) return; const p=document.createElement("div");p.className="xppop"+(n<0?" neg":"");p.textContent=(n>0?"+":"")+n+" XP";
  const q=pt||lastPt;p.style.left=q.x+"px";p.style.top=(q.y-20)+"px";document.body.appendChild(p);setTimeout(()=>p.remove(),1100);
}
function confetti(n){
  const c=$("#conf"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;
  const cols=["#5b4cf0","#138a5a","#f5b400","#e2557b","#3aa0e8","#8b5cf6"];
  const P=Array.from({length:n},()=>({x:innerWidth/2+(Math.random()-.5)*260,y:innerHeight*0.38,vx:(Math.random()-.5)*16,vy:-Math.random()*15-5,r:Math.random()*7+4,c:cols[Math.random()*cols.length|0],a:Math.random()*6,s:(Math.random()-.5)*.35}));
  let f=0;(function t(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.38;p.vx*=.99;p.a+=p.s;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore();});
    if(++f<160)requestAnimationFrame(t);else x.clearRect(0,0,c.width,c.height);})();
}

/* ---------- progression ---------- */
function addXP(n,pt){
  const before=rank().lvl; S.xp=Math.max(0,S.xp+n); save(); xpPop(n,pt); renderNav();
  if(rank().lvl>before){setTimeout(()=>{beep("level");confetti(90);toast(`⬆️ Promoted to <b>${esc(rank().name)}</b>`,3400);},500);}
}
function award(id){
  if(S.badges.includes(id)) return;
  S.badges.push(id); save();
  const b=BADGES.find(b=>b.id===id); if(!b) return;
  setTimeout(()=>{toast(`${b.e} Badge unlocked: <b>${esc(b.n)}</b>`,3200);beep("win");},700);
}
function answered(ok){
  S.answered++;
  if(ok){S.correct++;S.streak++;S.bestStreak=Math.max(S.bestStreak,S.streak); if(S.streak>=5) award("streak"); if(S.streak>=10) award("streak10");}
  else S.streak=0;
  save();
}
function recordBest(id,pct,details={}){
  pct=clamp(Math.round(pct),0,100);
  const prev=S.best[id];
  S.best[id]=Math.max(prev||0,pct); S.last=id; S.plays++; save();
  DB.addAttempt(Object.assign({mission:id,pct,xp:S.xp},details)).catch(()=>{});
  if(pct===100) award("perfect");
  const d=x=>isDone(x);
  if(["heur:0","heur:1","heur:2","heur:3"].every(d)) award("heur");
  if(["a11y:0","a11y:1","a11y:2"].every(d)) award("a11y");
  if(["ui:0","ui:1"].every(d)) award("ui");
  ["studio","critique","facil","triage","stats","duel","laws"].forEach(k=>{if((S.best[k]||0)>=80) award(k);});
  if((S.best.platforms||0)>=80) award("platform");
  if(d("resp:0")&&(S.best.responsive||0)>=80) award("resp");
  if(d("figma:0")&&(S.best.figmaq||0)>=80) award("figma");
  if((S.best.methods||0)>=80) award("methods");
  if((S.best.testing||0)>=80) award("testing");
  if((S.best.strategy||0)>=80) award("strategy");
  if((S.best.consistency||0)>=80) award("consistency");
  if((S.best.basicsq||0)>=80) award("basics");
  if((S.best.patternsq||0)>=80) award("patterns");
  if((S.best.psychq||0)>=80) award("psych");
  if((S.best.onboardq||0)>=80) award("onboard");
  if((S.best.searchq||0)>=80) award("search");
  if(d("ethics:0")&&(S.best.uxproc||0)>=80) award("uxproc");
  if(d("sim:s1")&&d("sim:s2")) award("observer");
  if((S.best.exam||0)>=70) award("grad");
  return prev;
}

/* ---------- UI helpers ---------- */
function modal(html,{wide=false,onClose=null,dismiss=true}={}){
  const sc=document.createElement("div"); sc.className="scrim";
  sc.innerHTML=`<div class="modal ${wide?"wide":""}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(sc);
  sc.close=()=>{if(!sc.isConnected) return; sc.remove(); onClose&&onClose();};
  if(dismiss) sc.addEventListener("mousedown",e=>{if(e.target===sc) sc.close();});
  sc.dismissable=dismiss;
  setTimeout(()=>{const f=sc.querySelector("[autofocus]")||sc.querySelector(".modal button, .modal input");f&&f.focus();},30);
  return sc;
}
function closeModals(){$$(".scrim").forEach(s=>s.remove());$$(".coach").forEach(c=>c.remove());}

/* Maya — the mentor. Shows once per key when coach tips are on. */
function coach(text,key,{force=false,cta="Got it",onDone=null}={}){
  if(!force && (!S.coach || (key && S.seen[key]))) {onDone&&onDone();return;}
  $$(".coach").forEach(c=>c.remove());
  const c=document.createElement("div"); c.className="coach"; c.setAttribute("role","status");
  c.innerHTML=`<div class="bub"><b class="nm">Maya · Principal Researcher</b><div style="margin:4px 0 10px">${text}</div><div class="row between"><button class="btn ghost sm" style="padding:6px 10px" data-off>Turn off tips</button><button class="btn" style="padding:7px 14px" data-ok>${cta}</button></div></div><div class="face">👩🏾‍🔬</div>`;
  document.body.appendChild(c);
  const done=()=>{c.remove(); if(key){S.seen[key]=1;save();} onDone&&onDone();};
  c.querySelector("[data-ok]").onclick=done;
  c.querySelector("[data-off]").onclick=()=>{S.coach=false;save();done();toast("Coach tips off. Turn them back on in Profile.");};
}

function ringSVG(pct,size=150,stroke=12,color="var(--accent)"){
  const r=(size-stroke)/2,c=2*Math.PI*r;
  return `<div class="ringwrap" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${stroke}"/><circle class="arc" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-off="${c*(1-pct/100)}"/></svg><div class="v" data-count="${pct}">0%</div></div>`;
}
function animateRings(root=document){
  requestAnimationFrame(()=>{$$(".arc",root).forEach(a=>a.style.strokeDashoffset=a.dataset.off);
    $$("[data-count]",root).forEach(el=>{const t=+el.dataset.count;let s=null;(function f(ts){s=s||ts;const p=Math.min(1,(ts-s)/1100);el.textContent=Math.round(t*(1-Math.pow(1-p,3)))+"%";if(p<1)requestAnimationFrame(f);})(performance.now());});});
}
function splitFix(x){const i=x.indexOf("Fix:");return i<0?{why:x,fix:""}:{why:x.slice(0,i).trim(),fix:x.slice(i+4).trim()};}
