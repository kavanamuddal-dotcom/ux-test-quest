/* =====================================================================
   TOPIC 14 · COGNITIVE PSYCHOLOGY FOR DESIGNERS
   6 sections (one-line definition, example, diagram each), a quiz
   mission, badge and glossary entries. Loaded after content-beginner.js
   (re-applies the study order). Guards keep it runnable in CI.
   ===================================================================== */

NOTES.psych={icon:"🧠",title:"Cognitive psychology for designers",intro:"Why people miss things, forget things and choose the way they do. These are the mental limits behind most usability problems you'll find in testing, and the reasons behind the Laws of UX you met in UI design.",sections:[
 {id:"cp-overview",t:"How the mind processes an interface",
  def:"<b>Cognitive psychology</b> studies how people perceive, pay attention, remember, decide and act. Designers use it to fit interfaces to human limits.",
  o:"<p>Every interaction passes through the same stages: <b>perceive → attend → remember → decide → act</b>. A problem at any stage looks the same in a test (the user fails), so knowing the stages helps you find the real cause. Daniel Kahneman describes two modes of thinking: <b>System 1</b> (fast, automatic, intuitive) and <b>System 2</b> (slow, effortful, deliberate). Most interface use is System 1.</p>",
  k:["<b>Perceive</b>: can they see or hear it? (contrast, size, position)","<b>Attend</b>: do they notice it among everything else? (salience, banner blindness)","<b>Remember</b>: do they need to hold information in their head? (working memory)","<b>Decide</b>: are the options clear and few enough? (choice overload, biases)","<b>Act</b>: can they carry it out easily? (Fitts's law, touch targets, feedback)","<b>System 1</b> scans, recognises patterns and follows habits; design for it with conventions and clear signifiers","<b>System 2</b> is needed for unfamiliar or high-stakes decisions; give it time, information and a way to undo","People 'satisfice': they pick the first reasonable option rather than the best one"],
  ex:"In a test, users don't use the 'Apply coupon' field. Is it perception (too low contrast), attention (looks like an ad), memory (they forgot their code on another screen) or decision (unsure it will work)? Each cause needs a different fix.",
  m:["Assuming users read and think carefully (System 2) when they're scanning on autopilot","Diagnosing every failure as 'they didn't see it'"],
  tip:"When you log a finding, add the stage where it broke down (perceive, attend, remember, decide or act). It leads you to the right fix much faster.",go:["psychq"]},
 {id:"cp-attention",t:"Attention: what people notice and miss",
  def:"<b>Attention</b> is the limited mental spotlight that decides what people notice. Anything outside it is effectively invisible.",
  o:"<p>People can attend to very little at once, and they direct attention by their <b>goal</b> (top-down) and by what <b>stands out</b> (bottom-up: motion, colour, contrast, faces). Experienced users also learn to ignore whatever looks like advertising.</p>",
  k:["<b>Selective attention</b>: users focus on their task and filter out the rest","<b>Banner blindness</b>: content that looks like an ad (boxed, colourful, at the top or right) gets ignored, even when it's important","<b>Change blindness</b>: people miss changes that happen away from where they're looking, or during a page reload","<b>Inattentional blindness</b>: focused on a task, people miss obvious things in plain sight","Put messages where the eyes already are: next to the field or button the user is working with","Use salience sparingly: if everything is highlighted, nothing is","Motion grabs attention strongly, so use it only for what truly matters, and respect reduced-motion settings"],
  ex:"A bank shows 'Your card will be blocked on 1 May' in a colourful banner at the top of the dashboard. Most users never notice it. The same message shown inline next to the card, in plain text with an icon, gets read.",
  m:["Styling important notices like promotions","Updating a total far from where the user just clicked, with no highlight","Relying on a toast message that disappears in 3 seconds"],
  tip:"Watch users' eyes or cursor in sessions. If they never go near a message, it isn't a copy problem. It's an attention and placement problem.",go:["psychq"]},
 {id:"cp-memory",t:"Memory: working memory, chunking and recognition",
  def:"<b>Working memory</b> is the small, short-lived 'mental notepad' where people hold information while they use it. It holds only about 4 chunks.",
  o:"<p>Working memory is small (about <b>4 ± 1 chunks</b>, Cowan) and fades within seconds when people are distracted. <b>Long-term memory</b> is large but slow to recall from. That's why <b>recognition</b> (seeing an option and knowing it) is much easier than <b>recall</b> (remembering it from nothing): heuristic H6.</p>",
  k:["Don't make users carry information between screens: show order numbers, totals and choices where they're needed","<b>Chunking</b>: group long strings (98765 43210, card numbers in 4s, IFSC codes) and long content into meaningful groups","<b>Recognition over recall</b>: menus, recent searches, autocomplete, visible options instead of typed commands","<b>Serial position effect</b>: people remember the first (primacy) and last (recency) items best, so put key items there","Interruptions wipe working memory: support resuming (saved drafts, 'continue where you left off')","Miller's '7 ± 2' is often misquoted: it's not a rule for menu length, it's about memory span","Externalise memory: checklists, progress steps, summaries before submitting"],
  ex:"A UPI payment flow asks users to type the 11-character IFSC code from their passbook on another screen. Errors are frequent. Showing it chunked (SBIN 000 1234) and offering a bank-branch search (recognition) reduces errors.",
  m:["Asking users to remember an OTP or code shown on a previous screen","Long unchunked strings","Hiding options so users must remember they exist"],
  tip:"In a test, notice when users scroll back, switch apps or write things down. Each one is working memory overload you can design away.",go:["psychq"]},
 {id:"cp-load",t:"Cognitive load: intrinsic, extraneous and germane",
  def:"<b>Cognitive load</b> is the total mental effort a task demands. When it exceeds working memory, people slow down, make mistakes or give up.",
  o:"<p>Cognitive load theory (John Sweller) separates three kinds. <b>Intrinsic load</b> comes from the task itself (filing taxes is complex). <b>Extraneous load</b> comes from poor design (clutter, jargon, confusing layout). <b>Germane load</b> is useful effort spent learning and understanding. Good design removes extraneous load so there's room for the intrinsic task.</p>",
  k:["You can't remove intrinsic load, but you can split it into steps (wizards, progressive disclosure)","Cut extraneous load: remove clutter, use plain language, follow conventions, align and group elements","Use smart defaults and pre-fill known information (address from PIN code, city from location)","<b>Progressive disclosure</b>: show basic options first, advanced options on demand","Offload computation: show totals, comparisons and calculated values instead of making users work them out","Signs of overload in tests: long pauses, re-reading, sighs, 'wait, what?', guessing, abandoning","Measure it: time on task, error rate, NASA-TLX or SEQ ratings after tasks"],
  ex:"An insurance form shows 32 fields on one page, with legal jargon. Completion is 40%. Splitting it into 4 steps, pre-filling from Aadhaar-based KYC and rewriting labels in plain language raises completion without removing a single required field.",
  m:["Thinking 'simple' means 'fewer features' rather than less unnecessary effort","Hiding essential options so deeply that finding them adds load","Adding tooltips everywhere instead of fixing unclear labels"],
  tip:"Ask participants to rate mental effort after each task (a 1–7 scale). Compare it with success: a task that 'succeeds' but scores high effort is a problem waiting to happen.",go:["psychq"]},
 {id:"cp-biases",t:"Decision-making and cognitive biases",
  def:"<b>Cognitive biases</b> are predictable shortcuts in thinking that shape people's choices, often without them noticing.",
  o:"<p>People don't weigh every option rationally; System 1 uses shortcuts. Designers influence decisions whether they mean to or not, through defaults, order, wording and the number of choices. Used well, this helps people choose what's good for them; used badly, it becomes a <b>dark pattern</b>.</p>",
  k:["<b>Default effect</b>: most people keep the pre-selected option, so make defaults the safest and most common choice","<b>Anchoring</b>: the first number seen shapes judgement of later ones (an original price next to a sale price)","<b>Framing</b>: '90% success' and '10% failure' feel different though they're the same","<b>Choice overload</b>: too many options delays decisions and lowers satisfaction (Hick's law covers the time cost)","<b>Loss aversion</b>: losses feel about twice as strong as equal gains ('Don't lose your 500 points')","<b>Social proof</b>: people follow what others do (ratings, '2,000 booked today')","<b>Decoy effect</b>: adding a clearly worse option makes a target option look better","Ethical test: would users be happy if they understood exactly how the design influenced them?"],
  ex:"A savings app sets the monthly SIP default to ₹1,000 instead of ₹0 and shows 'Most people your age save ₹1,500'. More people start saving, and they understand and can change the choice. That's a helpful nudge. Pre-ticking travel insurance at checkout uses the same default effect against users: a dark pattern.",
  m:["Pre-selecting paid add-ons","Fake scarcity ('Only 1 left!') or fake social proof","Showing 40 plans with no recommendation or comparison"],
  tip:"In a test, ask participants why they chose an option. If the answer is 'it was already selected' or 'it was first', a bias drove the decision, so check that the default really is right for them.",go:["psychq"]},
 {id:"cp-emotion",t:"Emotion and memory of experiences",
  def:"<b>Emotion</b> shapes how people judge and remember an experience; they don't remember the average moment, they remember the high points and the end.",
  o:"<p>The <b>peak-end rule</b> (Kahneman) says people judge an experience mostly by its most intense moment and how it ended. Other effects: attractive designs feel easier to use (<b>aesthetic-usability effect</b>), people try harder as they near a goal (<b>goal-gradient effect</b>), and unfinished tasks stay on their minds (<b>Zeigarnik effect</b>).</p>",
  k:["Design the peaks: delight at key moments (booking confirmed, first success)","Fix the painful peaks first: a terrible moment (a failed payment) dominates the memory","End well: a clear confirmation, a thank-you, an easy next step","Aesthetic-usability effect: users forgive small issues in attractive products, which can hide problems in testing","Goal-gradient: progress bars and 'just 1 step left' increase completion","Zeigarnik: 'Complete your profile (70%)' prompts people to finish","Stress narrows attention: design calm, clear flows for high-stakes moments (payments, medical, errors)"],
  ex:"A train-booking flow is smooth until a confusing seat-allocation error at the very end. Users rate the whole experience as poor. Fixing that final step lifts satisfaction more than polishing the five earlier steps.",
  m:["Polishing average moments while a painful peak remains","Ending a flow with a dead end instead of a clear next step","Trusting positive ratings of a beautiful prototype without checking task success"],
  tip:"After each session, ask 'What was the best and the worst moment?' The answers map the peaks of the journey for you.",go:["psychq"]}
]};
applyCurriculum();

