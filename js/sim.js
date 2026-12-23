/* =========================================================
   SIM: Observation Room (watch a participant, flag problems live)
   ========================================================= */
var SIM=null;
const MOODS={neutral:["😐","Neutral"],happy:["🙂","Comfortable"],confused:["😕","Confused"],annoyed:["😤","Frustrated"]};
const CURSOR_SVG=`<svg class="fcur" id="fcur" viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.6L21 11z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

VIEWS.sim=function(m){
  const D=SESSIONS[m.mod], P=D.participant;
  SIM={m,D,t:0,last:0,speed:1,paused:true,dead:false,started:false,done:false,windows:[],caught:{},falseFlags:0,herring:null,step:0,ratings:{}};
  exitGuard="Leave the observation room? This session's notes will be lost.";
  setBar(`🎥 ${esc(D.title)}`,{focus:true,right:`<span class="recdot hide-sm">REC</span>`});
  main().innerHTML=`
   <div class="mstrip"><div class="mt"><span class="pill" style="background:color-mix(in srgb,${CHAPTERS[m.ch].c} 15%,transparent);color:${CHAPTERS[m.ch].c}">Live observation · moderated, think-aloud</span><h1>${esc(D.title)}</h1><p class="muted" style="margin:0"><b>Task given to ${esc(P.name)}:</b> “${esc(D.task)}”</p></div></div>
   <div class="sim">
    <div class="stage simstage" id="sstage">${D.html}${CURSOR_SVG}
     <div class="startover" id="sover"><div class="card">
      <div style="font-size:54px;line-height:1">${P.face}</div><h2 style="margin:8px 0 2px">${esc(P.name)}, ${P.age}</h2><p class="muted sm">${esc(P.bio)}</p>
      <ol class="steps" style="text-align:left;margin:12px 0 16px"><li>Watch and listen as ${esc(P.name)} thinks aloud.</li><li>Press <b>🚩 Flag</b> or <span class="kbd">Space</span> the moment a usability problem happens.</li><li>Personal preferences aren't problems. False flags cost points.</li></ol>
      <button class="btn lg" id="sgo" autofocus>▶ Start session</button></div></div>
    </div>
    <div class="hside">
     <div class="cam"><div class="face" id="pface">${P.face}</div><div><b>${esc(P.name)}</b><div class="xs" style="opacity:.75">Participant P3 · ${P.age}</div></div><span class="mood" id="pmood">😐 Neutral</span><span class="tag">● Webcam · ${esc(P.name)}</span></div>
     <div class="card" style="padding:14px">
      <button class="flagbtn" id="flagb" disabled>🚩 Flag issue <span class="kbd" style="background:rgba(255,255,255,.2);color:#fff;border-color:rgba(255,255,255,.4)">Space</span></button>
      <div class="timeline" id="tl"><i id="tlbar" style="width:0"></i></div>
      <div class="row between" style="margin-top:12px"><div class="ctrl"><button class="iconbtn" id="spp" disabled aria-label="Pause">⏸</button><div class="speed">${[1,1.5,2].map(s=>`<button data-s="${s}" class="${s===1?"on":""}">${s}×</button>`).join("")}</div></div><span class="sm"><b id="scaught">0</b> flagged · <span id="sclock" class="muted">00:00</span></span></div>
     </div>
     <div class="card" style="padding:14px"><div class="row between"><b>Live transcript</b><span class="xs muted">auto-notes</span></div><div class="transcript" id="tx"><div class="muted sm">Session hasn't started.</div></div></div>
    </div>
   </div>`;
  const cur=$("#fcur"), mk=$("#sstage .mk"), st=$("#sstage");
  const r=mk.getBoundingClientRect(), sr=st.getBoundingClientRect();
  cur.style.left=(r.left-sr.left+r.width/2)+"px"; cur.style.top=(r.top-sr.top+r.height/2)+"px";
  $("#sgo").onclick=startSim;
  $("#flagb").onclick=flag;
  $("#spp").onclick=togglePause;
  $$(".speed button").forEach(b=>b.onclick=()=>{SIM.speed=+b.dataset.s;$$(".speed button").forEach(x=>x.classList.toggle("on",x===b));});
  coach("This is the observation room. You're behind the glass while the moderator runs the session. Real researchers take timestamped notes, so <b>flag the moment a problem occurs</b>, not afterwards. Each flag counts if it's within a few seconds of the problem.","sim");
};
function simLoop(){
  if(!SIM||SIM.dead){clearInterval(simLoop.iv);return;}
  const ts=performance.now(); const dt=SIM.last?Math.min(ts-SIM.last,250):0; SIM.last=ts;
  if(!SIM.paused&&!SIM.done) SIM.t+=dt*SIM.speed;
  const s=Math.floor(SIM.t/1000), c=$("#sclock"); if(c) c.textContent=`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const fb=$("#flagb"); if(fb&&S.coach&&SIM.m.mod==="s1") fb.classList.toggle("glow",SIM.windows.some(w=>!SIM.caught[w.id]&&SIM.t>=w.start&&SIM.t<=w.end));
}
const sWait=ms=>new Promise(res=>{const target=SIM.t+ms;const me=SIM;(function chk(){if(me.dead) return; if(me.t>=target) res(); else setTimeout(chk,25);})();});
function startSim(){
  $("#sover").remove(); if(document.activeElement) document.activeElement.blur(); SIM.started=true; SIM.paused=false;
  $("#flagb").disabled=false; $("#spp").disabled=false; $("#tx").innerHTML="";
  beep("click"); clearInterval(simLoop.iv); SIM.last=0; simLoop.iv=setInterval(simLoop,30); runSim();
}
function togglePause(){SIM.paused=!SIM.paused; $("#spp").textContent=SIM.paused?"▶":"⏸"; $("#spp").setAttribute("aria-label",SIM.paused?"Play":"Pause"); $("#sstage").style.opacity=SIM.paused?.7:1;}
async function runSim(){
  const me=SIM, steps=me.D.steps;
  for(let i=0;i<steps.length;i++){ if(me.dead) return; me.step=i; $("#tlbar").style.width=(i/steps.length*100)+"%"; await doStep(steps[i]); }
  if(me.dead) return;
  $("#tlbar").style.width="100%"; await sWait(600); if(!me.dead) endPlayback();
}
const sEl=n=>$(`#sstage [data-el="${n}"]`);
function txLine(html,cls=""){
  const tx=$("#tx"); if(!tx) return; const s=Math.floor(SIM.t/1000);
  tx.insertAdjacentHTML("beforeend",`<div class="ln"><span class="ts">${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}</span><span class="${cls}">${html}</span></div>`);
  tx.scrollTop=tx.scrollHeight;
}
async function doStep(st){
  const stage=$("#sstage"), cur=$("#fcur");
  if(st.scr){ $$("#sstage [data-scr]").forEach(s=>s.hidden=s.dataset.scr!==st.scr); await sWait(350); }
  else if(st.say){
    if(st.mood){const md=MOODS[st.mood];$("#pmood").textContent=`${md[0]} ${md[1]}`;}
    if(st.herring) SIM.herring={start:SIM.t,end:SIM.t+5500};
    const b=document.createElement("div"); b.className="speech"; b.innerHTML=`<span class="nm">${esc(SIM.D.participant.name)}</span>${esc(st.say)}`;
    stage.appendChild(b);
    const cx=parseFloat(cur.style.left)||100, cy=parseFloat(cur.style.top)||100;
    b.style.left=clamp(cx-30,8,stage.clientWidth-b.offsetWidth-8)+"px";
    b.style.top=Math.max(8,cy-b.offsetHeight-22)+"px";
    $("#pface").classList.add("talk"); txLine(`<b>${esc(SIM.D.participant.name)}:</b> “${esc(st.say)}”`);
    await sWait(1300+st.say.length*48);
    b.remove(); $("#pface").classList.remove("talk");
  }
  else if(st.move){
    const el=sEl(st.move); if(!el) return; const r=el.getBoundingClientRect(), sr=stage.getBoundingClientRect();
    cur.style.transitionDuration=(700/SIM.speed)+"ms";
    cur.style.left=(r.left-sr.left+Math.min(r.width/2,60))+"px"; cur.style.top=(r.top-sr.top+r.height/2)+"px";
    await sWait(800);
  }
  else if(st.click){ cur.classList.remove("clk"); void cur.getBoundingClientRect(); cur.classList.add("clk"); await sWait(380); }
  else if(st.type){ const el=sEl(st.type[0]); el.textContent=""; el.style.color="#222"; for(const ch of st.type[1]){ if(SIM.dead) return; el.textContent+=ch; await sWait(65);} await sWait(250); }
  else if(st.act){ txLine(`[${esc(st.act)}]`,"act"); await sWait(600); }
  else if(st.set){ const el=sEl(st.set[0]); if(el) el.innerHTML=st.set[1]; await sWait(450); }
  else if(st.show){ const el=sEl(st.show); if(el) el.hidden=false; await sWait(350); }
  else if(st.issue){ SIM.windows.push({id:st.issue,start:SIM.t,end:SIM.t+6500}); }
  else if(st.wait){ await sWait(st.wait); }
}
function flag(){
  if(!SIM||!SIM.started||SIM.done) return;
  if(SIM.paused){toast("Session is paused");return;}
  const open=SIM.windows.filter(w=>!SIM.caught[w.id]&&SIM.t>=w.start&&SIM.t<=w.end);
  const pos=$("#tlbar").style.width;
  if(open.length){
    const w=open[0]; SIM.caught[w.id]={at:SIM.t}; const iss=SIM.D.issues[w.id];
    beep("flag"); addXP(10,(()=>{const r=$("#flagb").getBoundingClientRect();return {x:r.left+r.width/2,y:r.top};})());
    txLine(`🚩 Flagged: ${esc(iss.t)}`,"flag ok");
    $("#tl").insertAdjacentHTML("beforeend",`<span class="fm ok" style="left:${pos}"></span>`);
  } else {
    SIM.falseFlags++; beep("bad");
    const herring=SIM.herring&&SIM.t>=SIM.herring.start&&SIM.t<=SIM.herring.end;
    txLine(herring?"🚩 False flag: that's a personal preference, not a usability problem":"🚩 False flag: nothing problematic just happened","flag");
    $("#tl").insertAdjacentHTML("beforeend",`<span class="fm" style="left:${pos}"></span>`);
  }
  $("#scaught").textContent=Object.keys(SIM.caught).length;
}
function endPlayback(){
  SIM.done=true; const D=SIM.D, ids=Object.keys(D.issues), caught=ids.filter(i=>SIM.caught[i]);
  setBar(`🎥 ${esc(D.title)}: debrief`,{focus:true});
  main().innerHTML=`<div class="qwrap">
   <div class="card" style="text-align:center"><div style="font-size:40px">📝</div><h1>Session debrief</h1>
    <p class="muted">You flagged <b>${caught.length} of ${ids.length}</b> real issues, with <b>${SIM.falseFlags}</b> false flag${SIM.falseFlags===1?"":"s"}. Now rate the severity of each issue you caught, as you would in your synthesis.</p></div>
   <div id="rate">${caught.length?caught.map(id=>{const i=D.issues[id];return `<div class="card" style="margin-top:14px" data-id="${id}"><span class="pill good">🚩 Caught</span><h3 style="margin-top:8px">${esc(i.t)}</h3>
     <div class="scale">${SEV.map(([n,l])=>`<button class="opt sev${n}" data-v="${n}"><b>${n}</b><span>${l}</span></button>`).join("")}</div><div class="rfb"></div></div>`;}).join(""):`<div class="card" style="margin-top:14px"><div class="empty"><span class="e">🙈</span>No issues caught this time. See what you missed below.</div></div>`}</div>
   <div class="row center" style="margin-top:18px"><button class="btn lg" id="sdone" ${caught.length?"disabled":""}>See results →</button></div></div>`;
  $$("#rate .card[data-id]").forEach(card=>{
    const id=card.dataset.id, iss=D.issues[id];
    $$(".opt",card).forEach(b=>b.onclick=()=>{
      const v=+b.dataset.v, d=Math.abs(v-iss.sev); SIM.ratings[id]=d===0?10:d===1?5:0;
      $$(".opt",card).forEach(x=>{x.disabled=true; if(+x.dataset.v===iss.sev)x.classList.add("right");}); if(d) b.classList.add("wrong");
      answered(d===0); beep(d===0?"good":d===1?"soft":"bad");
      $(".rfb",card).innerHTML=`<div class="fb ${d===0?"good":d===1?"mid":"bad"}"><h4>${d===0?"Agreed":"Panel rating"}: ${iss.sev} · ${SEV[iss.sev][1]}</h4><p>${esc(iss.x)}</p></div>`;
      if(Object.keys(SIM.ratings).length===caught.length){const s=$("#sdone");s.disabled=false;s.focus();}
    });
  });
  $("#sdone").onclick=simResults;
}
function simResults(){
  const D=SIM.D, ids=Object.keys(D.issues), caught=ids.filter(i=>SIM.caught[i]);
  const raw=caught.length*20+Object.values(SIM.ratings).reduce((a,b)=>a+b,0)-SIM.falseFlags*5;
  const pct=clamp(Math.round(raw/(ids.length*30)*100),0,100);
  const prev=recordBest(SIM.m.id,pct,{caught:caught.length,total:ids.length,falseFlags:SIM.falseFlags}); exitGuard=null;
  addXP(Object.values(SIM.ratings).reduce((a,b)=>a+b,0)*2);
  if(caught.length===ids.length&&SIM.falseFlags===0) award("eagle");
  const nx=nextAfter(SIM.m.id);
  setBar(`🎥 ${esc(D.title)}: results`,{focus:true});
  main().innerHTML=`<div class="qwrap"><div class="card result"><span class="pill">Live observation</span>${ringSVG(pct)}${starHTML(stars(pct))}
   <p class="muted" style="margin:6px 0 0">${pct>=90?"Sharp eyes. You'd run a great note-taking rota.":pct>=70?"Good observation. Check the misses below.":"Observation is a skill. Replay and watch for hesitation, retries and workarounds."}${prev!=null&&pct>prev?" <b>New personal best!</b>":""}</p>
   <div class="rstats"><div><b>${caught.length}/${ids.length}</b>issues caught</div><div><b>${SIM.falseFlags}</b>false flags</div><div><b>${Object.values(SIM.ratings).filter(v=>v===10).length}</b>exact severity</div></div>
   <div class="row center"><button class="btn plain" onclick="go('sim',mById('${SIM.m.id}'))">↻ Replay session</button>${nx&&isUnlocked(MISSIONS.indexOf(nx))?`<button class="btn lg" onclick="openMission('${nx.id}')">Next: ${esc(missionTitle(nx))} →</button>`:`<button class="btn" onclick="go('map')">Back to map</button>`}</div></div>
   <div class="section-h"><h2>Research findings</h2><span class="sm muted">How the lead researcher logged this session</span></div>
   ${ids.map(id=>{const i=D.issues[id],c=SIM.caught[id];return `<details class="rv" ${c?"":"open"}><summary>${c?"✅":"❌ Missed:"} ${esc(i.t)} <span class="xs muted">· severity ${i.sev} (${SEV[i.sev][1]})</span></summary><p>${esc(i.x)}</p></details>`;}).join("")}
   <div class="card" style="margin-top:16px;display:flex;gap:12px"><div style="font-size:28px">💡</div><div><b>Observation tells</b><p class="muted sm" style="margin:4px 0 0">Watch for <b>retries</b>, <b>hesitation</b>, <b>workarounds</b> (phoning the clinic, screenshots, filler text) and <b>double actions</b>. Ignore comments about personal taste unless they block the task.</p></div></div>
  </div>`;
  animateRings(); if(pct>=70){confetti(pct>=90?170:90);beep("win");}
}
document.addEventListener("keyup",e=>{if(CUR==="sim"&&e.code==="Space")e.preventDefault();});
document.addEventListener("keydown",e=>{
  if(CUR!=="sim"||!SIM||$(".scrim")) return;
  if(e.code==="Space"){ e.preventDefault(); if(!SIM.started){const g=$("#sgo"); g&&g.click();} else if(!SIM.done) flag(); }
  if(e.key==="p"&&SIM.started&&!SIM.done) togglePause();
});
