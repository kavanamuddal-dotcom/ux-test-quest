/* =========================================================
   VIEWS: shell, router, onboarding, dashboard, map, etc.
   ========================================================= */
const NAV=[["dashboard","🏠","Dashboard"],["map","🗺️","Career map"],["achievements","🏆","Achievements"],["history","📜","History"],["handbook","📘","Handbook"],["profile","⚙️","Profile"]];
let CUR="dashboard";
const main=()=>$("#main");

function renderNav(){
  const r=rank();
  $("#nav").innerHTML=`
   <button class="brand" onclick="go('dashboard')"><span class="logo">🔍</span><span>UX Test Quest<div class="xs muted" style="font-weight:600">Practitioner edition</div></span></button>
   <div class="me"><div class="av">${S.avatar}</div><div style="min-width:0"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(S.name||"Researcher")}</b><div class="xs muted">Lv ${r.lvl} · ${esc(r.name)}</div></div></div>
   <div class="xpline"><div class="xbar"><i style="width:${r.pct}%"></i></div><span class="xs muted">${r.into} / ${XP_PER} XP to next level</span></div>
   <nav>${NAV.map(([v,i,l])=>`<button class="navi ${CUR===v?"on":""}" onclick="go('${v}')" ${CUR===v?'aria-current="page"':""}><span>${i}</span>${l}</button>`).join("")}</nav>
   <div class="grow"></div>
   <div class="row"><button class="iconbtn" onclick="toggleSound()" title="Sound" aria-label="Toggle sound">${S.sound?"🔊":"🔇"}</button><button class="iconbtn" onclick="toggleTheme()" title="Light/dark" aria-label="Toggle theme">◐</button></div>`;
  const xb=$("#barxp"); if(xb) xb.innerHTML=xpChips();
}
function xpChips(){return `<span class="chip" title="Current streak">🔥 ${S.streak}</span><span class="chip">⚡ ${S.xp} XP</span>`;}
function setBar(title,{focus=false,right=""}={}){
  $(".shell").classList.toggle("focus",focus);
  $("#bar").innerHTML= focus
    ? `<button class="btn plain" onclick="exitMission()" aria-label="Exit mission">✕ <span class="hide-sm">Exit</span></button><div class="ttl grow">${title}</div>${right}<span id="barxp" class="row" style="gap:6px">${xpChips()}</span>`
    : `<div class="ttl grow">${title}</div><span id="barxp" class="row" style="gap:6px">${xpChips()}</span>`;
}
let exitGuard=null;
function exitMission(){ if(exitGuard && !confirm(exitGuard)) return; go("map"); }

function go(view,arg){
  if(window.SIM) SIM.dead=true;
  exitGuard=null; closeModals();
  CUR=view; window.scrollTo(0,0);
  renderNav();
  const m=main(); m.classList.remove("page-in"); void m.offsetWidth; m.classList.add("page-in");
  (VIEWS[view]||VIEWS.dashboard)(arg);
}
window.addEventListener("scroll",()=>{const b=$("#bar");b&&b.classList.toggle("scrolled",scrollY>4);});

/* ---------- ONBOARDING ---------- */
const AVATARS=["🧑🏽‍💻","👩🏻‍💻","👨🏾‍💻","🧑🏼‍🔬","👩🏽‍🎨","🧔🏻","👩🏿‍💼","🦊","🐼","🦉","🤖","🚀"];
function onboarding(step=0){
  const o=$("#onb"); o.className="onb";
  const dots=`<div class="dots">${[0,1,2].map(i=>`<i class="${i===step?"on":""}"></i>`).join("")}</div>`;
  if(step===0) o.innerHTML=`<div class="panel page-in"><div class="big">👩🏾‍🔬</div>
    <div class="pill" style="margin-bottom:12px">Practitioner edition · for ~3 yrs experience</div>
    <h1>Welcome to the Research Lab</h1>
    <p class="lead">I'm <b>Maya</b>, Principal UX Researcher at <b>Northwind Labs</b>. You've joined as a researcher, and you already know the basics. Here we sharpen judgment: ambiguous findings, messy sessions, stats that hold up in review, and WCAG 2.2.</p>
    ${dots}<button class="btn lg" onclick="onboarding(1)" autofocus>Let's go →</button></div>`;
  if(step===1) o.innerHTML=`<div class="panel page-in"><h1>How you'll train</h1><p class="lead">${MISSIONS.length} missions across ${CHAPTERS.length} chapters, each built around a real research or design situation.</p>
    <div class="feat">
     <div class="card"><div class="e">🔍</div><b>Expert reviews</b><p class="sm muted" style="margin:4px 0 0">Inspect real-looking screens; classify issues by heuristic or WCAG criterion.</p></div>
     <div class="card"><div class="e">🎥</div><b>Live observation</b><p class="sm muted" style="margin:4px 0 0">Watch participants think aloud and flag problems as they happen.</p></div>
     <div class="card"><div class="e">🎨</div><b>UI & Figma</b><p class="sm muted" style="margin:4px 0 0">Laws of UX, Material & Apple rules, responsive design, Figma basics.</p></div>
     <div class="card"><div class="e">🧪</div><b>Study design</b><p class="sm muted" style="margin:4px 0 0">Make the calls stakeholders will challenge: samples, methods, ethics.</p></div>
     <div class="card"><div class="e">📊</div><b>Stats lab</b><p class="sm muted" style="margin:4px 0 0">Confidence intervals, SUS, A/B pitfalls: numbers that survive scrutiny.</p></div>
    </div>${dots}<div class="row center"><button class="btn plain" onclick="onboarding(0)">← Back</button><button class="btn lg" onclick="onboarding(2)" autofocus>Next →</button></div></div>`;
  if(step===2){
    o.innerHTML=`<div class="panel page-in"><h1>Set up your profile</h1><p class="lead">Your name appears on your certificate. Progress is saved in this browser.</p>
     <div class="field"><label for="onm">Your name</label><input id="onm" class="input" maxlength="40" placeholder="e.g. Alex" value="${esc(S.name)}" autofocus></div>
     <div class="field" style="margin-bottom:4px"><label>Pick an avatar</label></div>
     <div class="avs">${AVATARS.map(a=>`<button class="${a===S.avatar?"on":""}" onclick="S.avatar='${a}';$$('.avs button').forEach(b=>b.classList.toggle('on',b.textContent==='${a}'));beep('soft')">${a}</button>`).join("")}</div>
     <div class="field"><label>Coaching</label></div>
     <div class="seg"><button class="${S.coach?"on":""}" onclick="S.coach=true;this.classList.add('on');this.nextElementSibling.classList.remove('on')"><b>💬 Mentor tips on</b><span class="xs muted">Maya explains each mission type the first time</span></button><button class="${S.coach?"":"on"}" onclick="S.coach=false;this.classList.add('on');this.previousElementSibling.classList.remove('on')"><b>🎯 Straight in</b><span class="xs muted">No tips. You know the drill.</span></button></div>
     ${dots}<div class="row center"><button class="btn plain" onclick="onboarding(1)">← Back</button><button class="btn lg" onclick="finishOnb()">Enter the lab 🚀</button></div></div>`;
    $("#onm").onkeydown=e=>{if(e.key==="Enter")finishOnb();};
  }
}
function finishOnb(){
  const v=$("#onm").value.trim(); if(!v){$("#onm").focus();$("#onm").style.borderColor="var(--bad)";return;}
  S.name=v; S.onboarded=true; save(); $("#onb").className="hidden"; $("#onb").innerHTML=""; beep("win"); go("dashboard");
  setTimeout(()=>coach(`Welcome aboard, <b>${esc(S.name)}</b>! Your first mission is ready. Hit <b>Continue</b> to start. Missions unlock in order, but you can switch on <i>Free play</i> in Profile if you'd rather jump around.`,"welcome"),600);
}

