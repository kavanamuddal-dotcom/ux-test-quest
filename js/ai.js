/* =====================================================================
   UX MENTOR — built-in tutor that answers from the Handbook notes and
   glossary. Runs entirely in the browser, so it works offline; no API
   key and no external service.
   ===================================================================== */
const AI={view:[],ctx:null};
try{ localStorage.removeItem("uxq.ai.key"); localStorage.removeItem("uxq.ai.model"); }catch(_){}  // wipe keys saved by the earlier Claude version
const aiStrip=h=>String(h||"").replace(/<\/?(b|i|em|strong|code|a|span|u)\b[^>]*>/gi,"").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
const aiEsc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- offline tutor: retrieval over notes + glossary ---------- */
const AI_STOP=new Set("the a an and or of to in on for with is are was were be been it this that what which who how why when where do does did can could should would i me my we our you your vs versus about explain tell give show me please difference between use using used".split(" "));
function aiTokens(q){return (q.toLowerCase().match(/[a-z0-9][a-z0-9/+-]*/g)||[]).filter(w=>w.length>1&&!AI_STOP.has(w));}
function aiGlossHits(q){
  if(typeof GLOSSARY==="undefined") return [];
  const ql=" "+q.toLowerCase().replace(/[^\w/+-]+/g," ")+" ", hits=[];
  for(const g of GLOSSARY){
    const keys=[g.t,g.f,...(g.al||[])].filter(Boolean);
    let best=0; for(const k of keys){const kl=k.toLowerCase().replace(/[^\w/+-]+/g," ").trim(); if(kl.length>=2&&ql.includes(" "+kl+" ")) best=Math.max(best,kl.length);
      else if(kl.length>=3&&ql.includes(" "+kl+"s ")) best=Math.max(best,kl.length);}
    if(best) hits.push([best,g]);
  }
  return hits.sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
function aiSearchNotes(q,n=2){
  if(typeof noteSections!=="function") return [];
  const toks=aiTokens(q); if(!toks.length) return [];
  return noteSections().map(s=>{
    const title=aiStrip(s.t).toLowerCase(), body=aiStrip([s.o,(s.k||[]).join(" "),s.ex,(s.m||[]).join(" "),s.tip].join(" ")).toLowerCase();
    let sc=0; for(const t of toks){ if(title.includes(t)) sc+=4; const m=body.split(t).length-1; sc+=Math.min(m,4); }
    return [sc,s];
  }).filter(x=>x[0]>=3).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]);
}
function aiOffline(q,extra,primary){
  const gl=[...new Set([...aiGlossHits(primary||""),...aiGlossHits(q)])].slice(0,3), secs=aiSearchNotes(q, gl.length?1:2), parts=[];
  if(extra) parts.push(extra);
  for(const g of gl) parts.push(`<div class="ai-card"><b>📖 ${aiEsc(g.t)}</b>${g.f?` <span class="muted">= ${aiEsc(g.f)}</span>`:""}<p>${aiEsc(g.d)}</p>${g.s?`<button class="chip" onclick="aiOpen('${g.s}')">📘 Open notes</button>`:""}</div>`);
  for(const s of secs) parts.push(`<div class="ai-card"><b>📘 ${aiEsc(aiStrip(s.t))}</b><p>${aiEsc(aiStrip(s.o)).slice(0,320)}${aiStrip(s.o).length>320?"…":""}</p>${s.k?`<ul>${s.k.slice(0,3).map(k=>`<li>${aiEsc(aiStrip(k))}</li>`).join("")}</ul>`:""}<button class="chip" onclick="aiOpen('${s.id}')">Open full section →</button></div>`);
  if(!parts.length) parts.push(`<p>I couldn't find that in the Handbook yet. Try a key term (e.g. <i>SUS</i>, <i>guerrilla testing</i>, <i>SWOT</i>, <i>Auto Layout</i>), or open the <button class="linkish" onclick="aiOpen('glossary')">📖 Glossary</button>.</p>`);
  return parts.join("");
}
function aiOpen(id){ if(id==="glossary"){go("handbook","glossary");return;} if(typeof glossGo==="function") glossGo(id); }

