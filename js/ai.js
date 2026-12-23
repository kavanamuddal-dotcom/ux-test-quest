/* =====================================================================
   UX MENTOR — Claude when online (user's own API key), offline tutor
   built from the Handbook notes + glossary when offline / no key.
   The key is kept only in this browser's localStorage and is sent only
   to api.anthropic.com.
   ===================================================================== */
const AI_MODELS={
  "claude-opus-5-5":{n:"Claude Opus 5.5",d:"Best answers (default)",fb:true},
  "claude-sonnet-5-5":{n:"Claude Sonnet 5.5",d:"Fast and very capable, lower cost",fb:true},
  "claude-haiku-5-5":{n:"Claude Haiku 5.5",d:"Fastest, lowest cost",fb:false}
};
const AI_SYSTEM=`You are the UX mentor inside "UX Test Quest", a learning game for UX/UI practitioners with about 3 years of experience (not beginners).
How to answer:
- Lead with the direct answer, then explain why, then give one concrete example (prefer realistic product scenarios such as travel booking, fintech, e-commerce or B2B SaaS).
- Be practical and specific: methods, sample sizes, metrics, trade-offs, pitfalls, what a senior researcher or designer would do.
- Expand every abbreviation the first time you use it, e.g. "SUS (System Usability Scale)".
- Use short paragraphs and bullet lists, bold key terms, and keep answers under about 250 words unless the learner asks for more depth.
- When a message includes [Handbook context], treat it as the learner's study notes: stay consistent with it and build on it.
- When explaining a quiz mistake, say kindly why the chosen option is weaker, why the correct one is better, and give a memory hook.
- If asked something unrelated to UX, UI, research, product or design, answer briefly and steer back to learning.`;

const AI={msgs:[],view:[],busy:false,abort:null,ctx:null};
const aiKey=()=>{try{return localStorage.getItem("uxq.ai.key")||"";}catch(_){return "";}};
const aiModel=()=>{try{const m=localStorage.getItem("uxq.ai.model");return AI_MODELS[m]?m:"claude-opus-5-5";}catch(_){return "claude-opus-5-5";}};
const aiOnline=()=>navigator.onLine!==false;
const aiMode=()=>!aiKey()?"nokey":!aiOnline()?"offline":"claude";
const aiStrip=h=>String(h||"").replace(/<\/?(b|i|em|strong|code|a|span|u)\b[^>]*>/gi,"").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
const aiEsc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- tiny safe markdown ---------- */
function aiMD(src){
  const inl=s=>aiEsc(s).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<i>$2</i>");
  const out=[];let list=null;
  for(const raw of String(src).split("\n")){
    const l=raw.trimEnd(), ul=l.match(/^\s*[-*•]\s+(.*)/), ol=l.match(/^\s*\d+[.)]\s+(.*)/), h=l.match(/^#{1,4}\s+(.*)/);
    if(ul||ol){const t=ul?"ul":"ol"; if(!list||list.t!==t){if(list)out.push(`</${list.t}>`);list={t};out.push(`<${t}>`);} out.push(`<li>${inl((ul||ol)[1])}</li>`);continue;}
    if(list){out.push(`</${list.t}>`);list=null;}
    if(h) out.push(`<h5>${inl(h[1])}</h5>`); else if(l.trim()) out.push(`<p>${inl(l)}</p>`);
  }
  if(list) out.push(`</${list.t}>`);
  return out.join("");
}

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
function aiOffline(q,extra){
  const gl=aiGlossHits(q).slice(0,3), secs=aiSearchNotes(q, gl.length?1:2), parts=[];
  if(extra) parts.push(extra);
  for(const g of gl) parts.push(`<div class="ai-card"><b>📖 ${aiEsc(g.t)}</b>${g.f?` <span class="muted">= ${aiEsc(g.f)}</span>`:""}<p>${aiEsc(g.d)}</p>${g.s?`<button class="chip" onclick="aiOpen('${g.s}')">📘 Open notes</button>`:""}</div>`);
  for(const s of secs) parts.push(`<div class="ai-card"><b>📘 ${aiEsc(aiStrip(s.t))}</b><p>${aiEsc(aiStrip(s.o)).slice(0,320)}${aiStrip(s.o).length>320?"…":""}</p>${s.k?`<ul>${s.k.slice(0,3).map(k=>`<li>${aiEsc(aiStrip(k))}</li>`).join("")}</ul>`:""}<button class="chip" onclick="aiOpen('${s.id}')">Open full section →</button></div>`);
  if(!parts.length) parts.push(`<p>I couldn't find that in the Handbook yet. Try a key term (e.g. <i>SUS</i>, <i>guerrilla testing</i>, <i>SWOT</i>, <i>Auto Layout</i>), or open the <button class="linkish" onclick="aiOpen('glossary')">📖 Glossary</button>.</p>`);
  return parts.join("");
}
function aiOpen(id){ if(id==="glossary"){go("handbook","glossary");return;} if(typeof glossGo==="function") glossGo(id); }

