/* =====================================================================
   INTERACTIVE DIAGRAMS: 3D + glassmorphism explainers embedded in the
   Handbook study notes. Keyed by note section id (see notes.js).
   Each: t title, h() scene HTML, c() controls HTML, i0 initial info,
   init(api) wiring, tilt:false to disable pointer tilt.
   ===================================================================== */
const DIAGRAMS={};
let DGN=0;
/* 3D glass cuboid: w×d footprint, height via --h (animatable), colour "r,g,b" */
const cub=(w,d,h,c,top="",attrs="")=>`<div class="cub" ${attrs} style="width:${w}px;height:${d}px;--h:${h}px;--c:${c}"><i class="f bk"></i><i class="f lf"></i><i class="f rt"></i><i class="f fr"></i><i class="f tp">${top}</i></div>`;
const gb=(k,label,on,attr="data-k")=>`<button class="gbtn${on?" on":""}" ${attr}="${k}">${label}</button>`;
function dgPick(api,data,fmt){
  const show=k=>{ api.qa("[data-k]").forEach(e=>e.classList.toggle("sel",e.dataset.k===k)); const [h,b]=fmt(k,data[k]); api.info(h,b); };
  api.qa("[data-k]").forEach(e=>e.addEventListener("click",ev=>{ev.stopPropagation();show(e.dataset.k);}));
  return show;
}
function dgSeg(api,attr,cb){ // segmented buttons: data-<attr>
  api.qa(`[data-${attr}]`).forEach(b=>b.addEventListener("click",()=>{ api.qa(`[data-${attr}]`).forEach(x=>x.classList.toggle("on",x===b)); cb(b.dataset[attr]); }));
}
function dgHTML(id){
  const d=DIAGRAMS[id];
  return `<figure class="dg" data-dg="${id}"><figcaption class="dg-cap"><span class="dg-badge">◆ Interactive 3D</span><span>${d.t}</span><span class="dg-hint">${d.hint||"Click to explore · move the pointer to tilt"}</span></figcaption>
  <div class="dg-stage"><div class="dg-scene">${d.h()}</div>${d.c?`<div class="dg-ctrl">${d.c()}</div>`:""}<div class="dg-info glass" aria-live="polite">${d.i0||""}</div></div></figure>`;
}
function initDiagrams(root){
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.querySelectorAll(".dg[data-dg]").forEach(fig=>{
    const d=DIAGRAMS[fig.dataset.dg], st=fig.querySelector(".dg-stage"), sc=fig.querySelector(".dg-scene"), inf=fig.querySelector(".dg-info");
    const api={fig,q:s=>fig.querySelector(s),qa:s=>[...fig.querySelectorAll(s)],info:(h,b)=>{inf.innerHTML=`<b class="h">${h}</b>${b}`;}};
    if(!still&&d.tilt!==false){
      st.addEventListener("pointermove",e=>{ if(e.target.closest(".dg-ctrl,.dg-info")) return;
        const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        sc.style.setProperty("--rx",(-y*9).toFixed(2)+"deg"); sc.style.setProperty("--ry",(x*13).toFixed(2)+"deg"); });
      st.addEventListener("pointerleave",()=>{ sc.style.setProperty("--rx","0deg"); sc.style.setProperty("--ry","0deg"); });
    }
    try{ d.init&&d.init(api); }catch(e){ console.error("diagram "+fig.dataset.dg,e); }
  });
}

/* ---------------- FOUNDATIONS ---------------- */
(()=>{const U={
  eff:{n:"Effectiveness",e:"🎯",c:"139,92,246",b:"Can users achieve the goal <b>accurately and completely</b>?<br>📏 Measure: task success rate, error rate, completeness of the outcome."},
  effi:{n:"Efficiency",e:"⚡",c:"6,182,212",b:"How many <b>resources</b> (time, effort) does it take?<br>📏 Measure: time on task, steps/clicks, deviations from the optimal path, lostness."},
  sat:{n:"Satisfaction",e:"😊",c:"236,72,153",b:"How do users <b>feel</b> about the experience?<br>📏 Measure: SEQ after each task, SUS or UMUX-Lite after the session, comments and body language."},
  ctx:{n:"Context of use",e:"🌍",b:"The floor all three pillars stand on: <b>who</b> (users and abilities), <b>what</b> (goals and tasks), <b>where</b> (device, environment, interruptions, connectivity). Change the context and the usability changes, so always recruit and set tasks to match the real context."}};
DIAGRAMS["fd-what"]={t:"Usability = three pillars on the context of use (ISO 9241-11)",
  h:()=>`<div class="iso" style="--base:rotateX(56deg) rotateZ(-30deg)"><div class="floor glass-flat" data-k="ctx" style="width:440px;height:190px"><span class="floor-lbl">🌍 CONTEXT OF USE · users · goals · environment</span>
    <div class="row3">${["eff","effi","sat"].map(k=>cub(92,92,0,U[k].c,`<span style="font-size:26px">${U[k].e}</span><small>${U[k].n}</small>`,`data-k="${k}"`)).join("")}</div></div></div>`,
  c:()=>Object.entries(U).map(([k,v])=>gb(k,v.e+" "+v.n)).join(""),
  i0:"<b class='h'>Click a pillar or the floor</b>Usability has three measurable dimensions, and only exists <i>in a context</i>.",
  init(api){ dgPick(api,U,(k,v)=>[v.e+" "+v.n,v.b]); setTimeout(()=>api.qa(".cub").forEach(c=>c.style.setProperty("--h","120px")),80); }};})();

(()=>{const M=[
 ["Interviews",10,20,"disc","What people <b>say</b> about needs, motivations and past behaviour. Generative; ~5–15 per segment."],
 ["Focus groups",8,42,"disc","Group discussion. Useful for attitudes and vocabulary; poor for usability (groupthink, no behaviour)."],
 ["Surveys",16,86,"meas","Attitudes at scale: satisfaction, preferences, demographics. Self-report, so it isn't behaviour."],
 ["Desirability",28,62,"eval","Participants choose adjectives for a design (e.g. reaction cards). Measures brand and emotional perception."],
 ["Card sorting",36,40,"disc","How people group and label content. Open sort generates the IA; closed sort validates categories."],
 ["Diary study",44,16,"disc","Self-reported behaviour over days or weeks, in real context. Great for longitudinal and infrequent tasks."],
 ["Contextual inquiry",72,12,"disc","Observe and interview people in their real environment while they work. Rich, generative insight."],
 ["Usability testing",64,30,"eval","Watch people attempt tasks (moderated, qualitative). Finds <b>why</b> problems happen. The core evaluative method."],
 ["Tree testing",56,70,"eval","Can people find items in a text-only hierarchy? Success and directness metrics, ~50 participants."],
 ["Unmoderated benchmark",80,58,"meas","Task metrics at scale (20–100+): success, time, SEQ, compared across releases or competitors."],
 ["Eye tracking",92,44,"eval","Where people look. Answers visual-attention questions; expensive and rarely the first choice."],
 ["Analytics",74,88,"meas","What people <b>do</b> at scale on the live product, but never <b>why</b>."],
 ["A/B testing",92,80,"meas","Live comparison of variants on a business metric. Needs high traffic and pre-registration."]];
const T={disc:"🌱 Discover (generative)",eval:"🔍 Evaluate a design",meas:"📏 Measure & benchmark"};
const pos=v=>11+v*0.78;
DIAGRAMS["fd-types"]={t:"The UX research landscape: say vs do × why vs how many",
  h:()=>`<div class="iso" style="--base:rotateX(24deg)"><div class="board glass-flat" style="width:580px;height:330px">
    <div class="ax-h"></div><div class="ax-v"></div>
    <span class="axl" style="left:50%;top:8px;transform:translateX(-50%)">▲ QUANTITATIVE · how many, how much</span>
    <span class="axl" style="left:50%;bottom:8px;transform:translateX(-50%)">▼ QUALITATIVE · why, and how to fix</span>
    <span class="axl vl" style="left:6px;top:50%">ATTITUDINAL · what people say</span>
    <span class="axl vr" style="right:6px;top:50%">BEHAVIOURAL · what people do</span>
    ${M.map((m,i)=>`<button class="mchip t-${m[3]}" data-k="${i}" data-tag="${m[3]}" style="left:${pos(m[1])}%;bottom:${pos(m[2])}%">${m[0]}</button>`).join("")}</div></div>`,
  c:()=>`<span class="sm">Best for:</span>`+gb("all","All",true,"data-f")+Object.entries(T).map(([k,v])=>gb(k,v,false,"data-f")).join(""),
  i0:"<b class='h'>Click any method</b>Methods sit on two axes: <b>attitudinal ↔ behavioural</b> and <b>qualitative ↔ quantitative</b>. Pair a quantitative method with a qualitative one to see both what happens and why.",
  init(api){ dgPick(api,M,(k,m)=>[m[0],`${m[4]}<br><span class="sm">${T[m[3]]} · ${m[1]>50?"Behavioural":"Attitudinal"} · ${m[2]>50?"Quantitative":"Qualitative"}</span>`]);
    dgSeg(api,"f",f=>api.qa(".mchip").forEach(c=>c.classList.toggle("dim",f!=="all"&&c.dataset.tag!==f))); }};})();

