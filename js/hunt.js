/* =========================================================
   HUNT: expert review (heuristics / WCAG) on mock screens
   ========================================================= */
let H=null;
VIEWS.hunt=function(m){
  const M=HUNTS[m.mod], L=M.levels[m.li], ids=Object.keys(L.issues);
  H={m,M,L,ids,found:{},pts:0,max:ids.length*25,misses:0,hints:0,first:0,t0:Date.now(),tab:"log"};
  exitGuard="Leave this review? Your progress in this run will be lost.";
  setBar(`${M.icon} ${esc(L.name)}`,{focus:true});
  main().innerHTML=`
   <div class="mstrip"><div class="mt"><span class="pill" style="background:color-mix(in srgb,${CHAPTERS[m.ch].c} 15%,transparent);color:${CHAPTERS[m.ch].c}">${missionType(m)}${L.pro?" · Advanced":""}</span><h1>${esc(L.name)}</h1><p class="muted" style="margin:0">${esc(L.brief)}</p></div>
    <div class="card flat" style="padding:12px 16px;display:flex;gap:16px;align-items:center"><div><div class="xs muted">Issues</div><div class="pips" id="pips">${ids.map(()=>"<i></i>").join("")}</div></div><div><div class="xs muted">Score</div><b id="hpts">0</b></div><div><div class="xs muted">Misses</div><b id="hmiss">0</b></div></div></div>
   <div class="hunt">
    <div class="stage inspect" id="stage">${L.html}<div class="lens" id="lens"></div></div>
    <div class="hside">
     <div class="card" style="padding:14px"><div class="row"><button class="btn plain grow" onclick="hint()">💡 Hint <span class="xs muted">−10 XP</span></button><button class="btn ghost grow" onclick="finishHunt(true)">Finish</button></div>
      <p class="xs muted" style="margin:10px 0 0">1st try +25 · 2nd try +15 · revealed +5 · each miss −3% of the final score.</p></div>
     <div class="card" style="padding:14px"><div class="panel-tabs"><button data-t="log" class="on">Findings</button><button data-t="cheat">${{heur:"Heuristics",a11y:"WCAG",ui:"UI principles"}[m.mod]} cheat sheet</button></div><div id="hpanel"></div></div>
    </div>
   </div>`;
  const st=$("#stage"), lens=$("#lens");
  st.addEventListener("click",onStageClick);
  st.addEventListener("pointermove",e=>{const r=st.getBoundingClientRect();lens.style.display="block";lens.style.left=(e.clientX-r.left)+"px";lens.style.top=(e.clientY-r.top)+"px";});
  st.addEventListener("pointerleave",()=>lens.style.display="none");
  $$(".panel-tabs button").forEach(b=>b.onclick=()=>{H.tab=b.dataset.t;$$(".panel-tabs button").forEach(x=>x.classList.toggle("on",x===b));renderPanel();});
  renderPanel(); updHunt();
  coach(m.mod==="ui"
    ?"Design critique. Look at the screen like a design lead in a crit: hierarchy, grouping, type, colour, target sizes, states. <b>Click each design flaw</b> and name the principle it breaks. The cheat sheet lists all 16 principles."
    :m.mod==="heur"
    ?"Expert review mode. Move the 🔍 lens over the screen and <b>click whatever you'd log as a finding</b>. Then pick the heuristic. In advanced levels some issues fit two heuristics, and either defensible answer scores. Misclicks lower your accuracy, so be deliberate."
    :"Accessibility audit. Grey monospace notes are <b>DevTools hints</b> (what you'd see in the code). Click each barrier and map it to the WCAG success criterion it fails.",
    "hunt-"+m.mod);
};
function renderPanel(){
  const p=$("#hpanel"); if(!p) return;
  if(H.tab==="cheat"){
    p.innerHTML=`<div class="cheat">${Object.entries(H.M.cats).map(([k,v])=>`<details><summary>${HICON[k]||""} ${esc(v.n)}</summary><p>${esc(v.d)}</p></details>`).join("")}</div>`;
    return;
  }
  const f=Object.entries(H.found);
  p.innerHTML=f.length?`<div class="log">${f.map(([id,v],i)=>{const iss=H.L.issues[id];return `<div class="logi ${v.rev?"rev":""}"><b>#${i+1} ${esc(iss.t)}</b>${HICON[v.k]||""} ${esc(H.M.cats[v.k].n)} · ${v.pts?"+"+v.pts:"revealed"}</div>`;}).join("")}</div>`
    :`<div class="empty"><span class="e">🗒️</span>No findings yet.<br>Click a problem area on the screen to log it.</div>`;
}
function updHunt(){
  const pips=$$("#pips i"); const vals=Object.values(H.found);
  pips.forEach((p,i)=>{p.className=vals[i]?(vals[i].rev?"rev":"ok"):"";});
  $("#hpts").textContent=H.pts; $("#hmiss").textContent=H.misses;
}
function onStageClick(e){
  e.preventDefault();
  const st=$("#stage"); const hs=e.target.closest("[data-hs]");
  if(hs && st.contains(hs)){
    const id=hs.dataset.hs; if(H.found[id]){toast("Already logged ✓");return;}
    beep("click"); classify(id,hs); return;
  }
  if(e.target.closest(".lens")) return;
  H.misses++; beep("bad"); updHunt();
  const r=st.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  const ring=document.createElement("div");ring.className="ring";ring.style.left=x+"px";ring.style.top=y+"px";
  const m=document.createElement("div");m.className="miss";m.textContent=["Not an issue","Looks fine here","Nothing to log here"][H.misses%3];m.style.left=x+"px";m.style.top=y+"px";
  st.append(ring,m); setTimeout(()=>{ring.remove();m.remove();},1000);
}
function classify(id,el){
  const iss=H.L.issues[id], cats=H.M.cats, alt=iss.alt||[];
  const pool=Object.keys(cats).filter(k=>k!==iss.a&&!alt.includes(k));
  const opts=shuffle([iss.a,...shuffle(pool).slice(0,3)]);
  let tries=0;
  const sc=modal(`<span class="pill">🔎 Finding logged</span><h2 style="margin-top:10px">${esc(H.M.catLabel)}</h2>
    <p class="muted sm" style="margin:0">Pick the <b>primary</b> ${H.m.mod==="a11y"?"criterion":H.m.mod==="ui"?"principle":"cause"}. Two attempts.</p>
    <div class="catgrid">${opts.map(k=>`<button class="cat" data-k="${k}"><span class="ce">${HICON[k]||"•"}</span><b>${esc(cats[k].n)}</b><span class="d">${esc(cats[k].d)}</span></button>`).join("")}</div>
    <div id="mfb"></div><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn plain" id="mclose">Cancel</button></div>`,{wide:true});
  sc.querySelector("#mclose").onclick=()=>sc.close();
  $$(".cat",sc).forEach(b=>b.onclick=()=>{
    const k=b.dataset.k; tries++;
    if(k===iss.a){
      b.classList.add("right"); const pts=tries===1?25:15; if(tries===1)H.first++;
      finding(id,el,pts,false,k); answered(true); beep("good"); addXP(pts);
      done(tries===1?"Spot on!":"Got it on the second try.","good",pts);
    } else {
      b.classList.add("wrong"); b.disabled=true; answered(false); beep("bad");
      if(tries>=2){ sc.querySelector(`[data-k="${iss.a}"]`).classList.add("right"); finding(id,el,5,true,iss.a); addXP(5); done(`Expert classification: ${cats[iss.a].n}`,"mid",5); }
      else $("#mfb",sc).innerHTML=`<div class="fb bad"><h4>Not the primary cause. One more try.</h4><p>Ask yourself: what's the root problem the user runs into here?</p></div>`;
    }
  });
  function done(title,cls,pts){
    $$(".cat",sc).forEach(x=>x.disabled=true);
    const {why,fix}=splitFix(iss.x);
    $("#mfb",sc).innerHTML=`<div class="fb ${cls}"><h4>${esc(title)} <span class="pill good">+${pts} XP</span></h4><p><b>${esc(iss.t)}.</b> ${esc(why)}</p>${fix?`<div class="fix"><b>💡 Recommended fix:</b> ${esc(fix)}</div>`:""}${alt.length?`<p class="xs muted">Also defensible: ${alt.map(a=>esc(cats[a].n)).join(", ")}.</p>`:""}</div>`;
    const c=$("#mclose",sc); c.textContent=Object.keys(H.found).length===H.ids.length?"See results →":"Continue hunting"; c.className="btn"; c.focus();
    c.onclick=()=>{sc.remove(); if(Object.keys(H.found).length===H.ids.length) setTimeout(()=>finishHunt(false),250);};
  }
}
function placePin(el,label,rev){
  el.classList.add("found"); if(rev) el.classList.add("rev");
  if(getComputedStyle(el).position==="static") el.style.position="relative";
  const p=document.createElement("span");p.className="pin";p.textContent=label;el.appendChild(p);
}
function finding(id,el,pts,rev,k){
  H.found[id]={pts,rev,k}; H.pts+=pts; if(!rev) award("first");
  placePin(el,Object.keys(H.found).length,rev);
  renderPanel(); updHunt();
}
function hint(){
  const left=H.ids.filter(k=>!H.found[k]); if(!left.length) return;
  const el=$("#stage").querySelector(`[data-hs="${left[Math.random()*left.length|0]}"]`);
  el.classList.remove("hintpulse"); void el.offsetWidth; el.classList.add("hintpulse"); el.scrollIntoView({block:"center",behavior:"smooth"});
  H.hints++; addXP(-10); toast("💡 Look at the pulsing area");
}
function finishHunt(manual){
  const left=H.ids.filter(k=>!H.found[k]);
  if(manual && left.length && !confirm(`Finish now? The ${left.length} issue(s) you haven't found will be revealed with no points.`)) return;
  left.forEach(k=>{H.found[k]={pts:0,rev:true,k:H.L.issues[k].a,missed:true};});
  const pct=clamp(Math.round(H.pts/H.max*100-H.misses*3),0,100);
  const prev=recordBest(H.m.id,pct,{found:H.ids.length-left.length,total:H.ids.length,misses:H.misses,hints:H.hints,secs:Math.round((Date.now()-H.t0)/1000)});
  exitGuard=null;
  const secs=Math.round((Date.now()-H.t0)/1000), nx=nextAfter(H.m.id);
  main().innerHTML=`<div class="qwrap">
   <div class="card result"><span class="pill">${missionType(H.m)} · ${esc(H.L.name)}</span>
    ${ringSVG(pct)}${starHTML(stars(pct))}
    <p class="muted" style="margin:6px 0 0">${pct>=90?"Outstanding review. That's lead-level rigour.":pct>=70?"Solid review. A couple of things to sharpen.":"Worth another pass. Read the debrief below, then replay."}${prev!=null&&pct>prev?" <b>New personal best!</b>":""}</p>
    <div class="rstats"><div><b>${H.ids.length-left.length}/${H.ids.length}</b>found</div><div><b>${H.first}</b>first-try</div><div><b>${H.misses}</b>misclicks</div><div><b>${H.hints}</b>hints</div><div><b>${Math.floor(secs/60)}:${String(secs%60).padStart(2,"0")}</b>time</div></div>
    <div class="row center"><button class="btn plain" onclick="go('hunt',mById('${H.m.id}'))">↻ Replay</button>${nx&&isUnlocked(MISSIONS.indexOf(nx))?`<button class="btn lg" onclick="openMission('${nx.id}')">Next: ${esc(missionTitle(nx))} →</button>`:`<button class="btn" onclick="go('map')">Back to map</button>`}</div></div>
   <div class="section-h"><h2>Expert debrief</h2><span class="sm muted">What a senior reviewer would log</span></div>
   ${H.ids.map(k=>{const i=H.L.issues[k],f=H.found[k],{why,fix}=splitFix(i.x);return `<details class="rv" ${f.missed?"open":""}><summary>${f.missed?"❌":f.rev?"🟡":"✅"} ${esc(i.t)} <span class="xs muted">· ${HICON[i.a]||""} ${esc(H.M.cats[i.a].n)}</span></summary><p>${esc(why)}</p>${fix?`<div class="fix"><b>💡 Fix:</b> ${esc(fix)}</div>`:""}</details>`;}).join("")}
  </div>`;
  animateRings(); if(pct>=70){confetti(pct>=90?170:90);beep("win");}
}