/* ---------- Claude streaming call ---------- */
async function aiClaude(onText){
  const model=aiModel(), body={model,max_tokens:16000,stream:true,system:AI_SYSTEM,output_config:{effort:"medium"},messages:AI.msgs};
  const headers={"content-type":"application/json","x-api-key":aiKey(),"anthropic-version":"2026-10-21","anthropic-dangerous-direct-browser-access":"true"};
  if(AI_MODELS[model].fb){ body.fallbacks="default"; headers["anthropic-beta"]="server-side-fallback-2026-07-01"; }
  AI.abort=new AbortController();
  const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers,body:JSON.stringify(body),signal:AI.abort.signal});
  if(!res.ok){ let j={}; try{j=await res.json();}catch(_){} const e=new Error(j.error&&j.error.message||res.statusText); e.status=res.status; throw e; }
  const reader=res.body.getReader(), dec=new TextDecoder(); let buf="", blocks=[], stop=null;
  const text=()=>blocks.filter(b=>b&&b.type==="text").map(b=>b.text).join("");
  for(;;){
    const {value,done}=await reader.read(); if(done) break;
    buf+=dec.decode(value,{stream:true});
    let i; while((i=buf.indexOf("\n\n"))>=0){
      const evt=buf.slice(0,i); buf=buf.slice(i+2);
      const line=evt.split("\n").find(l=>l.startsWith("data:")); if(!line) continue;
      let d; try{d=JSON.parse(line.slice(5));}catch(_){continue;}
      if(d.type==="content_block_start") blocks[d.index]=JSON.parse(JSON.stringify(d.content_block));
      else if(d.type==="content_block_delta"){ const b=blocks[d.index], x=d.delta; if(!b) continue;
        if(x.type==="text_delta"){ b.text=(b.text||"")+x.text; onText(text()); }
        else if(x.type==="thinking_delta") b.thinking=(b.thinking||"")+x.thinking;
        else if(x.type==="signature_delta") b.signature=x.signature; }
      else if(d.type==="message_delta"&&d.delta) stop=d.delta.stop_reason||stop;
      else if(d.type==="error"){ const e=new Error(d.error&&d.error.message||"Stream error"); e.status=d.error&&d.error.type==="overloaded_error"?529:500; throw e; }
    }
  }
  blocks=blocks.filter(Boolean);
  // After a mid-output fallback, drop thinking/tool_use blocks that precede the last fallback block (API echo rule).
  const lf=blocks.map(b=>b.type).lastIndexOf("fallback");
  if(lf>0) blocks=blocks.filter((b,i)=>i>=lf||!["thinking","redacted_thinking","tool_use"].includes(b.type));
  return {blocks,stop,text:text()};
}