(()=>{const P=[
 ["🎯","Define","Business goal → the decision to make → 3–5 research questions.","Research questions agreed with stakeholders","Starting with 'let's test the app' and no questions"],
 ["🗺️","Plan","Method, participants, tasks, metrics, logistics, roles.","One-page test plan","Tasks that don't map to any research question"],
 ["👥","Recruit","Behavioural screener, segments, incentives, consent, scheduling, about 20% over-recruit.","Confirmed participant schedule","Recruiting colleagues or professional testers"],
 ["🧪","Pilot","Dry run of the script, prototype, tools and timing.","Fixed script and prototype","Finding the broken link with participant 1"],
 ["🎙️","Run","Neutral facilitation, think-aloud, timestamped notes, observers briefed.","Recordings and notes","Leading questions and helping too early"],
 ["🧩","Analyse","Debriefs, affinity mapping, frequency, severity, metrics.","Prioritised findings","Fixing every comment one person made"],
 ["📣","Report","Top findings → evidence → impact → recommendation, with clips.","Readout and highlight reel","60-slide decks nobody reads"],
 ["🔁","Follow up","Tickets with owners, retest the fixes, add to the research repository.","Tracked fixes and a retest","Research that ends at the readout"]];
DIAGRAMS["fd-process"]={t:"The research process: an 8-step loop",hint:"Use ◀ ▶ or click a card · tilt with the pointer",
  h:()=>`<div class="ring-wrap"><div class="pring">${P.map((p,i)=>`<button class="rcard glass" data-k="${i}" style="transform:rotateY(${i*45}deg) translateZ(270px)"><span class="rn">${i+1}</span><span style="font-size:26px">${p[0]}</span><b>${p[1]}</b></button>`).join("")}</div></div>`,
  c:()=>`<button class="gbtn" data-nav="-1">◀ Prev</button><button class="gbtn" data-nav="1">Next ▶</button><span class="sm" style="margin-left:6px">Step <b class="stepn">1</b> of 8. It's a loop: the follow-up feeds the next round.</span>`,
  init(api){ let cur=0; const ring=api.q(".pring");
    const go=i=>{ cur=(i+8)%8; ring.style.transform=`translateZ(-270px) rotateY(${-cur*45}deg)`; api.qa(".rcard").forEach((c,j)=>c.classList.toggle("sel",j===cur)); api.q(".stepn").textContent=cur+1;
      const p=P[cur]; api.info(`${p[0]} ${cur+1}. ${p[1]}`,`${p[2]}<br>📦 <b>Output:</b> ${p[3]}<br>⚠️ <b>Pitfall:</b> ${p[4]}`); };
    api.qa(".rcard").forEach((c,j)=>c.addEventListener("click",()=>go(j)));
    api.qa("[data-nav]").forEach(b=>b.addEventListener("click",()=>go(cur+ +b.dataset.nav)));
    go(0); }};})();