/* ---------- DASHBOARD ---------- */
function greet(){const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening";}
function radarSVG(){
  const keys=Object.keys(SKILLS),N=keys.length,cx=150,cy=135,R=95;
  const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+Math.cos(a)*R*v,cy+Math.sin(a)*R*v];};
  const rings=[.25,.5,.75,1].map(f=>`<polygon class="grid-l" points="${keys.map((_,i)=>pt(i,f).join(",")).join(" ")}"/>`).join("");
  const axes=keys.map((_,i)=>`<line class="grid-l" x1="${cx}" y1="${cy}" x2="${pt(i,1)[0]}" y2="${pt(i,1)[1]}"/>`).join("");
  const vals=keys.map(k=>Math.max(.04,skillScore(k)/100));
  const area=`<polygon class="area" points="${vals.map((v,i)=>pt(i,v).join(",")).join(" ")}"/>`+vals.map((v,i)=>`<circle class="dot" r="4" cx="${pt(i,v)[0]}" cy="${pt(i,v)[1]}"/>`).join("");
  const labels=keys.map((k,i)=>{const [x,y]=pt(i,1.22);return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${SKILLS[k]}</text><text x="${x}" y="${y+13}" text-anchor="middle" style="font-weight:800;fill:var(--text)">${skillScore(k)}%</text>`;}).join("");
  return `<svg class="radar" viewBox="0 0 300 280" width="100%" style="max-width:340px;display:block;margin:auto" role="img" aria-label="Skill radar">${rings}${axes}${area}${labels}</svg>`;
}
var VIEWS={};
VIEWS.dashboard=function(){
  setBar(`${greet()}, ${esc(S.name||"researcher")}`);
  const nx=nextMission(); const doneN=MISSIONS.filter(m=>isDone(m.id)).length;
  const acc=S.answered?Math.round(S.correct/S.answered*100):0;
  const cert=(S.best.exam||0)>=70;
  const ch=nx?CHAPTERS[nx.ch]:CHAPTERS[5];
  const tip=TIPS[new Date().getDate()%TIPS.length];
  const recent=S.badges.slice(-6).map(id=>BADGES.find(b=>b.id===id)).filter(Boolean);
  main().innerHTML=`
   <div class="hero" style="--hc:${ch.c}">
    <div class="bigico">${nx?missionIcon(nx):"🎓"}</div>
    <div class="k">${nx?`Chapter ${nx.ch+1} · ${esc(ch.n)} · ${missionType(nx)}`:cert?"All missions complete":"Final step"}</div>
    <h1>${nx?esc(missionTitle(nx)):cert?"You're certified 🎉":"Pass the exam to get certified"}</h1>
    <p style="opacity:.9;max-width:560px">${nx?esc(nx.learn.join(" · ")):"Revisit missions to push for 3 stars, or view your certificate."}</p>
    <div class="row" style="margin-top:14px">${nx?`<button class="btn lg" onclick="openMission('${nx.id}')">▶ ${doneN?"Continue":"Start first mission"}</button><span style="opacity:.85;font-size:14px">⏱ ~${nx.mins} min</span>`:`<button class="btn lg" onclick="go('${cert?"certificate":"map"}')">${cert?"🎓 View certificate":"🗺️ Open career map"}</button>`}</div>
   </div>
   <div class="grid g4" style="margin-top:18px">
    <div class="stat"><div class="si">🏅</div><div><b>Lv ${rank().lvl}</b><span>${esc(rank().name)}</span></div></div>
    <div class="stat"><div class="si">🗺️</div><div><b>${doneN}/${MISSIONS.length}</b><span>Missions cleared</span></div></div>
    <div class="stat"><div class="si">🎯</div><div><b>${acc}%</b><span>Accuracy (${S.answered} answers)</span></div></div>
    <div class="stat"><div class="si">🔥</div><div><b>${S.bestStreak}</b><span>Best streak</span></div></div>
   </div>
   <div class="grid g2" style="margin-top:18px">
    <div class="card"><div class="row between"><h2>Skill profile</h2><span class="pill">best scores</span></div>${radarSVG()}</div>
    <div class="card"><div class="row between"><h2>Chapters</h2><button class="btn ghost" style="padding:4px 8px" onclick="go('map')">Open map →</button></div>
     ${CHAPTERS.map((c,i)=>{const p=chapterProgress(i);return `<div class="chrow"><div class="chnum" style="background:${c.c}">${i+1}</div><div class="grow"><div class="row between"><b>${esc(c.n)}</b><span class="xs muted">${p.done}/${p.total}</span></div><div class="progress" style="margin-top:6px"><i style="width:${p.done/p.total*100}%;background:${c.c}"></i></div></div></div>`;}).join("")}
    </div>
   </div>
   <div class="grid g2" style="margin-top:18px">
    <div class="card" style="display:flex;gap:14px"><div style="font-size:34px">💡</div><div><b>Field note from Maya</b><p class="muted" style="margin:4px 0 0">${esc(tip)}</p></div></div>
    <div class="card"><div class="row between"><b>Recent badges</b><button class="btn ghost" style="padding:4px 8px" onclick="go('achievements')">All →</button></div>
     ${recent.length?`<div class="mini-badges" style="margin-top:10px">${recent.map(b=>`<span title="${esc(b.n)}">${b.e}</span>`).join("")}</div>`:`<p class="muted sm" style="margin:8px 0 0">No badges yet. Your first one is a single correct find away.</p>`}</div>
   </div>`;
};

/* ---------- CAREER MAP ---------- */
VIEWS.map=function(){
  setBar("Career map");
  const nx=nextMission();
  main().innerHTML=`<p class="muted" style="margin:6px 0 0">Clear missions to unlock the next one. Tap any unlocked node to see its briefing.${S.free?' <span class="pill warn">Free play on</span>':""}</p>`+
   CHAPTERS.map((c,ci)=>{
    const p=chapterProgress(ci);
    const nodes=MISSIONS.map((m,i)=>({m,i})).filter(o=>o.m.ch===ci);
    return `<div class="chapter" style="--cc:${c.c}"><div><div class="n">Chapter ${ci+1}</div><h2>${esc(c.n)}</h2><div style="opacity:.85;font-size:13px">${esc(c.d)}</div></div><span class="cp">${p.done}/${p.total}</span></div>
     <div class="path" style="--cc:${c.c}"><svg class="line"><path/></svg>${nodes.map(({m,i},k)=>{
       const un=isUnlocked(i),dn=isDone(m.id),cur=nx&&nx.id===m.id;
       const off=Math.round(Math.sin(k*1.3+ci)*120);
       return `<button class="node ${dn?"done":""} ${cur?"cur":""} ${un?"":"locked"}" style="transform:translateX(${off}px)" onclick="${un?`openMission('${m.id}')`:`toast('🔒 Finish the previous mission to unlock this one')`}" aria-label="${esc(missionTitle(m))}${un?"":" (locked)"}">
         ${cur?`<span class="start">START</span>`:""}
         <span class="disc">${un?missionIcon(m):"🔒"}</span>
         ${dn?starHTML(stars(S.best[m.id])):""}
         <span class="lbl">${esc(missionTitle(m))}</span><span class="typ">${missionType(m)}${dn?` · ${S.best[m.id]}%`:""}</span></button>`;}).join("")}</div>`;
   }).join("");
  requestAnimationFrame(drawPaths);
  const cn=$(".node.cur"); if(cn) setTimeout(()=>cn.scrollIntoView({block:"center",behavior:"smooth"}),250);
};
function drawPaths(){
  $$(".path").forEach(p=>{
    const pr=p.getBoundingClientRect(); const pts=$$(".disc",p).map(d=>{const r=d.getBoundingClientRect();return [r.left-pr.left+r.width/2,r.top-pr.top+r.height/2];});
    let d=""; pts.forEach((q,i)=>{ if(!i) d=`M${q[0]},${q[1]}`; else {const a=pts[i-1],my=(a[1]+q[1])/2; d+=` C${a[0]},${my} ${q[0]},${my} ${q[0]},${q[1]}`;} });
    $("path",p).setAttribute("d",d);
  });
}
window.addEventListener("resize",()=>{if(CUR==="map")drawPaths();});

const HOWTO={
 hunt:["Inspect the screen as an expert reviewer would","Click anything that's a genuine problem. Wrong clicks cost accuracy","Classify it, then compare your reasoning with the expert rationale and fix"],
 quiz:["Read each scenario carefully: details matter","Choose the best answer (keys A–D)","Use a 50/50 lifeline if you're torn"],
 sim:["Read the participant profile and task","Hit 🚩 Flag (or Space) the moment a real problem happens. Preferences aren't problems","Rate the severity of every issue you caught"]
};
function openMission(id){
  const m=mById(id), c=CHAPTERS[m.ch], best=S.best[id];
  const sc=modal(`<div class="row" style="gap:16px;align-items:center"><div class="brief-ico" style="--cc:${c.c}">${missionIcon(m)}</div><div><span class="pill" style="background:color-mix(in srgb,${c.c} 15%,transparent);color:${c.c}">Chapter ${m.ch+1} · ${esc(c.n)}</span><h2 style="margin:6px 0 0">${esc(missionTitle(m))}</h2><div class="sm muted">${missionType(m)} · ⏱ ~${m.mins} min${best!=null?` · Best ${best}% ${starHTML(stars(best))}`:""}</div></div></div>
   <div class="grid g2" style="margin-top:18px;gap:18px"><div><b class="sm">You'll practise</b><ul class="checklist">${m.learn.map(l=>`<li>${esc(l)}</li>`).join("")}</ul></div>
   <div><b class="sm">How it works</b><ol class="steps">${HOWTO[m.kind].map(l=>`<li>${esc(l)}</li>`).join("")}</ol></div></div>
   <div class="row" style="justify-content:flex-end;margin-top:22px"><button class="btn plain" data-x>Not now</button><button class="btn lg" data-go autofocus>${best!=null?"↻ Replay":"▶ Start mission"}</button></div>`);
  sc.querySelector("[data-x]").onclick=()=>sc.close();
  sc.querySelector("[data-go]").onclick=()=>{sc.remove();startMission(id);};
}
function startMission(id){
  const m=mById(id); beep("click");
  if(m.kind==="hunt") go("hunt",m); else if(m.kind==="sim") go("sim",m); else go("quiz",m);
}
function nextAfter(id){const i=MISSIONS.findIndex(m=>m.id===id);return MISSIONS[i+1]||null;}

/* ---------- ACHIEVEMENTS ---------- */
VIEWS.achievements=function(){
  setBar("Achievements");
  main().innerHTML=`<div class="grid g4" style="margin:8px 0 22px">
    <div class="stat"><div class="si">🏆</div><div><b>${S.badges.length}/${BADGES.length}</b><span>Badges</span></div></div>
    <div class="stat"><div class="si">⚡</div><div><b>${S.xp}</b><span>Total XP</span></div></div>
    <div class="stat"><div class="si">⭐</div><div><b>${MISSIONS.reduce((a,m)=>a+(isDone(m.id)?stars(S.best[m.id]):0),0)}/${MISSIONS.length*3}</b><span>Stars</span></div></div>
    <div class="stat"><div class="si">🎮</div><div><b>${S.plays}</b><span>Missions played</span></div></div></div>
   <div class="bgrid">${BADGES.map(b=>`<div class="badge ${S.badges.includes(b.id)?"on":""}"><span class="e">${b.e}</span><b>${esc(b.n)}</b><span>${esc(b.d)}</span></div>`).join("")}</div>
   <div class="section-h"><h2>Career ladder</h2></div>
   <div class="card">${RANKS.map((r,i)=>{const on=rank().lvl-1>=i;return `<div class="chrow"><div class="chnum" style="background:${on?"var(--accent)":"var(--surface-3)"}">${i+1}</div><div class="grow"><b>${esc(r)}</b><div class="xs muted">${i*XP_PER} XP</div></div>${rank().lvl-1===i?'<span class="pill">You are here</span>':on?"✓":""}</div>`;}).join("")}</div>`;
};

/* ---------- HANDBOOK ---------- */
let HB=NOTE_ORDER[0], HBMODE="notes", HBQ="";
const HB_LABEL={basics:"🌱 UX basics",patterns:"🧱 UI components & patterns",psych:"🧠 Cognitive psychology",onboard:"🚀 Onboarding",search:"🔎 Search, filtering & sorting",foundations:"🧭 Foundations",research:"🔬 Research methods",testing:"🔀 Testing types",process:"🧩 UX process",heur:"🔍 Heuristics",ui:"🎨 UI design",consistency:"🔁 Consistency",platforms:"📐 Platforms & responsive",figma:"🖌️ Figma",design:"🧪 Study design",session:"🎙️ Facilitation",a11y:"♿ WCAG 2.2",stats:"📊 Severity & stats"};
function refCards(HB){
  const T={heur:"🔍 Heuristics",ui:"🎨 UI design",platforms:"📐 Platforms & responsive",figma:"🖌️ Figma",a11y:"♿ WCAG 2.2",design:"🧪 Study design",session:"🎙️ Facilitation",stats:"📊 Severity & stats"};
  const card=(e,t,b)=>`<div class="card"><div class="hcard-h"><span class="e">${e}</span><h3 style="margin:0">${t}</h3></div>${b}</div>`;
  let c="";
  if(HB==="heur") c=Object.entries(HEUR).map(([k,v])=>card(HICON[k],`${k} · ${esc(v.n)}`,`<p class="muted" style="margin:0">${esc(v.d)}</p>`)).join("")+
    card("⚖️","Classifying ambiguous issues","<p class='muted' style='margin:0'>Many real issues violate several heuristics. In reports, name the <b>primary</b> one: the root cause you'd fix first. Evaluators often disagree, which is why expert reviews use 3–5 evaluators who rate independently and then aggregate.</p>");
  if(HB==="ui") c=card("🗺️","How to critique a UI","<p class='muted' style='margin:0'>Structure crits like findings: <b>observation → principle → user impact → recommendation</b>. Separate taste from evidence, and validate contentious calls with a quick test (5-second, first-click or preference test with reasons).</p>")+
     UI_HANDBOOK.map(b=>card(b.e,esc(b.t),`<dl>${b.dl.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`)).join("")+
     Object.entries(UIC).map(([k,v])=>card(HICON[k],esc(v.n),`<p class="muted" style="margin:0">${esc(v.d)}</p><p class="sm" style="margin:8px 0 0"><b>🔬 How to test it:</b> ${esc(v.t)}</p>`)).join("");
  if(HB==="platforms") c=PLATFORM_HANDBOOK.map(b=>card(b.e,esc(b.t),`<dl>${b.dl.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`)).join("")+
     Object.entries(RSP).map(([k,v])=>card(HICON[k],esc(v.n),`<p class="muted" style="margin:0">${esc(v.d)}</p><p class="sm" style="margin:8px 0 0"><b>🔬 How to test it:</b> ${esc(v.t)}</p>`)).join("");
  if(HB==="figma") c=FIGMA_HANDBOOK.map(b=>card(b.e,esc(b.t),`<dl>${b.dl.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`)).join("")+
     Object.entries(FIG).map(([k,v])=>card(HICON[k],esc(v.n),`<p class="muted" style="margin:0">${esc(v.d)}</p><p class="sm" style="margin:8px 0 0"><b>🔬 What to check:</b> ${esc(v.t)}</p>`)).join("");
  if(HB==="a11y") c=card("🧭","POUR",`<dl><dt>Perceivable</dt><dd>Alt text, captions, contrast, not colour-only.</dd><dt>Operable</dt><dd>Keyboard, enough time, focus visible and not obscured, no drag-only.</dd><dt>Understandable</dt><dd>Clear errors, consistent help, no redundant entry, accessible auth.</dd><dt>Robust</dt><dd>Semantic markup, name/role/value, status messages.</dd></dl>`)+
     Object.entries(A11Y).map(([k,v])=>card(HICON[k],esc(v.n),`<p class="muted" style="margin:0">${esc(v.d)}</p>`)).join("")+
     card("🧰","Audit toolkit",`<dl><dt>Keyboard pass</dt><dd>Tab / Shift+Tab / Enter / Space / Esc / arrows through every flow. Watch focus order and visibility.</dd><dt>Screen readers</dt><dd>VoiceOver (⌘F5) + Safari, NVDA + Firefox/Chrome. Test headings, landmarks, forms and live regions.</dd><dt>Zoom & reflow</dt><dd>200% text, 400% zoom at 1280px, which should reflow at 320 CSS px.</dd><dt>Automated</dt><dd>axe / Lighthouse catch ~30–40%. Manual testing is mandatory.</dd></dl>`);
  if(HB==="design") c=QUIZZES.studio.qs.map(q=>card("🧪",esc(q.opts[q.a].length>72?q.opts[q.a].slice(0,70)+"…":q.opts[q.a]),`<p class="muted sm" style="margin:0"><b>Scenario:</b> ${esc(q.q)}</p><p class="muted sm" style="margin:6px 0 0">${q.x}</p>`)).join("")+
     card("📐","Formative vs summative",`<dl><dt>Formative</dt><dd>Find and fix problems. Small n (5–8 per segment), qualitative, iterate.</dd><dt>Summative</dt><dd>Measure and compare. Larger n, predefined metrics, confidence intervals, baselines.</dd><dt>Between vs within subjects</dt><dd>Within needs fewer participants but needs counterbalancing; between avoids carry-over but needs more people.</dd></dl>`);
  if(HB==="session") c=QUIZZES.facil.qs.map(q=>card("🎙️",esc(q.q.length>70?q.q.slice(0,68)+"…":q.q),`<p class="sm" style="margin:0"><b>Do:</b> ${esc(q.opts[q.a])}</p><p class="muted sm" style="margin:6px 0 0">${q.x}</p>`)).join("")+
     card("✅","Session checklist",`<dl><dt>Before</dt><dd>Research questions, screener, consent, pilot, accessible stimuli, distress protocol, data handling.</dd><dt>During</dt><dd>Neutral prompts, boomerang questions, time limits, protect the participant.</dd><dt>After</dt><dd>Same-day debrief, affinity mapping, severity, evidence clips, delete PII per policy.</dd></dl>`);
  if(HB==="stats") c=card("🚦","Nielsen severity",`<dl>${SEV.map(([n,l])=>`<dt>${n} · ${l}</dt><dd>${SEV_DESC[n]}</dd>`).join("")}</dl><p class="muted sm" style="margin:10px 0 0">Weigh how often it happens, how bad the impact is and whether users can learn around it, plus business or legal risk.</p>`)+
     card("📏","Small samples, honestly",`<dl><dt>Report a range</dt><dd>'7 of 9 succeeded' plus the likely range, never a bare percentage.</dd><dt>Typical time</dt><dd>Use the median: a few slow participants distort the average.</dd><dt>How many users?</dt><dd>~5 per segment to find common problems; many more to measure precisely.</dd><dt>Use tools</dt><dd>Let a calculator do the maths; you choose and explain the measure.</dd></dl>`)+
     card("🧮","SUS",`<dl><dt>Score</dt><dd>0–100 from a standard scoring sheet. Not a percentage.</dd><dt>Benchmarks</dt><dd>~68 average · ~80 excellent (top 10%) · below ~50 poor</dd><dt>Short form</dt><dd>UMUX-Lite (2 items) maps onto the SUS scale.</dd></dl>`)+
     card("🧪","A/B hygiene",`<dl><dt>Pre-register</dt><dd>Main metric, smallest difference worth detecting, duration (full weeks).</dd><dt>No peeking</dt><dd>Or use sequential methods.</dd><dt>SRM check</dt><dd>If a 50/50 split comes out clearly uneven, find the bug before reading results.</dd><dt>Novelty effects</dt><dd>Watch effects decay over time.</dd><dt>Report</dt><dd>How big the difference is, and how certain.</dd></dl>`);
  return c;
};


function noteSections(){ return NOTE_ORDER.flatMap(k=>NOTES[k].sections.map(s=>({...s,topic:k}))); }
function noteHTML(s,showTopic){
  const done=!!S.studied[s.id], li=a=>a.map(x=>`<li>${x}</li>`).join("");
  const goes=(s.go||[]).map(id=>{const m=mById(id); return m?`<button class="chip" onclick="openMission('${id}')">${missionIcon(m)} ${esc(missionTitle(m))}</button>`:"";}).join("");
  return `<article class="note ${done?"done":""}" id="n-${s.id}">
   <header class="note-h"><div>${showTopic?`<div class="pill sm">${HB_LABEL[s.topic]}</div>`:""}<h2>${s.t}</h2></div>
    <div class="row noprint" style="gap:8px;align-items:center"><button class="chip ai-ask" onclick="aiAboutNote('${s.id}')" title="Ask the UX mentor about this section">✨ Ask</button><label class="studied noprint"><input type="checkbox" ${done?"checked":""} onchange="markStudied('${s.id}',this.checked)"> Studied</label></div></header>
   ${s.def?`<p class="note-def"><b>In one line:</b> ${s.def}</p>`:""}<div class="note-o">${s.o}</div>
   ${typeof DIAGRAMS!=="undefined"&&DIAGRAMS[s.id]?dgHTML(s.id):""}
   ${s.k?`<h4>🔑 Key points</h4><ul class="keys">${li(s.k)}</ul>`:""}
   ${s.ex?`<div class="nbox ex"><b>💡 Example</b><p>${s.ex}</p></div>`:""}
   ${s.m?`<div class="nbox mis"><b>⚠️ Common mistakes</b><ul>${li(s.m)}</ul></div>`:""}
   ${s.tip?`<div class="nbox tip"><b>🎯 Tester's tip</b><p>${s.tip}</p></div>`:""}
   ${goes?`<div class="note-go noprint"><span class="muted sm">Practise:</span> ${goes}</div>`:""}
   <details class="mynote noprint" ${S.mynotes[s.id]?"open":""}><summary>📝 My notes${S.mynotes[s.id]?" ·  saved":""}</summary>
    <textarea rows="3" placeholder="Write your own notes, examples from your work, questions…" oninput="saveMyNote('${s.id}',this.value)">${esc(S.mynotes[s.id]||"")}</textarea></details>
  </article>`;
}
let _noteT;
function saveMyNote(id,v){ clearTimeout(_noteT); _noteT=setTimeout(()=>{ if(v.trim()) S.mynotes[id]=v; else delete S.mynotes[id]; save(); },300); }
function markStudied(id,on){
  if(on) S.studied[id]=Date.now(); else delete S.studied[id]; save();
  const el=document.getElementById("n-"+id); if(el) el.classList.toggle("done",on);
  if(on) beep("soft");
  hbProgress();
  const all=noteSections(); if(on&&all.every(s=>S.studied[s.id])){ confetti(); toast("📘 You've studied every note in the Handbook!"); }
}
function hbProgress(){
  const all=noteSections(), n=all.filter(s=>S.studied[s.id]).length, el=document.getElementById("hbprog");
  if(el) el.innerHTML=`<div class="nbar"><i style="width:${n/all.length*100}%"></i></div><span class="sm muted">${n}/${all.length} studied</span>`;
  document.querySelectorAll(".toc a[data-id]").forEach(a=>a.classList.toggle("done",!!S.studied[a.dataset.id]));
  document.querySelectorAll(".tab[data-t]").forEach(b=>{const t=b.dataset.t,secs=NOTES[t].sections,d=secs.filter(s=>S.studied[s.id]).length;b.querySelector(".tcount").textContent=d===secs.length?"✓":`${d}/${secs.length}`;});
}
function hbSearch(v){ HBQ=v; clearTimeout(_noteT); _noteT=setTimeout(()=>{ renderHB(); const i=document.getElementById("hbq"); i.focus(); i.setSelectionRange(v.length,v.length); },200); }
function hbNav(k){
  const i=NOTE_ORDER.indexOf(k),p=NOTE_ORDER[i-1],n=NOTE_ORDER[i+1];
  const b=(t,dir)=>`<button class="hbn-${dir}" onclick="HB='${t}';HBMODE='notes';renderHB();scrollTo(0,0)"><small>${dir==="prev"?"← Previous":"Next →"} · topic ${NOTE_ORDER.indexOf(t)+1} of ${NOTE_ORDER.length}</small><b>${HB_LABEL[t]}</b></button>`;
  return `<nav class="hbnav noprint">${p?b(p,"prev"):"<span></span>"}${n?b(n,"next"):`<span class="hbn-end">🎓 You've reached the last topic.</span>`}</nav>`;
}
function renderHB(){
  const strip=h=>h.replace(/<[^>]+>/g,"");
  let body="";
  if(HBQ.trim().length>1){
    const q=HBQ.trim().toLowerCase();
    const hits=noteSections().filter(s=>strip([s.t,s.o,...(s.k||[]),s.ex||"",...(s.m||[]),s.tip||"",S.mynotes[s.id]||""].join(" ")).toLowerCase().includes(q));
    const gh=GLOSSARY.filter(g=>[g.t,g.f||"",...(g.al||[])].join(" ").toLowerCase().includes(q)).slice(0,6);
    body=(gh.length?`<div class="gl-hits"><b class="sm">📖 Glossary</b><div class="gl-grid">${gh.map(g=>`<div class="gl-item">${glossEntryHTML(g,1)}</div>`).join("")}</div></div>`:"")+`<p class="muted">${hits.length} section${hits.length===1?"":"s"} match “${esc(HBQ)}”</p>`+(hits.map(s=>noteHTML(s,true)).join("")||`<div class="card muted">No notes match. Try a shorter term, e.g. “contrast”, “auto layout”, “SUS”.</div>`);
  } else {
    const tabs=`<div class="tabs" role="tablist">${NOTE_ORDER.map((k,i)=>{return `<button role="tab" data-t="${k}" aria-selected="${HB===k}" class="tab ${HB===k?"on":""}" onclick="HB='${k}';renderHB();scrollTo(0,0)"><span class="tnum">${i+1}</span>${HB_LABEL[k]} <span class="tcount"></span></button>`;}).join("")}<button role="tab" aria-selected="${HB==="glossary"}" class="tab gtab ${HB==="glossary"?"on":""}" onclick="HB='glossary';renderHB();scrollTo(0,0)">📖 Glossary <span class="tcount">${GLOSSARY.length}</span></button></div>`;
    if(HB==="glossary") body=tabs+`<div id="glhost">${glossaryHTML()}</div>`; else {
    const N=NOTES[HB]; const hasRef=!["foundations","research","process","testing","consistency","basics","patterns","psych","onboard","search"].includes(HB);
    const modes=`<div class="seg noprint"><button class="${HBMODE==="notes"?"on":""}" onclick="HBMODE='notes';renderHB()">📘 Study notes</button>${hasRef?`<button class="${HBMODE==="ref"?"on":""}" onclick="HBMODE='ref';renderHB()">⚡ Quick reference</button>`:""}</div>`;
    if(HBMODE==="ref"&&hasRef) body=tabs+modes+`<div class="hb">${refCards(HB)}</div>`;
    else body=tabs+modes+`<div class="notes-wrap"><nav class="toc noprint"><span class="sm muted">Topic ${NOTE_ORDER.indexOf(HB)+1} of ${NOTE_ORDER.length}</span><b>${N.icon} ${N.title}</b>${N.sections.map((s,i)=>`<a href="#n-${s.id}" data-id="${s.id}" onclick="event.preventDefault();document.getElementById('n-${s.id}').scrollIntoView({behavior:'smooth'})">${i+1}. ${s.t}</a>`).join("")}</nav>
      <div class="notes"><div class="card note-intro"><h2 style="margin:0 0 4px">${N.icon} ${N.title}</h2><p class="muted" style="margin:0">${N.intro}</p><p class="sm muted" style="margin:8px 0 0">💡 Click any <span class="term" style="pointer-events:none">underlined term</span> for its meaning, or double-click any word to look it up.</p></div>${N.sections.map(s=>noteHTML(s)).join("")}${hbNav(HB)}</div></div>`;
  } }
  main().innerHTML=`<div class="hb-top noprint"><input id="hbq" class="hbq" type="search" placeholder="🔎 Search all notes (e.g. contrast, auto layout, SUS, sample size)…" value="${esc(HBQ)}" oninput="hbSearch(this.value)">
    <div id="hbprog" class="hbprog"></div><button class="btn plain sm" onclick="window.print()">🖨️ Print / PDF</button></div>${body}`;
  hbProgress(); initDiagrams(main());
  main().querySelectorAll(".notes .note,.hb .card").forEach(n=>glossLinkify(n)); glossLinkifyDefs(main());
}
VIEWS.handbook=function(tab){
  if(typeof tab==="string"){ if(NOTES[tab]||tab==="glossary"){HB=tab;HBMODE="notes";} HBQ=""; }
  setBar("Handbook"); renderHB();
};

/* ---------- PROFILE ---------- */
VIEWS.profile=function(){
  setBar("Profile & settings");
  const sw=(on,fn)=>`<button class="sw ${on?"on":""}" role="switch" aria-checked="${on}" onclick="${fn};VIEWS.profile()"></button>`;
  main().innerHTML=`<div class="grid g2" style="margin-top:8px">
   <div class="card"><h2>You</h2>
    <div class="field" style="margin:12px 0"><label for="pnm">Name on certificate</label><input id="pnm" class="input" value="${esc(S.name)}" maxlength="40" onchange="S.name=this.value.trim()||S.name;save();renderNav();toast('Saved')"></div>
    <label class="sm" style="font-weight:700">Avatar</label><div class="avs" style="justify-content:flex-start">${AVATARS.map(a=>`<button class="${a===S.avatar?"on":""}" onclick="S.avatar='${a}';save();VIEWS.profile();renderNav()">${a}</button>`).join("")}</div></div>
   <div class="card"><h2>Settings</h2>
    <div class="toggle"><div><b>Mentor tips</b><div class="sm muted">Maya explains each mission type the first time</div></div>${sw(S.coach,"S.coach=!S.coach;if(S.coach)S.seen={};save()")}</div>
    <div class="toggle"><div><b>Free play</b><div class="sm muted">Unlock every mission on the map</div></div>${sw(S.free,"S.free=!S.free;save()")}</div>
    <div class="toggle"><div><b>Sound effects</b><div class="sm muted">Subtle feedback tones</div></div>${sw(S.sound,"S.sound=!S.sound;save();renderNav()")}</div>
    <div class="toggle"><div><b>Theme</b><div class="sm muted">Light / dark</div></div><button class="btn plain" onclick="toggleTheme()">◐ Switch</button></div>
    <div class="toggle"><div><b>Replay intro</b><div class="sm muted">See the onboarding again</div></div><button class="btn plain" onclick="onboarding(0)">▶ Replay</button></div>
    <div class="toggle"><div><b style="color:var(--bad)">Reset progress</b><div class="sm muted">Clears XP, scores, badges and history; keeps your name</div></div><button class="btn danger" onclick="resetAll()">Reset</button></div>
   </div></div>
   <div class="card" style="margin-top:16px"><div class="row between"><h2 style="margin:0">💾 Your data</h2><span class="pill" id="dengine">…</span></div>
    <p class="muted sm" style="margin:8px 0 14px">This browser is the database. Your profile, scores and full attempt history are stored on this device in <b>IndexedDB</b>. Nothing is sent to a server, even on the hosted site. Export a backup to move your progress to another browser or device.</p>
    <div class="grid g4" id="dstats"></div>
    <div class="row" style="margin-top:16px">
     <button class="btn" onclick="exportData()">⬇️ Export backup (.json)</button>
     <label class="btn plain" style="cursor:pointer">⬆️ Import backup<input type="file" accept="application/json,.json" style="display:none" onchange="importData(this.files[0]);this.value=''"></label>
     <button class="btn plain" id="dpersist" onclick="askPersist()">🔒 Keep data permanently</button>
     <div class="grow"></div>
     <button class="btn ghost" style="color:var(--bad);border-color:var(--bad)" onclick="eraseAll()">🗑 Erase all data</button>
    </div></div>`;
  renderDataInfo();
};
const fmtBytes=b=>b==null?"—":b<1024?b+" B":b<1048576?(b/1024).toFixed(1)+" KB":b<1073741824?(b/1048576).toFixed(1)+" MB":(b/1073741824).toFixed(1)+" GB";
async function renderDataInfo(){
  const i=await DB.info(); if(CUR!=="profile"||!$("#dstats")) return;
  $("#dengine").textContent={indexeddb:"IndexedDB",localstorage:"localStorage (fallback)",memory:"Memory only: not saved"}[i.engine];
  if(i.engine==="memory") $("#dengine").className="pill bad";
  $("#dstats").innerHTML=`
   <div class="stat"><div class="si">🗄️</div><div><b>${i.count}</b><span>Attempts logged</span></div></div>
   <div class="stat"><div class="si">📦</div><div><b>${fmtBytes(i.usage)}</b><span>Storage used (this site)</span></div></div>
   <div class="stat"><div class="si">📏</div><div><b>${fmtBytes(i.quota)}</b><span>Quota available</span></div></div>
   <div class="stat"><div class="si">${i.persisted?"🔒":"🔓"}</div><div><b>${i.persisted?"Persistent":i.persisted===false?"Best-effort":"Unknown"}</b><span>${i.persisted?"Browser won't auto-evict":"May be cleared under storage pressure"}</span></div></div>`;
  const pb=$("#dpersist"); if(pb&&i.persisted){pb.disabled=true;pb.textContent="🔒 Persistent storage on";}
}
async function askPersist(){ const ok=await DB.persist(); toast(ok?"🔒 Storage marked persistent":"Browser declined. Export a backup to be safe."); renderDataInfo(); }
async function exportData(){
  DB.flush(S);
  const data=await DB.exportAll(S);
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download=`ux-test-quest-backup-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast(`⬇️ Exported ${data.attempts.length} attempts`);
}
async function importData(file){
  if(!file) return;
  try{
    const data=JSON.parse(await file.text());
    if(!confirm(`Import this backup? It replaces your current progress with ${data.attempts?data.attempts.length:0} attempts and ${data.state?data.state.xp||0:0} XP.`)) return;
    const st=await DB.importAll(data); loadState(st); renderNav(); go("dashboard"); toast("⬆️ Backup restored"); beep("win");
  }catch(e){ toast("⚠️ "+esc(e.message||"Couldn't read that file")); }
}
async function eraseAll(){
  if(!confirm("Erase ALL data stored by UX Test Quest in this browser (profile, scores, history)? Export a backup first if you want to keep it.")) return;
  await DB.wipe(); loadState(null); save(); renderNav(); go("dashboard"); onboarding(0);
}
async function resetAll(){
  if(!confirm("Reset XP, scores, badges and history? This can't be undone.")) return;
  const keep={name:S.name,avatar:S.avatar,sound:S.sound,onboarded:true,coach:S.coach};
  await DB.wipe(); loadState(keep); save(); go("dashboard"); toast("Progress reset");
}

/* ---------- HISTORY (reads the attempts store) ---------- */
let HF="all";
function attemptDetail(a){
  if(a.found!=null) return `${a.found}/${a.total} found · ${a.misses} misclicks · ${a.hints} hints · ${Math.floor(a.secs/60)}:${String(a.secs%60).padStart(2,"0")}`;
  if(a.caught!=null) return `${a.caught}/${a.total} caught · ${a.falseFlags} false flags`;
  if(a.correct!=null) return `${a.correct}/${a.total} correct`;
  return "";
}
VIEWS.history=async function(f){
  if(typeof f==="string") HF=f;
  setBar("History");
  main().innerHTML=`<div class="empty"><span class="e">⏳</span>Loading from the browser database…</div>`;
  const all=await DB.attempts(); if(CUR!=="history") return;
  if(!all.length){ main().innerHTML=`<div class="card" style="margin-top:8px"><div class="empty"><span class="e">📜</span><b>No attempts yet</b><br>Every mission you play is logged here with its score and details.<div style="margin-top:14px"><button class="btn" onclick="go('map')">🗺️ Open career map</button></div></div></div>`; return; }
  const list=HF==="all"?all:all.filter(a=>a.mission===HF);
  const days=new Set(all.map(a=>new Date(a.at).toDateString())).size;
  const avg=Math.round(all.reduce((s,a)=>s+a.pct,0)/all.length);
  const byM={}; all.forEach(a=>(byM[a.mission]=byM[a.mission]||[]).push(a.pct));
  const gains=Object.values(byM).filter(v=>v.length>1).map(v=>v[v.length-1]-v[0]);
  const gain=gains.length?Math.max(...gains):0;
  const last=list.slice(-30), W=Math.max(last.length,1);
  const bars=last.map((a,i)=>{const m=mById(a.mission),c=m?CHAPTERS[m.ch].c:"var(--accent)",h=Math.max(2,a.pct*1.4);
    return `<rect x="${i*(600/W)+2}" y="${150-h}" width="${600/W-4}" height="${h}" rx="3" fill="${c}"><title>${esc(m?missionTitle(m):a.mission)}: ${a.pct}% · ${new Date(a.at).toLocaleString()}</title></rect>`;}).join("");
  const played=[...new Set(all.map(a=>a.mission))].map(mById).filter(Boolean);
  main().innerHTML=`
   <div class="grid g4" style="margin-top:8px">
    <div class="stat"><div class="si">🎮</div><div><b>${all.length}</b><span>Attempts</span></div></div>
    <div class="stat"><div class="si">📈</div><div><b>${avg}%</b><span>Average score</span></div></div>
    <div class="stat"><div class="si">🚀</div><div><b>${gain>0?"+"+gain:gain} pts</b><span>Biggest improvement on a mission</span></div></div>
    <div class="stat"><div class="si">📅</div><div><b>${days}</b><span>Practice day${days===1?"":"s"}</span></div></div>
   </div>
   <div class="card" style="margin-top:16px"><div class="row between"><h2 style="margin:0">Score trend</h2>
     <select class="input" style="width:auto;padding:8px 12px" onchange="VIEWS.history(this.value)" aria-label="Filter by mission"><option value="all">All missions</option>${played.map(m=>`<option value="${m.id}" ${HF===m.id?"selected":""}>${esc(missionTitle(m))}</option>`).join("")}</select></div>
    <svg viewBox="0 0 600 160" width="100%" style="margin-top:12px;display:block" role="img" aria-label="Scores of the last ${last.length} attempts">
     <line x1="0" x2="600" y1="${150-70*1.4}" y2="${150-70*1.4}" stroke="var(--muted)" stroke-dasharray="4 4" opacity=".5"/><text x="596" y="${150-70*1.4-5}" text-anchor="end" style="font:600 10px system-ui;fill:var(--muted)">70% pass</text>
     <line x1="0" x2="600" y1="150" y2="150" stroke="var(--border)"/>${bars}</svg>
    <p class="xs muted" style="margin:6px 0 0">Last ${last.length} attempt${last.length===1?"":"s"}, oldest to newest. Bar colour = chapter. Hover for details.</p></div>
   <div class="card" style="margin-top:16px;padding:0;overflow:auto"><table class="tbl">
    <thead><tr><th>When</th><th>Mission</th><th>Score</th><th>Details</th></tr></thead>
    <tbody>${list.slice().reverse().map(a=>{const m=mById(a.mission);return `<tr><td class="nowrap">${new Date(a.at).toLocaleDateString(undefined,{day:"numeric",month:"short"})} <span class="muted">${new Date(a.at).toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"})}</span></td>
      <td>${m?missionIcon(m)+" "+esc(missionTitle(m)):esc(a.mission)}<div class="xs muted">${m?missionType(m):""}</div></td>
      <td class="nowrap"><b>${a.pct}%</b> ${starHTML(stars(a.pct))}</td><td class="sm muted">${attemptDetail(a)}</td></tr>`;}).join("")}</tbody></table></div>`;
};

/* ---------- CERTIFICATE ---------- */
VIEWS.certificate=function(){
  if((S.best.exam||0)<70){go("map");return;}
  setBar("Certificate");
  const avg=Math.round(MISSIONS.reduce((a,m)=>a+(S.best[m.id]||0),0)/MISSIONS.length);
  main().innerHTML=`<div class="cert"><div class="seal">🎓</div><div class="xs muted" style="letter-spacing:.22em;text-transform:uppercase;font-weight:700">Certificate of proficiency</div>
   <div class="nm">${esc(S.name||"UX Researcher")}</div>
   <p style="max-width:560px;margin:0 auto 6px">has demonstrated practitioner-level proficiency in <b>UX testing</b> through <b>UX Test Quest</b>: expert heuristic review, UI design critique, Material and Apple platform guidelines, responsive design, Figma fundamentals, WCAG 2.2 auditing, study design, facilitation, live observation, severity rating and usability statistics.</p>
   <div class="grid g3" style="max-width:560px;margin:22px auto"><div class="stat" style="justify-content:center"><div><b>${S.best.exam}%</b><span>Final exam</span></div></div><div class="stat" style="justify-content:center"><div><b>${avg}%</b><span>Avg. across missions</span></div></div><div class="stat" style="justify-content:center"><div><b>${esc(rank().name)}</b><span>Rank</span></div></div></div>
   <p class="sm muted">${new Date().toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"})} · Signed, Maya, Principal UX Researcher, Northwind Labs</p></div>
   <div class="row center noprint"><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button><button class="btn plain" onclick="go('dashboard')">Back to dashboard</button></div>`;
  confetti(200);
};

/* ---------- global keys ---------- */
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){const s=$$(".scrim").pop(); if(s&&s.dismissable) s.close(); return;}
  if($(".scrim")||/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if(CUR==="quiz"){
    const k=e.key.toLowerCase(); const opts=$$(".opts .opt:not(:disabled), .scale .opt:not(:disabled)");
    if(!opts.length){ if(e.key==="Enter"){const n=$("#qnext"); if(n&&n.offsetParent&&document.activeElement!==n){n.click();e.preventDefault();}} return; }
    if($(".scale")){ if(/^[0-4]$/.test(k)){const b=opts.find(o=>o.dataset.i===k); b&&b.click();} }
    else { const i="abcd".indexOf(k); if(i>=0){const b=$$(".opts .opt")[i]; if(b&&!b.disabled) b.click();} }
  }
});

/* ---------- boot ---------- */
function boot(){
  renderNav();
  go("dashboard");
  if(!S.onboarded) onboarding(0);
}