/* ---------- panel UI ---------- */
function aiEnsure(){
  if(document.getElementById("aip")) return;
  const fab=document.createElement("button"); fab.id="aifab"; fab.className="aifab noprint"; fab.setAttribute("aria-label","Open UX mentor"); fab.innerHTML="✨ <span>Ask mentor</span>"; fab.onclick=()=>aiToggle(true);
  const p=document.createElement("aside"); p.id="aip"; p.className="aip noprint"; p.setAttribute("aria-label","UX mentor"); p.hidden=true;
  p.innerHTML=`<header class="aip-h"><div><b>✨ UX Mentor</b><div id="aimode" class="aimode"></div></div>
     <div class="row" style="gap:4px"><button class="aib" title="New chat" aria-label="New chat" onclick="aiReset()">🗒️</button><button class="aib" title="Settings" aria-label="Settings" onclick="aiSettings()">⚙️</button><button class="aib" aria-label="Close" onclick="aiToggle(false)">✕</button></div></header>
   <div id="aiset" class="aiset" hidden></div>
   <div id="ailog" class="ailog" aria-live="polite"></div>
   <div id="aictx" class="aictx" hidden></div>
   <form class="aiin" onsubmit="event.preventDefault();aiSend()"><textarea id="aiq" rows="2" placeholder="Ask anything about UX, research, testing or UI…" aria-label="Your question"></textarea><button class="btn" id="aigo" type="submit">Send</button></form>`;
  document.body.append(fab,p);
  const ta=p.querySelector("#aiq"); ta.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();aiSend();}});
  aiRender(); aiStatus();
}
function aiToggle(open){ aiEnsure(); const p=document.getElementById("aip"); p.hidden=!open; document.getElementById("aifab").hidden=open; if(open){aiStatus(); setTimeout(()=>document.getElementById("aiq").focus(),30);} }
function aiStatus(){
  const el=document.getElementById("aimode"); if(!el) return; const m=aiMode();
  el.className="aimode "+m;
  el.innerHTML=m==="claude"?`● Online · ${AI_MODELS[aiModel()].n}`:m==="offline"?`● Offline tutor (no internet): answers from your Handbook`:`● Offline tutor · <button class="linkish" onclick="aiSettings(true)">add a Claude key</button> for full answers`;
}
function aiSettings(force){
  const s=document.getElementById("aiset"); s.hidden=force?false:!s.hidden; if(s.hidden) return;
  const k=aiKey();
  s.innerHTML=`<label class="sm"><b>Anthropic API key</b> <span class="muted">(for Claude answers when online)</span></label>
   <div class="row" style="gap:6px"><input id="aikey" type="password" autocomplete="off" placeholder="${k?"Key saved: ••••"+aiEsc(k.slice(-4)):"sk-ant-…"}" aria-label="Anthropic API key"><button class="btn" type="button" onclick="aiSaveKey()">Save</button>${k?`<button class="btn ghost" type="button" onclick="aiForget()">Forget</button>`:""}</div>
   <label class="sm" style="margin-top:8px"><b>Model</b></label>
   <select id="aimodel" onchange="localStorage.setItem('uxq.ai.model',this.value);aiStatus()">${Object.entries(AI_MODELS).map(([id,m])=>`<option value="${id}" ${id===aiModel()?"selected":""}>${m.n} · ${m.d}</option>`).join("")}</select>
   <p class="xs muted" style="margin:8px 0 0">🔒 Your key is stored only in this browser and is sent only to Anthropic (api.anthropic.com). Usage is billed to your Anthropic account, so set a spend limit in the Claude Console. Don't save a key on a shared computer. Without a key, or offline, the mentor answers from the built-in notes and glossary.</p>`;
}
function aiSaveKey(){ const v=document.getElementById("aikey").value.trim(); if(!/^sk-ant-/.test(v)){toast("That doesn't look like an Anthropic key (it starts with sk-ant-).");return;} localStorage.setItem("uxq.ai.key",v); toast("🔑 Key saved in this browser"); aiSettings(true); aiStatus(); }
function aiForget(){ localStorage.removeItem("uxq.ai.key"); toast("Key removed from this browser"); aiSettings(true); aiStatus(); }
function aiReset(){ if(AI.abort) AI.abort.abort(); AI.msgs=[]; AI.view=[]; AI.ctx=null; AI.busy=false; aiRender(); }
function aiRender(){
  const log=document.getElementById("ailog"); if(!log) return;
  if(!AI.view.length){
    const ex=["When should I use guerrilla testing instead of a lab study?","Explain SUS vs SEQ with an example","Help me write a SWOT for a food-delivery app","Why do A/B tests need so much traffic?","What's the difference between UAT and usability testing?"];
    log.innerHTML=`<div class="ai-hello"><p><b>Hi! I'm your UX mentor.</b> Ask about research methods, testing types, UI design, Figma, accessibility or stats. I can also explain any note section or quiz mistake.</p>${ex.map(q=>`<button class="chip" onclick="aiAsk(this.textContent)">${aiEsc(q)}</button>`).join("")}</div>`;
  } else log.innerHTML=AI.view.map(v=>`<div class="aim ${v.r}">${v.r==="user"?aiEsc(v.h):v.h}${v.r==="bot"&&v.src?`<div class="aisrc">${v.src}</div>`:""}</div>`).join("");
  log.scrollTop=log.scrollHeight;
  const c=document.getElementById("aictx");
  if(c){ c.hidden=!AI.ctx; if(AI.ctx) c.innerHTML=`📎 About: <b>${aiEsc(AI.ctx.title)}</b> <button class="aib" aria-label="Remove context" onclick="AI.ctx=null;aiRender()">✕</button>`; }
  const b=document.getElementById("aigo"); if(b){ b.textContent=AI.busy?"Stop":"Send"; b.type=AI.busy?"button":"submit"; b.onclick=AI.busy?()=>AI.abort&&AI.abort.abort():null; }
}
function aiAsk(q,ctx){ aiToggle(true); if(ctx) AI.ctx=ctx; document.getElementById("aiq").value=q; aiSend(); }