/* ---------------- CURVES (heuristics, sample size) ---------------- */
function curveDiagram(o){ return {t:o.t,hint:"Drag the sliders",
  h:()=>`<div class="iso" style="--base:rotateY(-9deg) rotateX(7deg)"><div class="chartp glass"><svg viewBox="0 0 540 250" class="curve"></svg><div class="big glass"><b class="v"></b><span class="sub"></span></div></div></div>`,
  c:()=>`<label>${o.nL} <input type="range" class="rn" min="1" max="${o.nMax}" value="${o.n0}"><b class="on"></b></label><label>${o.pL} <input type="range" class="rp" min="${o.pMin}" max="${o.pMax}" value="${o.p0}"><b class="op"></b></label>`,
  init(api){ const id="cg"+(++DGN), svg=api.q("svg"), X=n=>44+(n-1)/(o.nMax-1)*476, Y=v=>222-v*196;
    const draw=()=>{ const n=+api.q(".rn").value, p=api.q(".rp").value/100, f=k=>1-Math.pow(1-p,k);
      let pts=[]; for(let k=1;k<=o.nMax;k++) pts.push(`${X(k).toFixed(1)},${Y(f(k)).toFixed(1)}`);
      const need=Math.ceil(Math.log(1-o.target)/Math.log(1-p));
      svg.innerHTML=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa" stop-opacity=".65"/><stop offset="1" stop-color="#22d3ee" stop-opacity=".05"/></linearGradient></defs>
        ${[0,.25,.5,.75,1].map(v=>`<line x1="44" x2="520" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="38" y="${Y(v)+4}" text-anchor="end" class="tk">${v*100}%</text>`).join("")}
        ${Array.from({length:o.nMax},(_,k)=>k+1).filter(k=>k===1||k%5===0).map(k=>`<text x="${X(k)}" y="242" text-anchor="middle" class="tk">${k}</text>`).join("")}
        <line x1="44" x2="520" y1="${Y(o.target)}" y2="${Y(o.target)}" class="tl"/><text x="518" y="${Y(o.target)-6}" text-anchor="end" class="tk hi">target ${o.target*100}%</text>
        <path d="M${X(1)},${Y(0)} L${pts.join(" L")} L${X(o.nMax)},${Y(0)} Z" fill="url(#${id})"/>
        <polyline points="${pts.join(" ")}" class="ln"/>
        <line x1="${X(n)}" x2="${X(n)}" y1="${Y(0)}" y2="${Y(f(n))}" class="dl"/><circle cx="${X(n)}" cy="${Y(f(n))}" r="8" class="pt"/>`;
      api.q(".on").textContent=n; api.q(".op").textContent=Math.round(p*100)+"%";
      api.q(".v").textContent=Math.round(f(n)*100)+"%"; api.q(".sub").textContent=o.sub;
      const [h,b]=o.info(n,p,f(n),need); api.info(h,b); };
    api.qa("input").forEach(i=>i.addEventListener("input",draw)); draw(); }};}
DIAGRAMS["he-method"]=curveDiagram({t:"How many evaluators? Problems found = 1 − (1 − λ)ⁿ",nL:"Evaluators",nMax:15,n0:5,pL:"λ: share each one finds",pMin:15,pMax:50,p0:31,target:.85,sub:"of problems found",
  info:(n,p,f,need)=>[`${n} evaluator${n>1?"s":""} find ≈ ${Math.round(f*100)}% of the problems`,`Each evaluator finds about ${Math.round(p*100)}% alone (Nielsen & Landauer's model). The curve flattens fast: you'd need <b>${need}</b> evaluators to reach 85%. That's why <b>3–5 independent evaluators</b> is the usual sweet spot, with findings aggregated afterwards.`]});
DIAGRAMS["sd-sample"]=curveDiagram({t:"Problem discovery: P(seen at least once) = 1 − (1 − p)ⁿ",nL:"Participants (n)",nMax:30,n0:5,pL:"p: share of users affected",pMin:5,pMax:60,p0:31,target:.85,sub:"chance to see it",
  info:(n,p,f,need)=>[`With ${n} users, a problem affecting ${Math.round(p*100)}% of users is seen ${Math.round(f*100)}% of the time`,`To reach 85% you need <b>${need}</b> participants. Common problems (p≈31%) show up with ~5 users; rare ones (p=10%) need ~18. That's why formative studies run <b>several small rounds</b>, and why 5 users can't tell you <i>how many</i> people are affected.`]});

/* ---------------- UI DESIGN ---------------- */
(()=>{const L={
  surface:{n:"Surface & background",b:"The lowest-contrast layer. A shared surface groups content (common region) and should recede, not compete."},
  content:{n:"Content",b:"Heading first (size + weight), then body and media. Headings form the scannable outline, which is also how screen-reader users navigate."},
  secondary:{n:"Secondary actions",b:"Lower emphasis: ghost/outline buttons and text links. Available, but visually quieter than the primary action."},
  primary:{n:"Primary action",b:"The strongest contrast, colour and weight on the screen, <b>one per view</b>. In the squint test it should still be the clearest shape."}};
DIAGRAMS["ui-hier"]={t:"Visual hierarchy, exploded into layers",hint:"Drag Explode · click a layer · try the squint test",
  h:()=>`<div class="stackw"><div class="lstack" style="--e:0">
    <div class="lay glass-flat" data-k="surface" style="--i:0"><span class="ltag">Surface</span></div>
    <div class="lay" data-k="content" style="--i:1"><div class="limg"></div><b class="lh">Plan your next trip</b><i class="lline" style="top:132px;width:62%"></i><i class="lline" style="top:146px;width:48%"></i><span class="ltag">Content</span></div>
    <div class="lay" data-k="secondary" style="--i:2"><span class="lghost">♡ Save</span><span class="llink">Learn more</span><span class="ltag">Secondary</span></div>
    <div class="lay" data-k="primary" style="--i:3"><span class="lcta">Book now →</span><span class="ltag">Primary</span></div></div></div>`,
  c:()=>`<label>Explode <input type="range" class="rx" min="0" max="100" value="70"></label>`+gb("1","👓 Squint test",false,"data-sq")+Object.entries(L).map(([k,v])=>gb(k,v.n)).join(""),
  i0:"<b class='h'>One screen = stacked layers of emphasis</b>Explode the card to see how hierarchy is built: background → content → secondary → primary. Click a layer.",
  init(api){ dgPick(api,L,(k,v)=>[v.n,v.b]); const s=api.q(".lstack");
    const set=e=>{ s.style.setProperty("--e",e); s.style.transform=`rotateX(${e*.5}deg) rotateZ(${-e*.32}deg)`; };
    api.q(".rx").addEventListener("input",e=>set(+e.target.value)); setTimeout(()=>set(70),80);
    api.q("[data-sq]").addEventListener("click",e=>{ const on=s.classList.toggle("squint"); e.currentTarget.classList.toggle("on",on);
      if(on) api.info("👓 Squint test","Everything is blurred. What still stands out? The <b>Book now</b> button and the heading, so the hierarchy works. If several elements stand out equally, nothing does."); }); }};})();

(()=>{const INFO={
  prox:["Proximity","Drag the slider. At small spacing you see one uniform grid. Widen the gap between groups and you see <b>4 groups</b>, with nothing else changed. Rule: <b>space inside a group &lt; space between groups</b>. It's the cheapest grouping tool you have."],
  sim:["Similarity","Spacing is perfectly uniform, yet you see pairs of columns, because elements that <b>look alike are read as related</b>. So links must not look like plain bold text, and unrelated items must not share a style."],
  reg:["Common region","Spacing is uniform again, but a shared glass background groups items instantly. This is the strongest cue, and it's why cards, fieldsets and table bands work."]};
DIAGRAMS["ui-gestalt"]={t:"Gestalt grouping: proximity, similarity, common region",hint:"Pick a principle · drag the spacing",
  h:()=>`<div class="iso" style="--base:rotateX(28deg)"><div class="gboard glass-flat"></div></div>`,
  c:()=>gb("prox","↔ Proximity",true,"data-p")+gb("sim","◆ Similarity",false,"data-p")+gb("reg","▢ Common region",false,"data-p")+`<label class="gsp">Gap between groups <input type="range" class="rg" min="8" max="56" value="40"></label>`,
  init(api){ let mode="prox"; const board=api.q(".gboard");
    const draw=()=>{ const g=+api.q(".rg").value, even=mode!=="prox", inner=even?16:8, between=even?16:g;
      board.innerHTML=[0,1,2,3].map(gi=>`<div class="ggroup ${mode==="reg"?"glass":""}" style="gap:${inner}px;margin-right:${gi<3?between-(mode==="reg"?0:0):0}px">${Array.from({length:8},()=>`<i class="gdot ${mode==="sim"?(gi%2?"sq":"ci"):""}"></i>`).join("")}</div>`).join("");
      api.q(".gsp").style.opacity=mode==="prox"?1:.35; api.q(".rg").disabled=mode!=="prox";
      const [h,b]=INFO[mode]; api.info(h,mode==="prox"&&g<=12?"Spacing is (almost) uniform, so you perceive one grid, not groups. Now drag the slider right.":b); };
    dgSeg(api,"p",m=>{mode=m;draw();}); api.q(".rg").addEventListener("input",draw); draw(); }};})();

(()=>{const OPTS=["Flights","Hotels","Trains","Buses","Cars","Cruises","Holidays","Activities","Check-in","Flight status","Baggage","Lounges","Visas","Insurance","Forex","Refunds","Deals","Offers","Gift cards","Business","Support","Blog","Careers","Partners"];
const CAT=[["Book travel",0,8],["Manage trip",8,16],["Offers",16,19],["Company",19,24]];
DIAGRAMS["ui-laws"]={t:"Laws of UX playground: Fitts's law & Hick's law",tilt:false,hint:"Change size and distance, then time yourself",
  h:()=>`<div class="lawwrap"><div class="lane glass-flat"></div></div>`,
  c:()=>gb("fitts","🎯 Fitts's law",true,"data-l")+gb("hick","🧭 Hick's law",false,"data-l")+`<span class="fc"><label>Target size W <input type="range" class="rw" min="16" max="120" value="40"><b class="ow"></b></label><label>Distance D <input type="range" class="rd" min="90" max="440" value="320"><b class="od"></b></label></span><span class="hc" hidden><label>Choices n <input type="range" class="rnh" min="2" max="24" value="12"><b class="onh"></b></label>${gb("1","🗂 Group + recommend",false,"data-g")}</span>`,
  init(api){ let law="fitts", grouped=false, t0=0, times=[]; const lane=api.q(".lane");
    const fitts=()=>{ const W=+api.q(".rw").value, D=+api.q(".rd").value, ID=Math.log2(D/W+1), MT=100+150*ID;
      api.q(".ow").textContent=W+"px"; api.q(".od").textContent=D+"px";
      lane.innerHTML=`<button class="fstart" title="Start">●<small>start</small></button><i class="fpath" style="left:46px;width:${D-W/2}px"></i><button class="ftarget glass" style="left:${30+D-W/2}px;width:${W}px;height:${W}px"></button>
        <div class="fread glass">ID = log₂(D/W + 1) = <b>${ID.toFixed(2)} bits</b><br>Predicted time ≈ <b>${Math.round(MT)} ms</b><div class="fbar"><i style="width:${Math.min(100,MT/10)}%"></i></div>${times.length?`Your clicks: ${times.map(t=>`<b>${t}ms</b>`).join(" · ")}`:"Click ● then the target to time yourself"}</div>`;
      lane.querySelector(".fstart").onclick=()=>{t0=performance.now(); lane.querySelector(".ftarget").classList.add("armed");};
      lane.querySelector(".ftarget").onclick=()=>{ if(!t0) return; times=[Math.round(performance.now()-t0),...times].slice(0,3); t0=0; fitts(); };
      api.info("🎯 Fitts's law: bigger and closer = faster",`Movement time grows with the <b>index of difficulty</b>. Make frequent targets big and close (touch: ≥44–48 pt/dp), keep destructive actions far from frequent ones, and use screen edges and corners, which are effectively infinitely deep for a mouse. <span class="sm">(Illustrative constants a=100 ms, b=150 ms/bit.)</span>`); };
    const hick=()=>{ const n=+api.q(".rnh").value, RT=200*Math.log2(n+1), opts=OPTS.slice(0,n); api.q(".onh").textContent=n;
      lane.innerHTML=grouped?`<div class="hgrid grp">${CAT.map(([c,a,b])=>{const items=OPTS.slice(a,b).filter(o=>opts.includes(o)); return items.length?`<div class="hcat glass"><b>${c}</b>${items.map(o=>`<span class="hopt ${o==="Flights"?"rec":""}">${o==="Flights"?"★ ":""}${o}</span>`).join("")}</div>`:"";}).join("")}</div>`
        :`<div class="hgrid">${opts.map(o=>`<span class="hopt glass">${o}</span>`).join("")}</div><div class="fread glass" style="position:absolute;right:12px;bottom:12px">Decision time ∝ log₂(n+1) ≈ <b>${Math.round(RT)} ms</b></div>`;
      api.info("🧭 Hick's law: more choices = slower decisions",grouped?"<b>Grouping</b> lets people skip whole categories, and a <b>recommended default</b> (★) lets many decide in one step. Curate, group, set defaults and disclose progressively instead of showing everything at once.":`${n} equal-weight options. Decision time grows logarithmically with the number of choices. Toggle <b>Group + recommend</b> to see the fix.`); };
    const draw=()=>law==="fitts"?fitts():hick();
    dgSeg(api,"l",l=>{law=l; api.q(".fc").hidden=l!=="fitts"; api.q(".hc").hidden=l!=="hick"; draw();});
    api.q("[data-g]").addEventListener("click",e=>{grouped=!grouped;e.currentTarget.classList.toggle("on",grouped);draw();});
    api.qa("input").forEach(i=>i.addEventListener("input",draw)); draw(); }};})();

/* ---------------- PLATFORMS & RESPONSIVE ---------------- */
(()=>{const CLS=w=>w<600?["compact","Compact","< 600dp","Navigation bar (bottom), 3–5 destinations","Single pane, 1 column, 4-column grid","Phones in portrait"]
  :w<840?["medium","Medium","600–839dp","Navigation rail","Single pane with 2 columns, or list + detail","Foldables and tablets in portrait"]
  :w<1200?["expanded","Expanded","840–1199dp","Navigation rail (or drawer)","Two panes: list + detail","Tablets in landscape, small laptops"]
  :["large","Large / Extra-large",w<1600?"1200–1599dp":"≥ 1600dp","Permanent navigation drawer","Two (or three) panes with generous margins","Laptops and desktops"];
DIAGRAMS["pl-resp"]={t:"Responsive layout simulator (Material 3 window size classes)",hint:"Drag the width or pick a device",
  h:()=>`<div class="iso" style="--base:rotateY(-13deg) rotateX(7deg)"><div class="dev glass"><div class="dev-in"></div></div><div class="devw glass"></div></div>`,
  c:()=>`<label>Window width <input type="range" class="rww" min="320" max="1680" value="390" style="width:200px"><b class="oww"></b></label>`+[[360,"📱 Phone"],[673,"📖 Foldable"],[834,"📲 Tablet portrait"],[1024,"💻 Tablet landscape"],[1440,"🖥 Desktop"]].map(([w,l])=>`<button class="gbtn" data-w="${w}">${l}</button>`).join(""),
  init(api){ const dev=api.q(".dev"), inn=api.q(".dev-in"), r=api.q(".rww");
    const card=i=>`<div class="rc glass"><i></i><b></b><s></s></div>`;
    const draw=()=>{ const w=+r.value, c=CLS(w), px=150+(Math.min(w,1680)-320)/1360*430; api.q(".oww").textContent=w+"dp";
      dev.style.width=px+"px"; dev.style.height=(c[0]==="compact"?300:250)+"px"; dev.dataset.c=c[0];
      const cols={compact:1,medium:2,expanded:1,large:2}[c[0]];
      const grid=`<div class="rgrid" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({length:c[0]==="compact"?3:4},card).join("")}</div>`;
      inn.innerHTML=c[0]==="compact"?`<div class="rtop">☰ Trips</div>${grid}<div class="rbot">${["🏠","🔎","🧳","👤"].map(i=>`<span>${i}</span>`).join("")}</div>`
        :c[0]==="medium"?`<div class="rrail">${["🏠","🔎","🧳","👤"].map(i=>`<span>${i}</span>`).join("")}</div><div class="rmain">${grid}</div>`
        :c[0]==="expanded"?`<div class="rrail">${["🏠","🔎","🧳","👤"].map(i=>`<span>${i}</span>`).join("")}</div><div class="rmain">${grid}</div><div class="rdetail glass"><b>Detail pane</b><i></i><i></i><i></i></div>`
        :`<div class="rdrawer">${["🏠 Home","🔎 Search","🧳 Trips","👤 Profile"].map(i=>`<span>${i}</span>`).join("")}</div><div class="rmain">${grid}</div><div class="rdetail glass"><b>Detail pane</b><i></i><i></i><i></i></div>`;
      api.q(".devw").innerHTML=`<b>${c[1]}</b><span>${c[2]}</span>`;
      api.qa("[data-w]").forEach(b=>b.classList.toggle("on",+b.dataset.w===w));
      api.info(`${c[1]} window · ${c[2]}`,`🧭 <b>Navigation:</b> ${c[3]}<br>📐 <b>Layout:</b> ${c[4]}<br>📱 <b>Typical:</b> ${c[5]}<br><span class="sm">Test at the edges of each class (599/600, 839/840) and while rotating or resizing mid-task. Content should reflow, never scroll sideways.</span>`); };
    r.addEventListener("input",draw); api.qa("[data-w]").forEach(b=>b.addEventListener("click",()=>{r.value=b.dataset.w;draw();})); draw(); }};})();

(()=>{const TG={
  w:{n:"WCAG 2.2 minimum",s:24,c:"rgba(250,204,21,.55)",b:"<b>SC 2.5.8 Target Size (Minimum), AA:</b> 24×24 CSS px, or enough spacing so a 24px circle around each target doesn't overlap another. It's a legal floor, not a design goal."},
  a:{n:"Apple HIG",s:44,c:"rgba(56,189,248,.55)",b:"<b>Apple:</b> at least 44×44 pt hit targets. Small glyphs are fine if the tappable area is 44 pt."},
  m:{n:"Material 3",s:48,c:"rgba(167,139,250,.6)",b:"<b>Material:</b> 48×48 dp touch targets. The visible icon is often 24 dp, centred inside the 48 dp hit area."}};
DIAGRAMS["pl-cross"]={t:"Touch targets: WCAG vs Apple vs Material, with a draggable fingertip",tilt:false,hint:"Drag the fingertip onto a target and let go",
  h:()=>`<div class="tarea glass-flat">${Object.entries(TG).map(([k,v],i)=>`<div class="tgt" data-k="${k}" style="left:${70+i*150}px;width:${v.s}px;height:${v.s}px;background:${v.c}"><i class="ico">★</i><span>${v.s}${k==="a"?"pt":k==="m"?"dp":"px"}<br><small>${v.n}</small></span></div>`).join("")}<div class="finger" title="Drag me"></div><i class="tapdot"></i></div>`,
  c:()=>gb("1","🎲 Real-world wobble (±6)",true,"data-j")+gb("1","◻ Show 24dp icon in 48dp area",false,"data-ic")+Object.entries(TG).map(([k,v])=>gb(k,v.n)).join(""),
  i0:"<b class='h'>Drag the fingertip 👆 onto each target</b>A fingertip pad is about 8–10 mm, roughly 50–60 pt. Small targets need precision people don't have on a moving bus.",
  init(api){ dgPick(api,TG,(k,v)=>[`${v.n}: ${v.s}×${v.s}`,v.b]); let jit=true;
    const area=api.q(".tarea"), f=api.q(".finger"), dot=api.q(".tapdot"); let drag=false;
    f.style.left="20px"; f.style.top="120px";
    f.addEventListener("pointerdown",e=>{drag=true;f.setPointerCapture(e.pointerId);f.classList.add("down");});
    f.addEventListener("pointermove",e=>{ if(!drag) return; const r=area.getBoundingClientRect(); f.style.left=Math.max(0,Math.min(r.width-54,e.clientX-r.left-27))+"px"; f.style.top=Math.max(0,Math.min(r.height-62,e.clientY-r.top-31))+"px"; });
    f.addEventListener("pointerup",()=>{ drag=false; f.classList.remove("down");
      const r=area.getBoundingClientRect(), fr=f.getBoundingClientRect(); let x=fr.left+fr.width/2-r.left, y=fr.top+fr.height/2-r.top;
      if(jit){ x+=Math.round(Math.random()*12-6); y+=Math.round(Math.random()*12-6); }
      dot.style.left=x+"px"; dot.style.top=y+"px"; dot.classList.add("on");
      const res=api.qa(".tgt").map(t=>{const b=t.getBoundingClientRect(),hit=x>=b.left-r.left&&x<=b.right-r.left&&y>=b.top-r.top&&y<=b.bottom-r.top; t.classList.toggle("hit",hit); return hit?TG[t.dataset.k].n:null;}).filter(Boolean);
      api.info(res.length?`✅ Tap landed on: ${res.join(", ")}`:"❌ Missed every target",`The tap point (white dot) is the centre of your finger${jit?", plus a random wobble like real-world tapping":""}. Try the 24px target a few times, then the 48dp one: bigger targets forgive imprecision.`); });
    api.q("[data-j]").addEventListener("click",e=>{jit=!jit;e.currentTarget.classList.toggle("on",jit);});
    api.q("[data-ic]").addEventListener("click",e=>{const on=area.classList.toggle("icons");e.currentTarget.classList.toggle("on",on);
      if(on) api.info("Visible icon ≠ touch area","The ★ glyph stays 24 dp but the <b>hit area</b> extends to 48 dp (dashed). Test hit areas by tapping near the edge of icons, not by measuring the glyph.");}); }};})();

/* ---------------- FIGMA ---------------- */
DIAGRAMS["fg-al"]={t:"Auto Layout playground: see Figma settings become CSS",tilt:false,hint:"Change the settings like in Figma's Design panel",
  h:()=>`<div class="alwrap"><div class="alcanvas glass-flat"><span class="alname">◫ ProductRow</span><div class="alframe"><i class="alav">🎧</i><span class="altitle"></span><span class="albtn">Buy</span></div></div><pre class="alcode glass"></pre></div>`,
  c:()=>`<span class="sm">Direction</span>${gb("v","↓ Vertical",false,"data-dir")}${gb("h","→ Horizontal",true,"data-dir")}${gb("w","↵ Wrap",false,"data-dir")}
   <span class="sm">Align</span>${gb("start","Start",false,"data-al")}${gb("center","Center",true,"data-al")}${gb("end","End",false,"data-al")}
   <label>Gap <input type="range" class="rgap" min="0" max="40" value="12"><b class="ogap"></b></label><label>Padding <input type="range" class="rpad" min="0" max="40" value="16"><b class="opad"></b></label>
   <span class="sm">Frame width</span>${gb("hug","Hug",true,"data-fw")}${gb("fixed","Fixed 300",false,"data-fw")}
   <span class="sm">Title sizing</span>${gb("hug","Hug",true,"data-ts")}${gb("fill","Fill",false,"data-ts")}${gb("fixed","Fixed 110",false,"data-ts")}${gb("1","📏 Long title",false,"data-long")}`,
  init(api){ const S={dir:"h",al:"center",gap:12,pad:16,fw:"hug",ts:"hug",long:false}; const fr=api.q(".alframe"), ti=api.q(".altitle");
    const draw=()=>{ let note="";
      if(S.ts==="fill"&&S.fw==="hug"){ S.fw="fixed"; api.qa("[data-fw]").forEach(b=>b.classList.toggle("on",b.dataset.fw==="fixed")); note="⚠️ A <b>Fill</b> child needs a parent with a set size, so Figma switched the frame to <b>Fixed</b>. "; }
      const dir=S.dir==="v"?"column":"row", ai={start:"flex-start",center:"center",end:"flex-end"}[S.al];
      Object.assign(fr.style,{flexDirection:dir,flexWrap:S.dir==="w"?"wrap":"nowrap",gap:S.gap+"px",padding:S.pad+"px",alignItems:ai,width:S.fw==="fixed"?"300px":"fit-content",boxShadow:`inset 0 0 0 ${S.pad}px rgba(236,72,153,.28)`});
      ti.textContent=S.long?"Wireless Headphones Pro Max Edition with Active Noise Cancelling":"Wireless Headphones";
      const tcss={hug:{flex:"none",alignSelf:"auto",width:"auto",whiteSpace:"nowrap",minWidth:""},fill:S.dir==="v"?{flex:"none",alignSelf:"stretch",width:"auto",whiteSpace:"normal",minWidth:""}:{flex:"1 1 0",alignSelf:"auto",width:"auto",whiteSpace:"normal",minWidth:"0"},fixed:{flex:"none",alignSelf:"auto",width:"110px",whiteSpace:"normal",minWidth:""}}[S.ts];
      Object.assign(ti.style,tcss);
      api.q(".ogap").textContent=S.gap; api.q(".opad").textContent=S.pad;
      const over=fr.scrollWidth>fr.clientWidth+1; fr.classList.toggle("over",over);
      api.q(".alcode").innerHTML=`<span class="c">/* Figma → CSS */</span>\n.product-row {\n  display: flex;\n  flex-direction: <b>${dir}</b>;${S.dir==="w"?"\n  flex-wrap: <b>wrap</b>;":""}\n  gap: <b>${S.gap}px</b>;\n  padding: <b>${S.pad}px</b>;\n  align-items: <b>${ai}</b>;\n  width: <b>${S.fw==="fixed"?"300px":"fit-content"}</b>;\n}\n.title { ${S.ts==="hug"?"<b>flex: none</b>; /* Hug */":S.ts==="fill"?(S.dir==="v"?"<b>align-self: stretch</b>; /* Fill */":"<b>flex: 1 1 0</b>; /* Fill */"):"<b>width: 110px</b>; /* Fixed */"} }`;
      const expl={hug:"<b>Hug contents</b>: the title is exactly as wide as its text.",fill:"<b>Fill container</b>: the title takes all remaining space and wraps inside it.",fixed:"<b>Fixed</b>: the title is exactly 110px and wraps (or clips) long text."}[S.ts];
      api.info("Auto Layout = flexbox",note+expl+(over?" <span style='color:#fda4af'><b>Overflow!</b> The content is wider than the fixed frame. This is a classic bug to catch in design QA. Try Fill or a wrapping width.</span>":" Pink band = padding. Toggle <b>Long title</b> to stress-test it."));
    };
    dgSeg(api,"dir",v=>{S.dir=v;draw();}); dgSeg(api,"al",v=>{S.al=v;draw();}); dgSeg(api,"fw",v=>{S.fw=v;draw();}); dgSeg(api,"ts",v=>{S.ts=v;draw();});
    api.q("[data-long]").addEventListener("click",e=>{S.long=!S.long;e.currentTarget.classList.toggle("on",S.long);draw();});
    api.q(".rgap").addEventListener("input",e=>{S.gap=+e.target.value;draw();}); api.q(".rpad").addEventListener("input",e=>{S.pad=+e.target.value;draw();});
    draw(); }};

(()=>{const COL=["#7c3aed","#0ea5e9","#16a34a","#e11d48"], LBL=["Buy now","Save","Next","Pay ₹499"];
DIAGRAMS["fg-comp"]={t:"Main component → instances (and what detaching does)",hint:"Edit the main component · click an instance to detach it",
  h:()=>`<div class="iso" style="--base:rotateX(40deg) rotateZ(-12deg)"><div class="cstack">
    <div class="cplane glass-flat inst"><span class="cpl">◇ Instances on screens (label = override)</span><div class="crow"></div></div>
    <div class="cbeams">${[0,1,2,3].map(i=>`<i style="left:${62+i*102}px"></i>`).join("")}</div>
    <div class="cplane glass-flat main"><span class="cpl">❖ Main component · Button</span><div class="cmain"></div></div></div></div>`,
  c:()=>`<span class="sm">Fill</span>${COL.map((c,i)=>`<button class="csw${i?"":" on"}" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join("")}<label>Radius <input type="range" class="rr" min="0" max="22" value="10"></label>${gb("1","★ Has icon (boolean property)",false,"data-icon")}`,
  i0:"<b class='h'>Change the main component</b>Linked instances update instantly and keep their overrides (labels). Click an instance to <b>detach</b> it, then change the main again.",
  init(api){ const M={c:COL[0],r:10,icon:false}, I=LBL.map(l=>({l,snap:null}));
    const btn=(s,l)=>`<span class="cbtn" style="background:${s.c};border-radius:${s.r}px">${s.icon?"★ ":""}${l}</span>`;
    const draw=()=>{ api.q(".cmain").innerHTML=btn(M,"Button");
      api.q(".crow").innerHTML=I.map((x,i)=>`<button class="cinst ${x.snap?"det":""}" data-i="${i}">${btn(x.snap||M,x.l)}<small>${x.snap?"⛓️‍💥 detached":"◇ linked"}</small></button>`).join("");
      api.qa(".cbeams i").forEach((b,i)=>b.classList.toggle("off",!!I[i].snap));
      api.qa(".cinst").forEach(b=>b.addEventListener("click",()=>{ const x=I[+b.dataset.i]; x.snap=x.snap?null:{...M}; draw();
        api.info(x.snap?"⛓️‍💥 Instance detached":"◇ Re-attached",x.snap?"It's now a plain frame, frozen with today's style. Change the main component and watch it <b>drift</b>. Detached copies miss design-system fixes such as focus states, radius and colour tokens.":"It follows the main component again. In real files, prefer <b>component properties</b> and overrides over detaching."); })); };
    const changed=()=>{ draw(); const d=I.filter(x=>x.snap).length; api.info("Main component updated",`${4-d} linked instance${4-d===1?"":"s"} updated automatically, with their label overrides kept.${d?` <b>${d} detached</b> instance${d>1?"s":""} kept the old style: that's design drift.`:""}`); };
    api.qa("[data-c]").forEach(b=>b.addEventListener("click",()=>{ api.qa("[data-c]").forEach(x=>x.classList.toggle("on",x===b)); M.c=b.dataset.c; changed(); }));
    api.q(".rr").addEventListener("input",e=>{M.r=+e.target.value;changed();});
    api.q("[data-icon]").addEventListener("click",e=>{M.icon=!M.icon;e.currentTarget.classList.toggle("on",M.icon);changed();});
    draw(); }};})();

(()=>{const PRIM={"indigo/600":"#4f46e5","indigo/300":"#a5b4fc","teal/600":"#0d9488","white":"#ffffff","slate/50":"#f8fafc","slate/900":"#0f172a"};
const SEM={"action/primary":{Light:"indigo/600",Dark:"indigo/300","Brand B":"teal/600"},"action/on-primary":{Light:"white",Dark:"slate/900","Brand B":"white"},"surface/default":{Light:"white",Dark:"slate/900","Brand B":"slate/50"},"text/primary":{Light:"slate/900",Dark:"slate/50","Brand B":"slate/900"}};
const COMP={"button/bg":"action/primary","button/label":"action/on-primary","card/bg":"surface/default","card/text":"text/primary"};
DIAGRAMS["fg-var"]={t:"Design tokens: primitives → semantic → component, with modes",hint:"Switch modes · click any token to trace it",
  h:()=>`<div class="varwrap"><div class="iso" style="--base:rotateX(50deg) rotateZ(-18deg)"><div class="vstack">
    <div class="vplane glass-flat" style="--z:0"><span class="vpl">① Primitives</span>${Object.entries(PRIM).map(([k,v])=>`<span class="tok" data-t="p:${k}"><i style="background:${v}"></i>${k}</span>`).join("")}</div>
    <div class="vplane glass-flat" style="--z:1"><span class="vpl">② Semantic (mode-aware)</span>${Object.keys(SEM).map(k=>`<span class="tok" data-t="s:${k}"><i></i>${k}</span>`).join("")}</div>
    <div class="vplane glass-flat" style="--z:2"><span class="vpl">③ Component</span>${Object.keys(COMP).map(k=>`<span class="tok" data-t="c:${k}"><i></i>${k}</span>`).join("")}</div></div></div>
    <div class="vprev glass"><b class="vpt">Weekend in Goa</b><span class="vps">3 nights · from ₹12,400</span><span class="vbtn">Book now</span><small class="vmode"></small></div></div>`,
  c:()=>gb("Light","☀️ Light",true,"data-m")+gb("Dark","🌙 Dark",false,"data-m")+gb("Brand B","🎨 Brand B",false,"data-m"),
  i0:"<b class='h'>Click a token to trace its chain</b>Components never reference raw colours. They point to semantic tokens, which point to different primitives in each <b>mode</b>.",
  init(api){ let mode="Light", focus="c:button/bg";
    const res=s=>PRIM[SEM[s][mode]];
    const draw=()=>{ api.qa('.tok[data-t^="s:"] i').forEach(i=>i.style.background=res(i.parentNode.dataset.t.slice(2)));
      api.qa('.tok[data-t^="c:"] i').forEach(i=>i.style.background=res(COMP[i.parentNode.dataset.t.slice(2)]));
      const p=api.q(".vprev"); p.style.background=res("surface/default"); p.style.color=res("text/primary");
      const b=api.q(".vbtn"); b.style.background=res("action/primary"); b.style.color=res("action/on-primary"); api.q(".vmode").textContent=mode+" mode";
      let chain=[], [kind,name]=[focus.slice(0,1),focus.slice(2)];
      if(kind==="c") chain=["c:"+name,"s:"+COMP[name],"p:"+SEM[COMP[name]][mode]];
      else if(kind==="s") chain=["s:"+name,"p:"+SEM[name][mode],...Object.keys(COMP).filter(c=>COMP[c]===name).map(c=>"c:"+c)];
      else chain=["p:"+name,...Object.keys(SEM).filter(s=>SEM[s][mode]===name).map(s=>"s:"+s)];
      api.qa(".tok").forEach(t=>t.classList.toggle("sel",chain.includes(t.dataset.t)));
      const lbl=chain.map(c=>c.slice(2));
      api.info(`${mode} mode · ${lbl[0]}`,kind==="c"?`<b>${lbl[0]}</b> → <b>${lbl[1]}</b> → <b>${lbl[2]}</b> <code>${PRIM[lbl[2]]}</code>. Switch the mode: the component and semantic names stay the same, only the primitive changes. That's why a hard-coded hex breaks theming.`
        :kind==="s"?`Semantic token <b>${lbl[0]}</b> resolves to <b>${lbl[1]}</b> in ${mode} mode and is used by ${lbl.slice(2).join(", ")||"no component"}.`
        :lbl.length>1?`Primitive <b>${lbl[0]}</b> is used in ${mode} mode by ${lbl.slice(1).join(", ")}.`:`Primitive <b>${lbl[0]}</b> isn't used in ${mode} mode.`); };
    api.qa(".tok").forEach(t=>t.addEventListener("click",()=>{focus=t.dataset.t;draw();}));
    dgSeg(api,"m",m=>{mode=m;draw();}); draw(); }};})();

/* ---------------- FACILITATION ---------------- */
(()=>{const PH={
  w:{n:"Welcome",m:5,c:"56,189,248",b:"Consent and recording, “we're testing the design, not you”, explain think-aloud and give a short practice.<br>🗣 <i>“There are no wrong answers. If something is confusing, that's exactly what we need to know.”</i>"},
  u:{n:"Warm-up",m:5,c:"52,211,153",b:"Background and current behaviour (“Tell me about the last time you…”). It builds rapport and gives context for interpreting the tasks."},
  t:{n:"Tasks",m:38,c:"167,139,250",b:"One scenario at a time, with time limits per task. Neutral prompts (“What are you thinking?”), boomerang questions back, and no helping. Note behaviour, quotes and timestamps. SEQ after each task."},
  p:{n:"Post-test",m:8,c:"244,114,182",b:"SUS / UMUX-Lite <b>before</b> discussion, then open questions: “What stood out?”, “What would you change?”. Ask observer questions here, rephrased neutrally."},
  x:{n:"Close",m:4,c:"251,191,36",b:"Answer their questions, thank them and pay the incentive. Then a 10-minute team debrief while memories are fresh."}};
DIAGRAMS["se-flow"]={t:"Anatomy of a 60-minute moderated session",
  h:()=>`<div class="iso" style="--base:rotateX(55deg) rotateZ(-18deg)"><div class="floor glass-flat" style="width:560px;height:150px"><span class="floor-lbl">⏱ 0 min ─────────────────────────── 60 min</span><div class="tline">${Object.entries(PH).map(([k,v])=>cub(Math.round(v.m/60*510),70,0,v.c,`<b>${v.m}′</b>`,`data-k="${k}"`)).join("")}</div></div></div>`,
  c:()=>Object.entries(PH).map(([k,v])=>gb(k,`${v.n} · ${v.m}′`)).join(""),
  i0:"<b class='h'>Click a phase</b>Block height shows the selected phase. Tasks take about two-thirds of the session; the rest protects data quality.",
  init(api){ const show=dgPick(api,PH,(k,v)=>{ api.qa(".cub").forEach(c=>c.style.setProperty("--h",c.dataset.k===k?"78px":"26px")); return [`${v.n} (${v.m} min)`,v.b]; });
    setTimeout(()=>show("t"),80); }};})();

/* ---------------- ACCESSIBILITY ---------------- */
(()=>{const PR={
  P:{n:"Perceivable",e:"👁",g:["1.1 Text alternatives","1.2 Time-based media","1.3 Adaptable","1.4 Distinguishable"],x:"alt text, captions, contrast 4.5:1, no colour-only cues, reflow"},
  O:{n:"Operable",e:"⌨️",g:["2.1 Keyboard accessible","2.2 Enough time","2.3 Seizures & physical reactions","2.4 Navigable","2.5 Input modalities"],x:"keyboard access, no traps, visible focus not obscured, target size, dragging alternatives"},
  U:{n:"Understandable",e:"💡",g:["3.1 Readable","3.2 Predictable","3.3 Input assistance"],x:"page language, consistent navigation and help, clear errors, no redundant entry, accessible authentication"},
  R:{n:"Robust",e:"🧩",g:["4.1 Compatible"],x:"name, role and value for custom controls, and status messages announced"}};
const LV={A:{c:"34,211,238",n:"Level A",k:31,b:"The minimum. Failing A blocks some users completely (e.g. no keyboard access, missing alt text)."},AA:{c:"167,139,250",n:"Level AA",k:24,b:"The <b>standard target</b> required by most laws and policies (ADA case law, Section 508, EN 301 549, the European Accessibility Act). Conformance at AA means meeting <b>all A + AA</b> criteria: 55 in WCAG 2.2."},AAA:{c:"244,114,182",n:"Level AAA",k:31,b:"Enhanced. Not required as a whole (some content can't meet it), but individual AAA criteria are great goals."}};
DIAGRAMS["ax-wcag"]={t:"WCAG 2.2: 4 principles × 3 conformance levels",
  h:()=>`<div class="iso" style="--base:rotateX(56deg) rotateZ(-34deg)"><div class="floor glass-flat" style="width:470px;height:170px"><span class="floor-lbl">WCAG 2.2 · 4 principles · 13 guidelines · 86 success criteria</span><div class="row3">
    ${Object.entries(PR).map(([k,p])=>`<div class="pcol" data-k="${k}">${["A","AA","AAA"].map((l,i)=>`<div class="lvl" data-l="${l}" style="transform:translateZ(${i*40}px)">${cub(80,80,36,LV[l].c,i===2?`<span style="font-size:22px">${p.e}</span><small>${p.n}</small>`:`<small>${l}</small>`)}</div>`).join("")}</div>`).join("")}</div></div></div>`,
  c:()=>Object.entries(PR).map(([k,p])=>gb(k,p.e+" "+p.n)).join("")+`<span class="sm" style="margin-left:6px">Levels:</span>`+Object.keys(LV).map(l=>gb(l,l,false,"data-lv")).join(""),
  i0:"<b class='h'>Click a principle (column) or a level</b>Every success criterion belongs to one principle → guideline, and one level. Most organisations target <b>AA</b>.",
  init(api){ dgPick(api,PR,(k,p)=>{ api.qa(".lvl").forEach(l=>l.classList.remove("lit")); return [`${p.e} ${p.n}`,`<b>Guidelines:</b> ${p.g.join(" · ")}<br><b>Typical checks:</b> ${p.x}.`]; });
    api.qa("[data-lv]").forEach(b=>b.addEventListener("click",()=>{ const l=b.dataset.lv; api.qa("[data-lv]").forEach(x=>x.classList.toggle("on",x===b)); api.qa("[data-k]").forEach(e=>e.classList.remove("sel"));
      api.qa(".lvl").forEach(x=>x.classList.toggle("lit",x.dataset.l===l)); api.info(`${LV[l].n} · ${LV[l].k} criteria`,LV[l].b); })); }};})();

/* ---------------- STATS ---------------- */
(()=>{const SEVN=["Not a problem","Cosmetic","Minor","Major","Catastrophe"], SC=["148,163,184","34,197,94","234,179,8","249,115,22","239,68,68"];
const FQ=["Few users","Some users","Most users"], IM=["Minor annoyance","Slows / confuses","Blocks or harms"];
const BASE=[[1,1,2],[2,2,3],[3,4,4]];
const EX=[["Inconsistent icon style one person mentioned","Mismatched button labels several noticed","Low-contrast placeholder text everyone squinted at"],
          ["A few hesitated at an ambiguous filter label","Some had to re-enter data after a back-navigation","Most missed the promo-code field and asked for help"],
          ["1 of 8 entered a 10× medication dose without noticing","Some couldn't recover from a payment error","Most couldn't find how to cancel the subscription"]];
DIAGRAMS["st-sev"]={t:"Severity = frequency × impact (+ persistence & risk)",hint:"Click a bar · try the modifiers",
  h:()=>`<div class="iso" style="--base:rotateX(56deg) rotateZ(-38deg)"><div class="floor glass-flat sevf"><span class="floor-lbl">IMPACT ↓ · FREQUENCY →</span><div class="sgrid">${[0,1,2].map(i=>[0,1,2].map(f=>`<div class="scell" data-k="${i}-${f}"></div>`).join("")).join("")}</div>
    ${FQ.map((q,f)=>`<span class="sax fx" style="left:${86+f*96}px">${q}</span>`).join("")}${IM.map((q,i)=>`<span class="sax iy" style="top:${50+i*96}px">${q}</span>`).join("")}</div></div>`,
  c:()=>gb("1","🔁 Persistent (users can't learn around it)",false,"data-per")+gb("1","⚖️ Safety, money or legal risk",false,"data-risk"),
  i0:"<b class='h'>Click any bar</b>Bar height = Nielsen severity (0–4). Toggle the modifiers to see how persistence and business or legal risk raise priority.",
  init(api){ let per=false,risk=false,sel=null;
    const sev=(i,f)=>{ let s=BASE[i][f]; if(per&&i<2) s=Math.min(i===0?2:4,s+1); if(risk&&i===2) s=4; if(risk&&i===1) s=Math.max(s,3); return s; };
    const draw=()=>{ api.qa(".scell").forEach(c=>{ const [i,f]=c.dataset.k.split("-").map(Number), s=sev(i,f);
        if(!c.firstChild) c.innerHTML=cub(78,78,0,SC[s],"");
        const b=c.firstChild; b.style.setProperty("--c",SC[s]); b.style.setProperty("--h",(s*26+8)+"px"); b.querySelector(".tp").innerHTML=`<b style="font-size:20px">${s}</b>`; c.classList.toggle("sel",c.dataset.k===sel); });
      if(sel){ const [i,f]=sel.split("-").map(Number), s=sev(i,f); api.info(`Severity ${s} · ${SEVN[s]}`,`<b>${FQ[f]}</b> × <b>${IM[i]}</b>${per?" · persistent":""}${risk?" · risk":""}.<br>e.g. <i>${EX[i][f]}</i>.<br><span class="sm">An illustrative heuristic: rate independently, then reconcile as a team. Low frequency can still be a 4 when harm is severe.</span>`); } };
    api.qa(".scell").forEach(c=>c.addEventListener("click",()=>{sel=c.dataset.k;draw();}));
    api.q("[data-per]").addEventListener("click",e=>{per=!per;e.currentTarget.classList.toggle("on",per);draw();});
    api.q("[data-risk]").addEventListener("click",e=>{risk=!risk;e.currentTarget.classList.toggle("on",risk);draw();});
    draw(); setTimeout(()=>{sel="2-0";draw();},300); }};})();

DIAGRAMS["st-ci"]={t:"Confidence interval for a completion rate (adjusted Wald)",hint:"Drag successes and sample size",
  h:()=>`<div class="iso" style="--base:rotateX(30deg)"><div class="citrack glass-flat">${[0,25,50,75,100].map(v=>`<span class="cit" style="left:${v}%">${v}%</span>`).join("")}<div class="ciwald"></div><div class="ciband glass"></div><div class="cipin"><b></b></div></div></div>`,
  c:()=>`<label>Successes x <input type="range" class="rcx" min="0" max="10" value="8"><b class="ocx"></b></label><label>Participants n <input type="range" class="rcn" min="2" max="100" value="10"><b class="ocn"></b></label>${gb("1","Compare naive Wald",false,"data-wald")}`,
  init(api){ let wald=false; const rx=api.q(".rcx"), rn=api.q(".rcn");
    const draw=()=>{ const n=+rn.value; rx.max=n; if(+rx.value>n) rx.value=n; const x=+rx.value;
      const pa=(x+2)/(n+4), se=Math.sqrt(pa*(1-pa)/(n+4)), lo=Math.max(0,pa-1.96*se), hi=Math.min(1,pa+1.96*se);
      const p=x/n, sw=Math.sqrt(p*(1-p)/n), wl=p-1.96*sw, wh=p+1.96*sw;
      api.q(".ocx").textContent=x; api.q(".ocn").textContent=n;
      Object.assign(api.q(".ciband").style,{left:lo*100+"%",width:(hi-lo)*100+"%"});
      Object.assign(api.q(".ciwald").style,{left:Math.max(0,wl)*100+"%",width:(Math.min(1,wh)-Math.max(0,wl))*100+"%",opacity:wald?1:0});
      api.q(".cipin").style.left=p*100+"%"; api.q(".cipin b").textContent=Math.round(p*100)+"%";
      const L=Math.round(lo*100),H=Math.round(hi*100);
      api.info(`${x}/${n} completed → 95% CI ${L}%–${H}%`,`Say: <i>“We're 95% confident the true completion rate is between ${L}% and ${H}%.”</i> The interval is <b>${H-L} points wide</b>${n<=12?". Small samples give wide intervals, so report them rather than a bare percentage":". More participants make it narrower"}.${wald?` <span style="color:#fda4af">Naive Wald: ${Math.round(wl*100)}% to ${Math.round(wh*100)}%${wl<0||wh>1?". It escapes the 0–100% range, which is why we use the adjusted version":", which is too narrow for small samples"}.</span>`:""}`); };
    rx.addEventListener("input",draw); rn.addEventListener("input",draw); api.q("[data-wald]").addEventListener("click",e=>{wald=!wald;e.currentTarget.classList.toggle("on",wald);draw();}); draw(); }};

/* ---------------- RESEARCH METHODS & UX PROCESS ---------------- */
(()=>{const PH={
  disc:{n:"Discover",mode:"Diverge",c:"#22d3ee",b:"Open up the <b>problem space</b>: interviews, contextual inquiry, diary studies, analytics, desk research, competitive analysis.<br>📦 <b>Outputs:</b> raw findings, observations, data."},
  def:{n:"Define",mode:"Converge",c:"#a78bfa",b:"Make sense of the findings: affinity mapping, personas, JTBD, journey maps, then a <b>problem statement</b> and How Might We questions.<br>📦 <b>Outputs:</b> a clear, agreed problem and success metrics."},
  dev:{n:"Develop",mode:"Diverge",c:"#f472b6",b:"Open up the <b>solution space</b>: ideation (Crazy 8s, design studio), flows, sketches, wireframes, prototypes, and quick tests of many options.<br>📦 <b>Outputs:</b> tested concepts."},
  del:{n:"Deliver",mode:"Converge",c:"#fbbf24",b:"Refine and ship: high-fidelity design, usability tests, design QA, handoff, staged launch, then <b>measure</b> (HEART) and iterate.<br>📦 <b>Outputs:</b> a launched, measured experience."}};
DIAGRAMS["ux-dd"]={t:"The Double Diamond: right problem, then right solution",
  h:()=>`<div class="iso" style="--base:rotateX(28deg) rotateY(-6deg)"><div class="glass ddp"><svg viewBox="0 0 560 250" class="ddsvg">
    <text x="150" y="20" class="ddt">PROBLEM SPACE</text><text x="410" y="20" class="ddt">SOLUTION SPACE</text>
    ${[["disc","20,130 150,35 150,225"],["def","150,35 280,130 150,225"],["dev","280,130 410,35 410,225"],["del","410,35 540,130 410,225"]].map(([k,p])=>`<polygon points="${p}" data-k="${k}" class="ddq" style="--dc:${PH[k].c}"/>`).join("")}
    ${[["disc",95],["def",205],["dev",355],["del",465]].map(([k,x])=>`<text x="${x}" y="126" class="ddl" pointer-events="none">${PH[k].n}</text><text x="${x}" y="144" class="ddm" pointer-events="none">${PH[k].mode}</text>`).join("")}
    <text x="20" y="246" class="ddm" text-anchor="start">Challenge</text><text x="280" y="246" class="ddm">Problem statement / HMW</text><text x="540" y="246" class="ddm" text-anchor="end">Solution</text>
    <path d="M520,60 C470,0 330,0 300,60" class="ddloop"/><text x="410" y="12" class="ddm" style="fill:#fde047">↺ iterate</text></svg></div></div>`,
  c:()=>Object.entries(PH).map(([k,v])=>gb(k,`${v.n} · ${v.mode}`)).join(""),
  i0:"<b class='h'>Click a half-diamond</b>Each diamond diverges (explore widely) then converges (decide). Testing often sends you back: that's expected, not failure.",
  init(api){ dgPick(api,PH,(k,v)=>[`${v.n} (${v.mode})`,v.b]); }};})();

(()=>{const ST=[
  ["Discover",1,"Instagram reel, friend's tip","Inspiring destination ideas","Save trips to a wish-list","Content & marketing team curates reels"],
  ["Compare",-1,"Search results, 12 browser tabs","Prices change between tabs; total cost unclear","Show all-in price and a price-lock","Pricing engine caches fares for 15 min"],
  ["Book",-2,"Checkout, OTP, payment page","Hidden fees, OTP timeout, payment failure","Transparent fees, retry without re-entry","Payment gateway, fraud checks, fee rules"],
  ["Pre-trip",0,"Emails, app notifications","Check-in rules unclear","Proactive reminder when check-in opens","Reminder job runs after the window opens (bug)"],
  ["Travel",2,"Boarding pass, gate updates","Smooth with live gate alerts","Keep the alerts; add offline pass","Airport data feed, push service"],
  ["Post-trip",-1,"Refund form, support chat","Refund status is a black box","Refund tracker with dates","Finance batch process, 7–10 day cycle"]];
DIAGRAMS["ux-journey"]={t:"Journey map with emotion curve (+ service blueprint layer)",hint:"Click a stage · toggle the backstage layer",
  h:()=>`<div class="iso" style="--base:rotateX(50deg) rotateZ(-16deg)"><div class="floor glass-flat" style="width:560px;height:170px"><span class="floor-lbl">😊 EMOTION ↑ · STAGES →</span>
    <div class="jrow">${ST.map((s,i)=>cub(68,68,0,s[1]>0?"52,211,153":s[1]<0?"244,63,94":"148,163,184",`<span style="font-size:18px">${["😍","🙂","😐","😟","😫"][2-s[1]]}</span><small>${s[0]}</small>`,`data-k="${i}"`)).join("")}</div>
    <div class="bplane glass-flat"><span class="floor-lbl">⚙️ BACKSTAGE (service blueprint)</span></div></div></div>`,
  c:()=>ST.map((s,i)=>gb(i,s[0])).join("")+gb("1","⚙️ Show backstage",false,"data-bs"),
  i0:"<b class='h'>Click a stage</b>Bar height = emotion. The deepest dip (<b>Book</b>) and the ending (<b>Post-trip</b>) matter most (peak-end rule).",
  init(api){ let bs=false, cur=2;
    const show=i=>{ cur=+i; const s=ST[cur]; api.qa("[data-k]").forEach(e=>e.classList.toggle("sel",+e.dataset.k===cur));
      api.info(`${s[0]} · emotion ${s[1]>0?"+":""}${s[1]}`,`📍 <b>Touchpoints:</b> ${s[2]}<br>😣 <b>Pain / moment:</b> ${s[3]}<br>💡 <b>Opportunity:</b> ${s[4]}${bs?`<br>⚙️ <b>Backstage:</b> ${s[5]}`:""}`); };
    api.qa("[data-k]").forEach(e=>e.addEventListener("click",ev=>{ev.stopPropagation();show(e.dataset.k);}));
    api.q("[data-bs]").addEventListener("click",e=>{bs=!bs;e.currentTarget.classList.toggle("on",bs);api.q(".bplane").classList.toggle("on",bs);show(cur);});
    setTimeout(()=>{ api.qa(".jrow .cub").forEach((c,i)=>c.style.setProperty("--h",(ST[i][1]+3)*20+"px")); show(2); },80); }};})();

(()=>{const LV=[
  ["✏️","Sketch","Minutes","Explore many directions fast; align on concepts","Concept direction, rough flow","Feedback on polish"],
  ["▭","Wireframe","Hours","Structure, layout, content priority","IA, labels, layout, task flow (clickable)","Visual and brand reactions"],
  ["🎨","Mockup","Days","Visual design with real content","Trust, aesthetics, readability, brand","Interaction and flow (it's static)"],
  ["▶️","Prototype","Days–weeks","Interactive flows, transitions, states","Task success, interactions, microinteractions","Coded prototypes for accessibility and real data"]];
DIAGRAMS["ux-fidelity"]={t:"Fidelity ladder: sketch → wireframe → mockup → prototype",hint:"Pick a level · in Prototype, click the button",
  h:()=>`<div class="fidw">${LV.map((l,i)=>`<button class="fcard f${i}" data-k="${i}" style="--i:${i}"><span class="fl">${l[0]} ${l[1]}</span>
    <div class="fscr"><div class="fimg"></div><div class="fh">Weekend in Goa</div><div class="fl1"></div><div class="fl2"></div><div class="fcta">Book now</div><div class="fdone">✓ Booked!</div></div></button>`).join("")}</div>`,
  c:()=>LV.map((l,i)=>gb(i,`${l[0]} ${l[1]}`)).join(""),
  init(api){ const show=dgPick(api,LV,(k,l)=>{ api.q(".fidw").style.setProperty("--a",k); api.qa(".fcard").forEach((c,i)=>c.style.setProperty("--d",i-k));
      return [`${l[0]} ${l[1]} · effort: ${l[2]}`,`🎯 <b>Purpose:</b> ${l[3]}<br>🧪 <b>Good for testing:</b> ${l[4]}<br>🚫 <b>Not for:</b> ${l[5]}`]; });
    api.qa(".f3 .fcta").forEach(b=>b.addEventListener("click",e=>{ if(!api.q(".f3").classList.contains("sel")) return; e.stopPropagation(); const s=api.q(".f3 .fscr"); s.classList.add("go"); setTimeout(()=>s.classList.remove("go"),1600); }));
    show("1"); }};})();

(()=>{const CARDS=[["Track order","ord",92],["Return an item","ord",88],["Delivery charges","ord",58],["Size guide","help",81],["Store locator","help",63],["Payment options","help",47],["Gift cards","acc",54],["Loyalty points","acc",90]];
const G={ord:"📦 Orders & returns",help:"🛍 Shopping help",acc:"👤 Account & rewards"};
DIAGRAMS["rm-cardsort"]={t:"Try a closed card sort, then compare with 40 participants",tilt:false,hint:"Click a card, then a category",
  h:()=>`<div class="csw2"><div class="cpool glass-flat"><b class="cph">Cards</b>${CARDS.map((c,i)=>`<button class="ccard glass" data-c="${i}">${c[0]}</button>`).join("")}</div>
   <div class="cgroups">${Object.entries(G).map(([k,v])=>`<div class="cgrp glass-flat" data-g="${k}"><b>${v}</b><div class="cgi"></div></div>`).join("")}</div></div>`,
  c:()=>`<button class="gbtn" data-cmp="1">📊 Compare with participants</button><button class="gbtn" data-rst="1">↺ Reset</button>`,
  i0:"<b class='h'>Sort the 8 cards into the 3 categories</b>Click a card, then click a category. Then compare your choices with 40 (illustrative) participants.",
  init(api){ let sel=null; const place={};
    const render=()=>{ api.qa(".ccard").forEach(c=>{ const g=place[c.dataset.c]; const host=g?api.q(`.cgrp[data-g="${g}"] .cgi`):api.q(".cpool"); if(c.parentNode!==host) host.appendChild(c); c.classList.toggle("sel",c.dataset.c===sel); }); };
    api.qa(".ccard").forEach(c=>c.addEventListener("click",e=>{ e.stopPropagation(); sel=sel===c.dataset.c?null:c.dataset.c; api.qa(".ccard").forEach(x=>x.classList.remove("ok","no")); render(); }));
    api.qa(".cgrp").forEach(g=>g.addEventListener("click",()=>{ if(sel==null) return; place[sel]=g.dataset.g; sel=null; render();
      const n=Object.keys(place).length; api.info(`${n}/8 sorted`,n<8?"Keep going. Notice which cards feel ambiguous: those are the interesting ones.":"All sorted! Click <b>Compare with participants</b>."); }));
    api.q("[data-cmp]").addEventListener("click",()=>{ let match=0;
      api.qa(".ccard").forEach(c=>{ const [n,g,pct]=CARDS[c.dataset.c], mine=place[c.dataset.c]; c.classList.toggle("ok",mine===g); c.classList.toggle("no",!!mine&&mine!==g); if(mine===g) match++; c.title=`${pct}% of participants put this in ${G[g]}`; c.dataset.pct=pct+"%"; });
      api.info(`You matched the majority on ${match}/8 cards`,`Agreement per card is shown on each card. <b>Low-agreement cards</b> (Payment options 47%, Gift cards 54%, Delivery charges 58%) signal ambiguous labels or content that belongs in two places: cross-list them, rename them, and then <b>validate with a tree test</b>.`); api.fig.classList.add("cmp"); });
    api.q("[data-rst]").addEventListener("click",()=>{ for(const k in place) delete place[k]; sel=null; api.fig.classList.remove("cmp"); api.qa(".ccard").forEach(c=>c.classList.remove("ok","no")); render(); api.info("Reset","Sort the cards again."); });
  }};})();