/* ---------------- QUIZ ---------------- */
QUIZZES.psychq={title:"Psychology Lab",icon:"🧠",blurb:"Attention, memory, cognitive load, biases and emotion: the human limits behind usability problems.",
 qs:[
  {q:"Users fill a long form on autopilot and skip the instructions paragraph. Which mode of thinking is at work?",opts:["System 1: fast, automatic scanning","System 2: slow, deliberate reading","Long-term memory recall","Loss aversion"],a:0,x:"Most interface use is System 1. Design for scanning: clear labels and conventions beat paragraphs of instructions."},
  {q:"An important 'Card expires soon' notice in a colourful box at the top of the dashboard is ignored by most users. Most likely cause?",opts:["Banner blindness: it looks like an ad, so users filter it out","Users can't read","The font is too large","Change blindness"],a:0,x:"Place important messages inline, in context, and don't style them like promotions."},
  {q:"After changing the quantity, the cart total updates at the far right of the page with no highlight. Users don't notice the new total. What's this?",opts:["Change blindness","Choice overload","Anchoring","The goal-gradient effect"],a:0,x:"Changes outside the focus of attention go unnoticed. Show the update near the action or highlight it briefly."},
  {q:"Roughly how many chunks can working memory hold at once?",opts:["About 4 (± 1)","About 20","Unlimited","Exactly 7 for everyone"],a:0,x:"Modern research (Cowan) suggests about 4 chunks. Miller's 7 ± 2 is often misapplied to menu length."},
  {q:"Users must type an 11-character code shown on the previous screen. Best improvement?",opts:["Carry the information forward (pre-fill or show it on the same screen) and chunk it","Make the code bold on the previous screen","Add a timer","Ask users to memorise it"],a:0,x:"Don't make users carry information between screens. Recognition beats recall."},
  {q:"An insurance form is long because insurance is complex, but also cluttered with jargon and inconsistent layout. Which load can design remove?",opts:["Extraneous load: the clutter, jargon and layout problems","Intrinsic load: the complexity of insurance itself","Germane load: the useful effort of understanding","None of them"],a:0,x:"Design can't remove intrinsic complexity, but it can split it into steps and remove extraneous load."},
  {q:"Which technique best reduces cognitive load in a settings page with 60 options?",opts:["Progressive disclosure: common settings first, advanced settings on demand, with good defaults","Show all 60 at once so nothing is hidden","Remove all settings","Use smaller text to fit them all"],a:0,x:"Show what most people need now; reveal the rest when asked."},
  {q:"A pricing page shows the 'Pro' plan pre-selected, with the original price ₹2,999 crossed out next to ₹1,499. Which biases are used?",opts:["Default effect and anchoring","Change blindness and chunking","Zeigarnik effect and recency","None"],a:0,x:"Defaults and anchors strongly shape choices. Use them honestly, for options that genuinely suit users."},
  {q:"Travel insurance is pre-ticked at checkout and adds ₹299. Which statement is right?",opts:["It's a dark pattern: it uses the default effect against users' interests","It's a helpful nudge because insurance is useful","It's fine if the checkbox is small","It's anchoring"],a:0,x:"Same bias, different ethics. Defaults should be the safest, most common choice, not paid add-ons."},
  {q:"An app shows 40 mobile plans with no filter or recommendation. Users leave without choosing. What explains this?",opts:["Choice overload","Banner blindness","The serial position effect","Loss aversion"],a:0,x:"Too many options delays and discourages decisions. Filter, group and recommend."},
  {q:"A booking flow is smooth, but ends with a confusing error. Users rate the whole experience as poor. Which principle explains it?",opts:["The peak-end rule","The aesthetic-usability effect","Hick's law","Chunking"],a:0,x:"People remember the most intense moment and the end. Fix painful peaks and end well."},
  {q:"In testing, users rate a beautiful prototype highly but fail 2 of 5 tasks. What should you remember?",opts:["The aesthetic-usability effect: attractive designs feel easier, so rely on task success, not ratings alone","The ratings prove it's usable","Failed tasks don't matter if users are happy","Make it less attractive"],a:0,x:"Attractiveness inflates perceived usability. Behaviour data is the reality check."}
 ]};