/* ---------- panel UI ---------- */
function aiEnsure(){
  if(document.getElementById("aip")) return;
  const fab=document.createElement("button"); fab.id="aifab"; fab.className="aifab noprint"; fab.setAttribute("aria-label","Open UX mentor"); fab.innerHTML="✨ <span>Ask mentor</span>"; fab.onclick=()=>aiToggle(true);
  const p=document.createElement("aside"); p.id="aip"; p.className="aip noprint"; p.setAttribute("aria-label","UX mentor"); p.hidden=true;
  p.innerHTML=`<header class="aip-h"><div><b>✨ UX Mentor</b><div class="aimode claude">● Built-in tutor · answers from your Handbook · works offline</div></div>
     <div class="row" style="gap:4px"><button class="aib" title="New chat" aria-label="New chat" onclick="aiReset()">🗒️</button><button class="aib" aria-label="Close" onclick="aiToggle(false)">✕</button></div></header>
   <div id="ailog" class="ailog" aria-live="polite"></div>
   <div id="aictx" class="aictx" hidden></div>
   <form class="aiin" onsubmit="event.preventDefault();aiSend()"><textarea id="aiq" rows="2" placeholder="Type a term or question, e.g. guerrilla testing, SUS, SWOT…" aria-label="Your question"></textarea><button class="btn" id="aigo" type="submit">Ask</button></form>`;
  document.body.append(fab,p);
  p.querySelector("#aiq").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();aiSend();}});
  aiRender();
}
function aiToggle(open){ aiEnsure(); const p=document.getElementById("aip"); p.hidden=!open; document.getElementById("aifab").hidden=open; if(open) setTimeout(()=>document.getElementById("aiq").focus(),30); }
function aiReset(){ AI.view=[]; AI.ctx=null; aiRender(); }
function aiRender(){
  const log=document.getElementById("ailog"); if(!log) return;
  if(!AI.view.length){
    const ex=["When should I use guerrilla testing?","SUS vs SEQ","SWOT analysis","Why do A/B tests need so much traffic?","UAT vs usability testing"];
    log.innerHTML=`<div class="ai-hello"><p><b>Hi! I'm your UX mentor.</b> Ask about research methods, testing types, UI design, Figma, accessibility or stats, and I'll pull the meaning and the right notes from your Handbook.</p>${ex.map(q=>`<button class="chip" onclick="aiAsk(this.textContent)">${aiEsc(q)}</button>`).join("")}</div>`;
  } else log.innerHTML=AI.view.map(v=>`<div class="aim ${v.r}">${v.r==="user"?aiEsc(v.h):v.h}</div>`).join("");
  log.scrollTop=log.scrollHeight;
  const c=document.getElementById("aictx");
  if(c){ c.hidden=!AI.ctx; if(AI.ctx) c.innerHTML=`📎 About: <b>${aiEsc(AI.ctx.title)}</b> <button class="aib" aria-label="Remove context" onclick="AI.ctx=null;aiRender()">✕</button>`; }
}
function aiAsk(q,ctx){ aiToggle(true); if(ctx) AI.ctx=ctx; document.getElementById("aiq").value=q; aiSend(); }
function aiSend(){
  const ta=document.getElementById("aiq"), q=ta.value.trim(); if(!q) return; ta.value="";
  const ctx=AI.ctx; AI.ctx=null;
  AI.view.push({r:"user",h:q});
  AI.view.push({r:"bot",h:aiOffline(ctx&&ctx.q?ctx.q+" "+q:q, ctx&&ctx.extra, q)});
  aiRender();
}

/* ---------- entry points used by the Handbook, quizzes and glossary ---------- */
function aiAboutNote(id){
  const s=noteSections().find(x=>x.id===id); if(!s) return;
  aiToggle(true); AI.ctx={title:aiStrip(s.t),q:aiStrip(s.t)}; aiRender();
  const ta=document.getElementById("aiq"); ta.placeholder=`Ask about “${aiStrip(s.t)}”, e.g. a term in it`; ta.focus();
}
function aiExplainQuiz(){
  if(typeof Q==="undefined"||!Q) return;
  const q=Q.qs[Q.i], opts=q.opts||[];
  const rightTxt=q.type==="num"?`${q.a}${q.unit||""}`:q.type==="scale"?`severity ${q.a}`:opts[q.a];
  aiAsk("Why was my answer wrong?",{title:"Quiz question",q:aiStrip(q.q)+" "+aiStrip(rightTxt),extra:`<div class="ai-card"><b>✅ Correct answer: ${aiEsc(aiStrip(rightTxt))}</b><p>${aiEsc(aiStrip(q.x))}</p></div><p class="sm muted">Study these notes:</p>`});
}
function aiAboutTerm(t){ if(typeof glossClose==="function") glossClose(); aiAsk(t); }

addEventListener("offline",()=>toast("📴 You're offline. Everything still works.",3200));
addEventListener("online",()=>toast("🌐 Back online"));
if(document.readyState!=="loading") setTimeout(aiEnsure,0); else addEventListener("DOMContentLoaded",aiEnsure);
