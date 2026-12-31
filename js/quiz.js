/* =========================================================
   QUIZ: scenario challenges, severity rating, stats, exam
   ========================================================= */
let Q=null;
function prepQ(q,k){
  if(QUIZZES[k]&&QUIZZES[k].type==="scale") return Object.assign({type:"scale",src:k},q);
  const t=q.type||"mc";
  if(t==="mc"){const order=shuffle(q.opts.map((_,i)=>i));return Object.assign({},q,{type:"mc",opts:order.map(i=>q.opts[i]),a:order.indexOf(q.a),src:k});}
  return Object.assign({src:k},q);
}
function huntQ(mod){
  const L=HUNTS[mod].levels[Math.random()*HUNTS[mod].levels.length|0];
  const ids=Object.keys(L.issues), iss=L.issues[ids[Math.random()*ids.length|0]], cats=HUNTS[mod].cats;
  const pool=Object.keys(cats).filter(k=>k!==iss.a&&!(iss.alt||[]).includes(k));
  const keys=shuffle([iss.a,...shuffle(pool).slice(0,3)]);
  return {type:"mc",src:mod,q:HUNTS[mod].q,ctx:`<b>${esc(L.name)}</b>: ${esc(iss.t)}.`,opts:keys.map(k=>cats[k].n),a:keys.indexOf(iss.a),x:esc(iss.x)};
}
function buildExam(){
  const pick=(k,n)=>shuffle(QUIZZES[k].qs).slice(0,n).map(q=>prepQ(q,k));
  return shuffle(EXAM_RECIPE.flatMap(([kind,mod,n])=>kind==="hunt"?Array.from({length:n},()=>huntQ(mod)):pick(mod,n)));
}
VIEWS.quiz=function(m){
  const exam=m.mod==="exam";
  const D=exam?{title:"Final Certification Exam",icon:"🎓"}:QUIZZES[m.mod];
  const qs=exam?buildExam():shuffle(D.qs).map(q=>prepQ(q,m.mod));
  Q={m,D,qs,i:0,pts:0,max:qs.length*10,log:[],life:exam?1:2,exam};
  exitGuard="Leave this mission? Progress in this run will be lost.";
  showQ();
  coach(Q.m.mod==="duel"?"Design duels: compare variant <b>A</b> and <b>B</b>, then pick the answer with the right winner <i>and</i> the right reason. Stakeholders will ask you why, so principles beat taste.":exam?"Final exam: "+EXAM_N+" mixed questions across every chapter. You need <b>70%</b> to earn your certificate. Only one 50/50 this time. Good luck!"
   :m.mod==="triage"?"Rate each finding 0–4. Weigh <b>frequency × impact × persistence</b>, plus business risk. One level off still earns partial credit. Keys <span class='kbd'>0</span>–<span class='kbd'>4</span> work too."
   :"Scenario challenge. These are judgment calls you'll face on real projects. Use keys <span class='kbd'>A</span>–<span class='kbd'>D</span> to answer and <span class='kbd'>Enter</span> for next. Every answer comes with the reasoning.",
   exam?"exam":m.mod==="triage"?"quiz-scale":m.mod==="duel"?"quiz-duel":"quiz");
};
function showQ(){
  const q=Q.qs[Q.i],D=Q.D,c=CHAPTERS[Q.m.ch];
  setBar(`${D.icon} ${esc(D.title)}`,{focus:true,right:`<span class="chip hide-sm">${Q.i+1} / ${Q.qs.length}</span>`});
  let body="";
  if(q.type==="mc") body=`<div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  else if(q.type==="scale") body=`<div class="scale">${SEV.map(([n,l])=>`<button class="opt sev${n}" data-i="${n}"><b>${n}</b><span>${l}</span></button>`).join("")}</div>`;
  else body=`<div class="numin"><input id="numv" type="number" step="any" inputmode="decimal" placeholder="Your answer" aria-label="Your answer">${q.unit?`<b style="font-size:18px">${esc(q.unit)}</b>`:""}<button class="btn" id="numgo">Check</button><span class="xs muted">Tolerance ±${q.tol}</span></div>`;
  const lbl=Q.m.mod==="duel"?"Design duel":q.type==="scale"?"Rate the severity":q.type==="num"?"Calculate":Q.exam?`Exam · ${({heur:"Heuristics",a11y:"Accessibility",studio:"Study design",critique:"Plan critique",facil:"Facilitation",triage:"Severity",stats:"Stats",ui:"UI design",laws:"Laws of UX",duel:"Design duel",resp:"Responsive",responsive:"Responsive",platforms:"Material & Apple",figma:"Figma",figmaq:"Figma",methods:"Research methods",testing:"Testing types",strategy:"Competitive & SWOT",consistency:"Consistency",basicsq:"UX basics",patternsq:"UI patterns",psychq:"Cognitive psychology",onboardq:"Onboarding",searchq:"Search & filtering",uxproc:"UX process",ethics:"Ethics & content"})[q.src]||""}`:"Scenario";
  main().innerHTML=`<div class="qwrap">
   <div class="row between" style="margin:4px 0 14px"><div class="pips" id="qpips">${Q.qs.map((_,i)=>{const l=Q.log[i];return `<i class="${l?(l.ok?"ok":l.part?"part":"bad"):i===Q.i?"cur":""}"></i>`;}).join("")}</div>
    ${q.type==="mc"?`<button class="btn plain" id="ll" ${Q.life?"":"disabled"}>🎲 50/50 <span class="xs muted">(${Q.life} left)</span></button>`:""}</div>
   <div class="card qcard">
    <div class="who"><div class="face">👩🏾‍🔬</div><div><span class="pill" style="background:color-mix(in srgb,${c.c} 15%,transparent);color:${c.c}">${lbl}</span><div class="xs muted" style="margin-top:2px">Question ${Q.i+1} of ${Q.qs.length} · Score ${Q.pts}/${Q.max}${S.streak>=2?` · 🔥 ${S.streak}`:""}</div></div></div>
    <h2>${esc(q.q)}</h2>${q.ctx?`<div class="ctx">${q.ctx}</div>`:""}
    ${body}<div id="fb"></div>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn lg hidden" id="qnext">${Q.i+1<Q.qs.length?"Next question →":"See results"}</button></div>
   </div></div>`;
  $$(".opt").forEach(b=>b.onclick=()=>answerQ(b));
  if(q.type==="num"){const inp=$("#numv");inp.focus();inp.onkeydown=e=>{if(e.key==="Enter")answerQ();};$("#numgo").onclick=()=>answerQ();}
  const ll=$("#ll"); if(ll) ll.onclick=()=>{ if(!Q.life) return; Q.life--; const wrong=shuffle($$(".opts .opt").filter(b=>+b.dataset.i!==q.a)).slice(0,2); wrong.forEach(b=>{b.classList.add("gone");b.disabled=true;}); ll.disabled=true; ll.innerHTML=`🎲 50/50 <span class="xs muted">(${Q.life} left)</span>`; beep("soft"); };
  $("#qnext").onclick=()=>{Q.i++; Q.i<Q.qs.length?showQ():endQuiz();};
}
function answerQ(btn){
  const q=Q.qs[Q.i]; let pts=0,cls="bad",title="";
  if(q.type==="mc"){
    const i=+btn.dataset.i; Q.pick=i; $$(".opt").forEach(b=>{b.disabled=true; if(+b.dataset.i===q.a)b.classList.add("right");});
    if(i===q.a){pts=10;cls="good";title=["Exactly right.","Spot on.","That's the senior call.","Correct."][Math.random()*4|0];} else {btn.classList.add("wrong");title="Not the best call.";}
  } else if(q.type==="scale"){
    const v=+btn.dataset.i,d=Math.abs(v-q.a); Q.pick=v; $$(".opt").forEach(b=>{b.disabled=true; if(+b.dataset.i===q.a)b.classList.add("right");});
    if(d===0){pts=10;cls="good";title=`Spot on: severity ${q.a} (${SEV[q.a][1]}).`;}
    else if(d===1){pts=5;cls="mid";btn.classList.add("wrong");title=`Close. Panel consensus: ${q.a} (${SEV[q.a][1]}).`;}
    else {btn.classList.add("wrong");title=`Panel consensus: ${q.a} (${SEV[q.a][1]}).`;}
  } else {
    const inp=$("#numv"); if(inp.value.trim()===""){inp.focus();return;}
    const v=parseFloat(inp.value); Q.pick=v; inp.disabled=true; $("#numgo").disabled=true;
    if(Math.abs(v-q.a)<=q.tol+1e-9){pts=10;cls="good";title=`Correct: ${q.a}${q.unit||""}`;} else title=`You answered ${v}${q.unit||""}. Correct: ${q.a}${q.unit||""}`;
  }
  Q.pts+=pts; answered(pts===10); if(pts) addXP(pts*2); beep(pts===10?"good":pts?"soft":"bad");
  Q.log.push({q:q.q,ctx:q.ctx,ok:pts===10,part:pts===5,x:q.x});
  $("#fb").innerHTML=`<div class="fb ${cls}"><h4>${esc(title)}${pts?` <span class="pill good">+${pts*2} XP</span>`:""}</h4><p>${q.x}</p>${pts<10&&typeof aiExplainQuiz==="function"?`<button class="chip aiq-btn" onclick="aiExplainQuiz()">✨ Why was I wrong? Ask the mentor</button>`:""}</div>`;
  const pi=$$("#qpips i")[Q.i]; if(pi) pi.className=pts===10?"ok":pts?"part":"bad";
  const n=$("#qnext"); n.classList.remove("hidden"); n.focus();
}
function endQuiz(){
  const pct=Math.round(Q.pts/Q.max*100), prev=recordBest(Q.m.id,pct,{correct:Q.log.filter(l=>l.ok).length,total:Q.log.length});
  exitGuard=null;
  setBar(`${Q.D.icon} ${esc(Q.D.title)}: results`,{focus:true});
  const nx=nextAfter(Q.m.id), passed=pct>=70;
  const msg=Q.exam?(passed?"You passed. Your certificate is ready.":"Not quite 70% this time. Review the answers and retake it."):pct>=90?"Lead-level judgment. Excellent.":pct>=70?"Strong work. Review the misses below.":"Read through the reasoning below, then give it another go.";
  main().innerHTML=`<div class="qwrap">
   <div class="card result"><span class="pill">${Q.D.icon} ${esc(Q.D.title)}</span>
    ${ringSVG(pct,150,12,Q.exam&&!passed?"var(--bad)":"var(--accent)")}${starHTML(stars(pct))}
    <p class="muted" style="margin:6px 0 0">${msg}${prev!=null&&pct>prev?" <b>New personal best!</b>":""}</p>
    <div class="rstats"><div><b>${Q.log.filter(l=>l.ok).length}/${Q.log.length}</b>correct</div><div><b>${Q.log.filter(l=>l.part).length}</b>partial</div><div><b>${Q.pts*2}</b>XP earned</div></div>
    <div class="row center"><button class="btn plain" onclick="go('quiz',mById('${Q.m.id}'))">↻ ${Q.exam?"Retake":"Retry"}</button>
     ${Q.exam&&passed?`<button class="btn lg" onclick="go('certificate')">🎓 View certificate</button>`:nx&&isUnlocked(MISSIONS.indexOf(nx))?`<button class="btn lg" onclick="openMission('${nx.id}')">Next: ${esc(missionTitle(nx))} →</button>`:`<button class="btn" onclick="go('map')">Back to map</button>`}</div></div>
   <div class="section-h"><h2>Review</h2><span class="sm muted">Tap to see the reasoning</span></div>
   ${Q.log.map(l=>`<details class="rv" ${l.ok?"":"open"}><summary>${l.ok?"✅":l.part?"🟡":"❌"} ${esc(l.q)}</summary>${l.ctx?`<div class="ctx">${l.ctx}</div>`:""}<p>${l.x}</p></details>`).join("")}
  </div>`;
  animateRings(); if(pct>=70){confetti(pct>=90||Q.exam?200:90);beep("win");}
}