/* ---------------- MISSION / BADGE / EXAM ---------------- */
(function(){
  MISSIONS.splice(MISSIONS.findIndex(m=>m.id==="responsive")+1,0,
   {id:"psychq",kind:"quiz",mod:"psychq",ch:MISSIONS.find(m=>m.id==="responsive").ch,skill:"ui",mins:6,learn:["Attention, banner blindness and change blindness","Working memory, chunking and cognitive load","Biases in decisions, and the peak-end rule"]});
  BADGES.splice(BADGES.findIndex(b=>b.id==="consistency")+1,0,{id:"psych",e:"🧠",n:"Mind Reader",d:"80%+ in the Psychology Lab"});
  TIPS.push("If everything is highlighted, nothing is. Attention is a limited spotlight.","People remember the peak and the end of an experience. Fix the worst moment first.");
  EXAM_RECIPE.push(["quiz","psychq",1]);
  EXAM_N=EXAM_RECIPE.reduce((a,r)=>a+r[2],0);
  MISSIONS.find(m=>m.id==="exam").learn[0]=`${EXAM_N} mixed questions across every chapter`;
})();

/* ---------------- GLOSSARY ---------------- */
if(typeof GLOSSARY!=="undefined"){
 const have=new Set(GLOSSARY.map(g=>g.t.toLowerCase()));
 [{t:"Cognitive psychology",c:"UI",d:"The study of how people perceive, attend, remember, decide and act.",s:"cp-overview"},
  {t:"System 1",c:"UI",al:["System 1 thinking"],d:"Fast, automatic, intuitive thinking. Most interface use happens here.",s:"cp-overview"},
  {t:"System 2",c:"UI",al:["System 2 thinking"],d:"Slow, effortful, deliberate thinking, used for unfamiliar or high-stakes decisions.",s:"cp-overview"},
  {t:"Satisficing",c:"UI",al:["satisfice"],d:"Choosing the first option that seems good enough rather than the best one.",s:"cp-overview"},
  {t:"Selective attention",c:"UI",d:"Focusing on what matters for the current goal and filtering out the rest.",s:"cp-attention"},
  {t:"Banner blindness",c:"UI",d:"Ignoring content that looks like advertising, even when it's important.",s:"cp-attention"},
  {t:"Change blindness",c:"UI",d:"Failing to notice a change that happens outside the focus of attention.",s:"cp-attention"},
  {t:"Inattentional blindness",c:"UI",d:"Missing something obvious because attention is focused on another task.",s:"cp-attention"},
  {t:"Working memory",c:"UI",d:"The small, short-lived mental workspace that holds about 4 chunks at a time.",s:"cp-memory"},
  {t:"Recognition over recall",c:"UI",al:["recognition rather than recall"],d:"Seeing and recognising an option is easier than remembering it from nothing (heuristic H6).",s:"cp-memory"},
  {t:"Intrinsic load",c:"UI",al:["intrinsic cognitive load"],d:"Mental effort that comes from the complexity of the task itself.",s:"cp-load"},
  {t:"Extraneous load",c:"UI",al:["extraneous cognitive load"],d:"Unnecessary mental effort caused by poor design. Remove it.",s:"cp-load"},
  {t:"Germane load",c:"UI",d:"Useful mental effort spent learning and understanding.",s:"cp-load"},
  {t:"NASA-TLX",f:"NASA Task Load Index",c:"Metrics",cs:1,d:"A questionnaire that measures perceived workload across six dimensions.",s:"cp-load"},
  {t:"Cognitive bias",c:"UI",al:["cognitive biases","biases"],d:"A predictable shortcut in thinking that shapes decisions.",s:"cp-biases"},
  {t:"Default effect",c:"UI",al:["defaults"],d:"People tend to keep the pre-selected option.",s:"cp-biases"},
  {t:"Anchoring",c:"UI",al:["anchoring effect","anchor"],d:"The first number seen influences judgement of the numbers that follow.",s:"cp-biases"},
  {t:"Framing effect",c:"UI",al:["framing"],d:"The same information feels different depending on how it's worded.",s:"cp-biases"},
  {t:"Choice overload",c:"UI",al:["paradox of choice"],d:"Too many options delays decisions and lowers satisfaction.",s:"cp-biases"},
  {t:"Loss aversion",c:"UI",d:"Losses feel about twice as strong as equivalent gains.",s:"cp-biases"},
  {t:"Social proof",c:"UI",d:"People follow what others do, such as ratings or 'most popular'.",s:"cp-biases"},
  {t:"Decoy effect",c:"UI",al:["decoy pricing"],d:"Adding a clearly worse option makes a target option look more attractive.",s:"cp-biases"},
  {t:"Nudge",c:"UI",al:["nudges","nudging"],d:"A design choice that steers behaviour without removing options. Ethical when it helps users.",s:"cp-biases"}
 ].forEach(g=>{ if(!have.has(g.t.toLowerCase())) GLOSSARY.push(g); });
 if(typeof _gRe!=="undefined") _gRe=null;
}