async function aiSend(){
  if(AI.busy) return;
  const ta=document.getElementById("aiq"), q=ta.value.trim(); if(!q) return; ta.value="";
  const ctx=AI.ctx; AI.ctx=null;
  AI.view.push({r:"user",h:q});
  const mode=aiMode();
  if(mode!=="claude"){
    const note=mode==="offline"?"":"";
    AI.view.push({r:"bot",h:note+aiOffline(ctx&&ctx.offlineQ?ctx.offlineQ:q, ctx&&ctx.offlineExtra),src:mode==="offline"?"📴 Offline tutor: from your Handbook":"📘 Offline tutor: add a Claude key in ⚙️ for full answers"});
    aiRender(); return;
  }
  const content=ctx?`[Handbook context: ${ctx.title}]\n${ctx.text}\n\n${q}`:q;
  AI.msgs.push({role:"user",content});
  const bot={r:"bot",h:`<span class="aityping"><i></i><i></i><i></i></span>`,src:""}; AI.view.push(bot);
  AI.busy=true; aiRender();
  try{
    const r=await aiClaude(t=>{ bot.h=aiMD(t); const log=document.getElementById("ailog"); const last=log&&log.lastElementChild; if(last){ last.innerHTML=bot.h; log.scrollTop=log.scrollHeight; } });
    if(r.stop==="refusal"){ AI.msgs.pop(); bot.h="<p>Claude declined to answer that one. Try rephrasing it as a UX question.</p>"; bot.src=""; }
    else { AI.msgs.push({role:"assistant",content:r.blocks}); bot.h=aiMD(r.text)||"<p>(No answer.)</p>"; bot.src=`✨ ${AI_MODELS[aiModel()].n}${r.stop==="max_tokens"?" · answer was cut off":""}`; }
  }catch(e){
    AI.msgs.pop();
    if(e.name==="AbortError"){ bot.h="<p class='muted'>Stopped.</p>"; }
    else {
      const why=e.status===401?"Your API key was rejected. Check it in ⚙️ Settings.":e.status===429?"Rate limit reached. Wait a moment and try again.":e.status===529||e.status===503?"Claude is busy right now.":!e.status?"Couldn't reach Claude (network problem).":`Claude error: ${aiEsc(e.message)}`;
      bot.h=`<p class="aierr">⚠️ ${why} Here's what your Handbook says instead:</p>`+aiOffline(ctx&&ctx.offlineQ?ctx.offlineQ:q, ctx&&ctx.offlineExtra); bot.src="📴 Offline tutor";
    }
  }
  AI.busy=false; AI.abort=null; aiRender();
}

/* ---------- entry points used by the Handbook, quizzes and glossary ---------- */
function aiAboutNote(id){
  const s=noteSections().find(x=>x.id===id); if(!s) return;
  const text=aiStrip([s.o,"Key points: "+(s.k||[]).join(" | "),s.ex&&"Example: "+s.ex,s.m&&"Common mistakes: "+s.m.join(" | "),s.tip&&"Tip: "+s.tip].filter(Boolean).join("\n"));
  aiToggle(true); AI.ctx={title:aiStrip(s.t),text,offlineQ:aiStrip(s.t)}; aiRender();
  const ta=document.getElementById("aiq"); ta.placeholder=`Ask about “${aiStrip(s.t)}”… e.g. explain it more simply, give another example`; ta.focus();
}
function aiExplainQuiz(){
  if(typeof Q==="undefined"||!Q) return;
  const q=Q.qs[Q.i], pick=Q.pick, opts=q.opts||[];
  const pickTxt=q.type==="num"?String(pick):q.type==="scale"?`severity ${pick}`:opts[pick];
  const rightTxt=q.type==="num"?`${q.a}${q.unit||""}`:q.type==="scale"?`severity ${q.a}`:opts[q.a];
  const text=`Question: ${aiStrip(q.q)}${q.ctx?"\nContext: "+aiStrip(q.ctx):""}${opts.length?"\nOptions: "+opts.map((o,i)=>`(${i+1}) ${aiStrip(o)}`).join(" "):""}\nMy answer: ${aiStrip(pickTxt)}\nCorrect answer: ${aiStrip(rightTxt)}\nGame's explanation: ${aiStrip(q.x)}`;
  aiAsk("Why was my answer wrong, and how do I remember the right approach?",{title:"Quiz question",text,offlineQ:aiStrip(q.q)+" "+aiStrip(rightTxt),offlineExtra:`<div class="ai-card"><b>✅ Correct answer: ${aiEsc(aiStrip(rightTxt))}</b><p>${aiEsc(aiStrip(q.x))}</p></div><p class="sm muted">Related notes:</p>`});
}
function aiAboutTerm(t){ aiAsk(`Explain “${t}” with a practical example from a real product team.`,{title:`Term: ${t}`,text:(()=>{const g=typeof glossFind==="function"&&glossFind(t);return g?`${g.t}${g.f?" ("+g.f+")":""}: ${g.d}`:"";})(),offlineQ:t}); if(typeof glossClose==="function") glossClose(); }

addEventListener("online",()=>{aiStatus(); toast("🌐 Back online");});
addEventListener("offline",()=>{aiStatus(); toast("📴 You're offline. Everything still works; the mentor uses your Handbook.",3600);});
if(document.readyState!=="loading") setTimeout(aiEnsure,0); else addEventListener("DOMContentLoaded",aiEnsure);