/* ---------------- DIAGRAMS ---------------- */
if(typeof DIAGRAMS!=="undefined"){
 /* 1. The processing pipeline, System 1 vs System 2 */
 (()=>{const ST=[
   ["perceive","Perceive","👁️","Can they see or hear it?","Contrast, size, position, sound","Low-contrast 'Apply coupon' link"],
   ["attend","Attend","🔦","Do they notice it?","Salience, placement in context, no ad-like styling","Notice styled like a promo banner"],
   ["remember","Remember","🧠","Must they hold it in mind?","Carry information forward, recognition over recall","Code shown on the previous screen"],
   ["decide","Decide","⚖️","Are the options clear and few?","Fewer options, good defaults, comparisons","40 plans with no recommendation"],
   ["act","Act","👆","Can they do it easily?","Big targets, short paths, feedback","Tiny button far from the thumb"]];
  const SY={s1:["System 1 · fast, automatic","Scanning, habits and pattern-matching. Most interface use. Design with conventions, clear signifiers and familiar patterns.",{perceive:95,attend:90,remember:30,decide:45,act:95}],
            s2:["System 2 · slow, deliberate","Careful reading and comparing. Needed for unfamiliar or high-stakes decisions such as loans, insurance or medical choices. Give time, information and undo.",{perceive:60,attend:60,remember:90,decide:100,act:55}]};
  DIAGRAMS["cp-overview"]={t:"From seeing to doing: where an interaction can break",hint:"Click a stage · switch between System 1 and System 2",
   h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:600px;height:180px"><span class="floor-lbl">PERCEIVE → ATTEND → REMEMBER → DECIDE → ACT</span><div class="abrow">${ST.map((s,i)=>cub(98,80,0,["56,189,248","251,191,36","167,139,250","244,114,182","52,211,153"][i],`<span style="font-size:20px">${s[2]}</span><b>${s[1]}</b>`,`data-k="${s[0]}"`)).join("")}</div></div></div>`,
   c:()=>gb("s1","⚡ System 1",true,"data-sy")+gb("s2","🐢 System 2",false,"data-sy"),
   i0:"<b class='h'>Five stages, one failure</b>A user failing a task can break down at any stage. Click a stage to see what to check.",
   init(api){ const SK=Object.fromEntries(ST.map(s=>[s[0],s]));
     const sys=k=>{ const [n,d,w]=SY[k]; api.qa(".cub[data-k]").forEach(c=>c.style.setProperty("--h",w[c.dataset.k]+"px")); api.info(n,d+"<br><span class='sm'>Bar height = how much this mode relies on each stage.</span>"); };
     dgPick(api,SK,(k,s)=>[`${s[2]} ${s[1]} · ${s[3]}`,`✅ <b>Design for it:</b> ${s[4]}<br>❌ <b>Typical failure:</b> ${s[5]}`]);
     dgSeg(api,"sy",sys); setTimeout(()=>sys("s1"),80); }};})();

 /* 2. Banner blindness: where to put an important message */
 DIAGRAMS["cp-attention"]={t:"Banner blindness: where should an important message go?",hint:"Move the message · see how many notice it (illustrative)",tilt:false,
  h:()=>`<div class="attn glass-flat"><div class="at-msg" data-pos="banner">⚠️ Your card expires on 1 May. Renew now</div><div class="at-row"><div class="at-card"><b>💳 Debit card ···· 4821</b><small>Balance ₹24,310</small><div class="at-inline">⚠️ Expires 1 May · <u>Renew</u></div></div><div class="at-side"><b>🎁 Offer</b><small>5% cashback</small><div class="at-sidemsg">⚠️ Card expires 1 May</div></div></div><div class="at-eye"></div></div>`,
  c:()=>gb("banner","Top banner (promo style)",true,"data-p")+gb("side","Right sidebar",false,"data-p")+gb("inline","Inline, next to the card",false,"data-p"),
  init(api){ const P={banner:[22,"❌ Top banner, styled like a promotion","Looks like an ad, so experienced users skip it: banner blindness."],
                       side:[14,"❌ Right sidebar, next to an offer","The sidebar is where ads usually live. Users rarely look there during a task."],
                       inline:[86,"✅ Inline, right next to the card","It's where the user is already looking, in plain text with an icon and a clear action."]};
   const show=k=>{ const f=api.fig; f.querySelector(".attn").dataset.p=k; const [pct,h,b]=P[k]; api.info(`${h} · about ${pct}% notice it`,b+"<br><span class='sm'>Percentages are illustrative. Check with eye tracking, first-click tests or simply asking 'Did you see any messages?'</span>"); };
   dgSeg(api,"p",show); show("banner"); }};

 /* 3. Working memory: chunking and recognition vs recall */
 (()=>{const IT={phone:["Mobile number","9876543210","98765 43210"],ifsc:["IFSC code","SBIN0001234","SBIN 000 1234"],card:["Card number","4821739046512290","4821 7390 4651 2290"],otp:["OTP","482915","482 915"]};
  DIAGRAMS["cp-memory"]={t:"Working memory: chunking and recognition vs recall",hint:"Pick an item · chunk it · compare recall with recognition",tilt:false,
   h:()=>`<div class="wm glass-flat"><div class="wm-str"></div><div class="wm-slots">${[0,1,2,3,4,5,6,7].map(i=>`<i data-i="${i}"></i>`).join("")}</div><div class="wm-cap">Working-memory capacity ≈ 4 chunks</div><div class="wm-rr"></div></div>`,
   c:()=>Object.entries(IT).map(([k,v],i)=>gb(k,v[0],i===0,"data-it")).join("")+`<span class="sm" style="margin-left:6px">Show as:</span>`+gb("raw","Raw",true,"data-ch")+gb("chunk","Chunked",false,"data-ch")+`<span class="sm" style="margin-left:6px">Task:</span>`+gb("recall","Recall (type it)",true,"data-rr")+gb("recog","Recognise (pick it)",false,"data-rr"),
   init(api){ let it="phone",ch="raw",rr="recall";
     const draw=()=>{ const [n,raw,chk]=IT[it], s=ch==="raw"?raw:chk, chunks=ch==="raw"?Math.ceil(raw.length/1.6):chk.split(" ").length; const load=Math.min(8,chunks);
       api.q(".wm-str").textContent=s; api.qa(".wm-slots i").forEach((x,i)=>{x.className=i<load?(i<4?"on":"over"):"";});
       api.q(".wm-rr").innerHTML=rr==="recall"?`<span class="wm-in">Type your ${n.toLowerCase()}: <em>▏</em></span>`:`<span class="wm-pick">${[chk,chk.replace(/\d(?=\D*$)/,d=>String((+d+3)%10)),chk.replace(/^\S+/,w=>w.split("").reverse().join(""))].sort().map(x=>`<b>${x}</b>`).join("")}</span>`;
       api.info(`${n}: ${ch==="raw"?"raw":"chunked"} · about ${chunks} chunk${chunks>1?"s":""} to hold`,(load>4?"❌ Over capacity: users re-read, scroll back or make errors.":"✅ Within capacity: easier to read, compare and type.")+" "+(rr==="recall"?"<b>Recall</b> means users must produce it from memory, which is hard and error-prone.":"<b>Recognition</b>: users only need to pick the right one from visible options, which is much easier (heuristic H6).")); };
     dgSeg(api,"it",v=>{it=v;draw();}); dgSeg(api,"ch",v=>{ch=v;draw();}); dgSeg(api,"rr",v=>{rr=v;draw();}); draw(); }};})();

 /* 4. Cognitive load: intrinsic + extraneous + germane vs capacity */
 (()=>{const V={clutter:["32 fields on one page, jargon",{i:45,e:60,g:10},"Extraneous load from clutter and jargon pushes the total over capacity. Users slow down, guess or abandon."],
            plain:["Same fields, plain language and clear grouping",{i:45,e:25,g:20},"Removing jargon and grouping related fields cuts extraneous load. Users now have room to understand."],
            steps:["4 short steps, pre-filled, progressive disclosure",{i:30,e:10,g:25},"Splitting the task lowers the load at any moment, pre-filling removes work, and advanced options appear only when needed."]};
  DIAGRAMS["cp-load"]={t:"Cognitive load: what design can and can't remove",hint:"Pick a version of the insurance form",
   h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:460px;height:180px"><span class="floor-lbl">BAR HEIGHT = MENTAL EFFORT · CAPACITY ≈ 100</span><div class="abrow">${[["i","Intrinsic","🧩","167,139,250"],["e","Extraneous","🌀","244,63,94"],["g","Germane","💡","52,211,153"],["t","Total","Σ","251,191,36"]].map(b=>cub(84,70,0,b[3],`<span style="font-size:18px">${b[2]}</span><b>${b[1]}</b><small class="lv"></small>`,`data-k="${b[0]}"`)).join("")}</div></div></div>`,
   c:()=>Object.entries(V).map(([k,v],i)=>gb(k,v[0],i===0,"data-v")).join(""),
   i0:"<b class='h'>Three kinds of load</b>Intrinsic (the task), extraneous (bad design) and germane (useful learning). Capacity is limited.",
   init(api){ const D={i:"Intrinsic: insurance itself is complex. Design can split it into steps but not remove it.",e:"Extraneous: clutter, jargon, inconsistent layout. Pure waste, so remove it.",g:"Germane: effort spent understanding the cover. Good design leaves room for it.",t:"Total effort. Above capacity (about 100), people make errors or give up."};
     const show=k=>{ const [n,l,d]=V[k],t=l.i+l.e+l.g; const H={...l,t}; api.qa(".cub[data-k]").forEach(c=>{const v=H[c.dataset.k]; c.style.setProperty("--h",(v*0.7)+"px"); c.querySelector(".lv").textContent=v; if(c.dataset.k==="t") c.style.setProperty("--c",t>100?"244,63,94":t>85?"251,191,36":"52,211,153");});
       api.info(`${n} · total ${t} ${t>100?"(over capacity ❌)":"(within capacity ✅)"}`,d); };
     dgPick(api,D,(k,d)=>[{i:"🧩 Intrinsic load",e:"🌀 Extraneous load",g:"💡 Germane load",t:"Σ Total load"}[k],d]);
     dgSeg(api,"v",show); setTimeout(()=>show("clutter"),80); }};})();

 /* 5. Biases: helpful nudge vs dark pattern */
 (()=>{const B=[
   ["Default effect","Most people keep what's pre-selected.","SIP pre-set to ₹1,000/month (easy to change) to help people start saving.","Travel insurance (₹299) pre-ticked at checkout."],
   ["Anchoring","The first number shapes later judgements.","Show the typical bill (₹1,200) so users can judge a ₹999 plan fairly.","Inflated 'original price' crossed out to fake a discount."],
   ["Framing","Same facts, different feeling.","'95% of payments succeed first time' to reassure users.","'Are you sure you want to miss out on savings?' to guilt users."],
   ["Choice overload","Too many options stalls decisions.","Recommend 3 plans with a 'Most popular' tag and a compare option.","Hide the cheapest plan among 40 options."],
   ["Loss aversion","Losses feel twice as strong as gains.","'Your points expire in 7 days', which is true and useful.","Fake countdown timers that reset."],
   ["Social proof","People follow others.","Real verified ratings and reviews.","'27 people are viewing this' when it isn't true."],
   ["Decoy effect","A worse option makes another look better.","Show plan comparisons honestly so differences are clear.","Add a pointless plan only to push the expensive one."],
   ["Goal-gradient","Effort rises near the goal.","'1 step left' in KYC to help people finish.","'Almost there!' on an endless upsell flow."]];
  DIAGRAMS["cp-biases"]={t:"The same bias: helpful nudge or dark pattern?",hint:"Click a bias · switch between helpful and manipulative use",
   h:()=>`<div class="iso" style="--base:rotateX(40deg) rotateZ(-8deg)"><div class="floor glass-flat tpick" style="grid-template-columns:repeat(4,1fr);width:580px">${B.map((b,i)=>`<button class="tcard glass" data-k="${i}"><b>${b[0]}</b><small>${b[1]}</small></button>`).join("")}</div></div>`,
   c:()=>gb("good","✅ Helpful nudge",true,"data-u")+gb("bad","❌ Dark pattern",false,"data-u"),
   i0:"<b class='h'>Biases aren't good or bad</b>Designers trigger them either way. The question is whether the design serves the user. Click a bias.",
   init(api){ let u="good",cur=0;
     const show=i=>{ cur=i; const b=B[i]; api.qa(".tcard").forEach(c=>{const on=+c.dataset.k===i; c.classList.toggle("top",on); c.classList.toggle("dim",!on); c.style.setProperty("--r",0);});
       api.info(`${b[0]} · ${u==="good"?"✅ helpful nudge":"❌ dark pattern"}`,(u==="good"?b[2]:b[3])+"<br><span class='sm'>Test: would users be happy if they knew exactly how the design influenced them?</span>"); };
     api.qa(".tcard").forEach(c=>c.addEventListener("click",()=>show(+c.dataset.k)));
     dgSeg(api,"u",v=>{u=v;show(cur);}); show(0); }};})();

 /* 6. Peak-end rule: a journey chart */
 DIAGRAMS["cp-emotion"]={t:"The peak-end rule: what users remember",hint:"Fix the worst moment · fix the ending · see the remembered score",tilt:false,
  h:()=>`<div class="pe glass-flat"><svg viewBox="0 0 560 250" class="pe-svg"><line x1="30" y1="118" x2="545" y2="118" class="pe-mid"/><text x="34" y="22" class="pe-t">😀 great</text><text x="34" y="236" class="pe-t">😣 awful</text><polyline class="pe-line" fill="none"/><g class="pe-dots"></g></svg><div class="pe-score"></div></div>`,
  c:()=>gb("peak","🩹 Fix the worst moment (payment error)",false,"data-f")+gb("end","🏁 Fix the ending (seat-allocation error)",false,"data-f")+gb("polish","✨ Polish the average steps instead",false,"data-f")+gb("reset","↺ Reset",false,"data-f"),
  init(api){ const L=["Search","Pick train","Passenger details","Pay","Seat allocation"]; const base=[1,1.5,0.5,-3,-2.5]; let v=[...base];
   const y=x=>118-x*28;
   const draw=()=>{ const pts=v.map((s,i)=>[80+i*100,y(s)]); api.q(".pe-line").setAttribute("points",pts.map(p=>p.join(",")).join(" "));
     const pk=v.reduce((a,s,i)=>Math.abs(s)>Math.abs(v[a])?i:a,0);
     api.q(".pe-dots").innerHTML=pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i===pk||i===4?9:6}" class="${v[i]<0?"neg":"pos"}${i===pk?" pk":""}${i===4?" end":""}"/><text x="${p[0]}" y="${p[1]+(v[i]<0?26:-14)}" text-anchor="middle" class="pe-l">${L[i]}${i===pk?" · peak":""}${i===4?" · end":""}</text>`).join("");
     const avg=v.reduce((a,b)=>a+b,0)/v.length, rem=(v[pk]+v[4])/2, to10=x=>Math.round((x+4)/8*10*10)/10;
     api.q(".pe-score").innerHTML=`Average of all steps: <b>${to10(avg)}/10</b> · <span>Remembered (peak + end): <b>${to10(rem)}/10</b></span>`;
     api.info(`Remembered experience: ${to10(rem)}/10`,rem<0?"Users remember the worst moment and the ending, not the average. Fix those first.":"With the painful peak and the ending fixed, the remembered experience improves far more than polishing average steps would."); };
   api.qa("[data-f]").forEach(b=>b.addEventListener("click",()=>{ const f=b.dataset.f; api.qa("[data-f]").forEach(x=>x.classList.toggle("on",x===b&&f!=="reset"));
     if(f==="reset") v=[...base]; if(f==="peak") v[3]=1.5; if(f==="end") v[4]=2.5; if(f==="polish") v=v.map((s,i)=>i<3?Math.min(3,s+1):s); draw(); }));
   draw(); }};
}
