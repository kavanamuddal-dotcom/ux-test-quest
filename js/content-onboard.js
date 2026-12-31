/* =====================================================================
   TOPIC 15 · ONBOARDING & FIRST-RUN EXPERIENCE
   5 sections (one-line definition, example, diagram each), a quiz
   mission, badge and glossary entries. Loaded after content-psych.js
   (re-applies the study order). Guards keep it runnable in CI.
   ===================================================================== */

NOTES.onboard={icon:"🚀",title:"Onboarding & first-run experience",intro:"The first minutes decide whether people stay. Learn how to get new users to value quickly, which onboarding patterns work (and which get skipped), how to handle sign-up and permissions, and how to measure and test it all.",sections:[
 {id:"ob-overview",t:"What onboarding is: time to value and the aha moment",
  def:"<b>Onboarding</b> is everything that helps a new user go from 'just installed' to 'getting real value' as quickly as possible.",
  o:"<p>Good onboarding isn't a tour; it's a short path to the <b>aha moment</b>, the first time a user experiences the product's core value (sending money, finishing a first workout, sharing a first design). The key metric is <b>time to value</b> (TTV): how long it takes to get there. Every screen before it is a chance to lose people.</p>",
  k:["<b>Aha moment</b>: the action that shows the value (first payment sent, first playlist created)","<b>Activation</b>: the user reaches that moment; the <b>activation rate</b> is the share of new users who do","<b>Time to value</b>: shorter is better; remove or delay everything that isn't needed for the first success","Types: <b>benefit-focused</b> (why it's useful), <b>function-focused</b> (how to use it), <b>progressive</b> (teach in context, when needed), <b>account setup</b> (profile, preferences, permissions)","The best onboarding is often invisible: a clear, conventional UI needs little teaching","Onboarding continues after day 1: new features, returning users and new roles all need it"],
  ex:"A payments app asked for name, email, date of birth, address, PAN and 4 permissions before users could see anything. Only 31% reached the home screen. Letting users link a bank account and send ₹1 to themselves first, and collecting the rest later, doubled activation.",
  m:["Front-loading every form and permission before showing any value","Treating onboarding as a one-time tour instead of a path to first success","Defining 'activated' as 'signed up'"],
  tip:"Ask the product team: 'What does a user need to do to get value for the first time?' Then count the steps to get there. Every step you can remove is a win.",go:["onboardq"]},
 {id:"ob-patterns",t:"Onboarding patterns: tours, coach marks, checklists and learning by doing",
  def:"<b>Onboarding patterns</b> are the reusable ways of teaching a new user: welcome screens, tours, tooltips, checklists, interactive walkthroughs and sample content.",
  o:"<p>Patterns differ in how much they interrupt and how well people remember them. Research (e.g. Nielsen Norman Group) shows that <b>upfront tutorials are often skipped and quickly forgotten</b>; people learn best by <b>doing a real task</b> with help available in context.</p>",
  k:["<b>Welcome carousel</b> (3–5 swipe screens): often skipped; keep to benefits, allow 'Skip', never use it to explain basic UI","<b>Product tour / coach marks</b>: highlight UI elements; better when triggered in context and kept to 1–3 steps","<b>Contextual tips</b>: appear the first time a user reaches a feature, which is when they need it","<b>Onboarding checklist</b>: 3–5 setup tasks with progress (goal-gradient and Zeigarnik effects); good for complex products","<b>Interactive walkthrough</b>: users complete a real or sample task step by step (learn by doing)","<b>Templates and sample data</b>: start from something, not a blank canvas","<b>Personalisation questions</b>: 1–3 questions that change the experience (role, goal); don't ask what you won't use","Always make it skippable and re-findable (Help → 'Show tips again')"],
  ex:"A project-management tool replaced a 9-step tooltip tour with a checklist: 'Create a project, add a task, invite a teammate' (with a progress bar). Users who completed the checklist were 3× more likely to still be active after a month.",
  m:["Explaining obvious UI ('This is the search bar')","Long tours that block the screen and can't be skipped","Teaching features before the user needs them"],
  tip:"In tests, ask participants to do a real task after the tour, without the tour on screen. If they can't, the tour taught nothing, so fix the UI instead.",go:["onboardq"]},
 {id:"ob-signup",t:"Sign-up, account setup and permissions",
  def:"<b>Sign-up and setup</b> is how a product creates an account and gets the information and permissions it needs, ideally asking for as little as possible, as late as possible.",
  o:"<p>Every field and every permission prompt costs some users. Ask only for what's needed <b>now</b>, delay the rest until it's useful, and always explain <b>why</b> you're asking. On mobile, system permission dialogs can usually be shown only once, so a denial is hard to undo.</p>",
  k:["<b>Lazy registration</b>: let people try before signing up (browse, build a cart, see a demo); ask for an account when there's a reason to save","Quick sign-in options: mobile number + OTP, Google or Apple sign-in, passkeys; avoid long password rules up front","Ask for profile details progressively, when they become useful (address at first delivery, not at sign-up)","<b>Permission priming</b>: before the system dialog, explain the benefit in your own screen, at the moment it's needed ('Allow location to find stores near you')","Never request every permission at launch; handle 'Don't allow' gracefully with a way to enable it later","Show progress in multi-step setup (step 2 of 3) and allow saving and returning","KYC and verification flows: say what's needed before starting (documents, time) so users can prepare"],
  ex:"A grocery app asked for location, notifications and contacts the moment it opened. Fewer than half allowed location. Asking for location only when the user taps 'Find stores near me', with a one-line reason, raised the allow rate sharply, and the app stopped asking for contacts altogether.",
  m:["Mandatory sign-up before showing any content","Asking for notifications on first launch with no context","Asking for data you don't use yet ('Date of birth' for a news app)"],
  tip:"Count every field and prompt between install and the aha moment, and challenge each one with: 'What breaks if we ask for this later?'",go:["onboardq"]},
 {id:"ob-empty",t:"Empty states and the first-use experience",
  def:"<b>First-use empty states</b> are the screens new users see before they've added any content. They're a chance to guide the very first action.",
  o:"<p>New users often land on screens with nothing in them: no projects, no transactions, no playlists. A blank screen feels broken or confusing. A good first-use empty state explains what will appear, why it's useful and offers <b>one clear next step</b>, or gives starter content so the screen is useful straight away.</p>",
  k:["Explain what this screen is for, in one line","Offer one primary action ('Create your first budget')","Show what it will look like (an illustration or preview of the filled state)","Provide <b>starter content</b>: templates, sample data, suggestions, popular items","Use the empty state to teach a feature, in context","Different empty states have different jobs: first use, user-cleared ('Inbox zero 🎉'), no results, error or offline","Celebrate the first success (first transaction, first post) to reinforce the aha moment"],
  ex:"A design tool shows new users an empty canvas. Many leave without creating anything. Opening with 6 templates ('Instagram post', 'Presentation', 'Resume') and a 'Start blank' option increases first designs created.",
  m:["A blank screen with just a '+' icon","'No data' with no explanation or action","Using the same message for 'nothing yet', 'no results' and 'error'"],
  tip:"Audit every screen in its empty state with a brand-new test account. Product teams rarely see these screens because their own accounts are full of data.",go:["onboardq"]},
 {id:"ob-measure",t:"Measuring and testing onboarding",
  def:"<b>Measuring onboarding</b> means tracking how many new users reach value, how fast, and where they drop off, then testing with real first-time users to learn why.",
  o:"<p>Combine <b>funnel analytics</b> (what happens and where people drop off) with <b>first-time-user testing</b> (why it happens). Experienced users and team members can't test onboarding, because they already know the product.</p>",
  k:["<b>Onboarding funnel</b>: install → sign-up → setup complete → aha action → returns (D1, D7, D30)","Key metrics: activation rate, time to value, step completion and drop-off, <b>D1/D7/D30 retention</b> by sign-up cohort","Find your activation metric: which early action best predicts long-term retention? (e.g. '7 friends in 10 days')","Test with true first-time users who match the target audience, on their own devices, ideally in context","Diary studies or follow-up interviews show what happens over the first weeks","A/B test onboarding changes, but watch long-term retention too, not just completion of the onboarding itself","Qualitative signals: confusion at the first screen, skipping all the tips, 'what do I do now?'"],
  ex:"Analytics show 60% of new users drop off at 'Set up your profile'. Five first-time-user sessions reveal why: the step asks for a profile photo with no skip option, and many users don't want to add one. Making it optional fixes most of the drop-off.",
  m:["Testing onboarding with colleagues who already know the product","Optimising tour completion instead of activation and retention","Looking only at the average time, not the distribution or cohorts"],
  tip:"Recruit participants who have never used the product, and give them a goal ('Send ₹100 to a friend') rather than step-by-step instructions. You'll see the real first-run experience.",go:["onboardq"]}
]};
applyCurriculum();

/* ---------------- QUIZ ---------------- */
QUIZZES.onboardq={title:"Onboarding Lab",icon:"🚀",blurb:"Time to value, onboarding patterns, sign-up and permissions, empty states and activation metrics.",
 qs:[
  {q:"What is the main goal of onboarding?",opts:["Get new users to their first real value (the aha moment) as quickly as possible","Show users every feature","Collect as much user data as possible","Make users watch a tutorial"],a:0,x:"Onboarding is a path to first success, measured by activation and time to value."},
  {q:"Which is the best definition of 'activated' for a bill-payments app?",opts:["The user paid their first bill through the app","The user installed the app","The user saw the welcome carousel","The user opened the app twice"],a:0,x:"Activation is reaching the core value, not just signing up or viewing screens."},
  {q:"A new fitness app shows a 6-screen welcome carousel explaining each tab. Most users tap 'Skip'. What's the best change?",opts:["Remove the feature tour; get users into a first workout quickly and teach features in context when they reach them","Remove the Skip button","Add more screens with more detail","Make the carousel autoplay"],a:0,x:"Upfront tours are often skipped and forgotten. People learn by doing, with help in context."},
  {q:"A complex accounting tool needs users to complete several setup tasks. Which pattern fits best?",opts:["An onboarding checklist with 3–5 tasks and visible progress","A single 20-field form","A 12-step tooltip tour on first launch","No guidance at all"],a:0,x:"Checklists break setup into steps and use progress (goal-gradient, Zeigarnik) to motivate completion."},
  {q:"An online store makes users create an account before they can browse products. What's the recommendation?",opts:["Lazy registration: let users browse and build a cart, and ask for an account at checkout (or offer guest checkout)","Keep it, so you get more emails","Ask for more details at sign-up","Require social login only"],a:0,x:"Let people see value before asking for commitment."},
  {q:"A grocery app asks for location, notifications and contacts at first launch. What's the best practice?",opts:["Ask for each permission only when it's needed, with a short explanation of the benefit first (permission priming)","Ask for all of them at once to get it over with","Ask again every launch until users allow","Hide the 'Don't allow' option"],a:0,x:"Context and a clear reason raise allow rates. System dialogs often can't be shown again after a denial."},
  {q:"A user denied location access. Later they want to find nearby stores. What should the app do?",opts:["Explain the benefit and offer a clear way to enable it in settings, plus a manual option (enter a PIN code)","Crash or show an error","Ask the system dialog repeatedly","Block the feature with no explanation"],a:0,x:"Handle denials gracefully: offer an alternative and an easy path to change the setting."},
  {q:"A note-taking app shows new users an empty list with only a '+' icon. Best improvement?",opts:["A first-use empty state: one line on what notes do, a clear 'Create your first note' button, and optional templates","A bigger '+' icon","Show 'No data'","Leave it, users will figure it out"],a:0,x:"Empty states should explain, guide one next action and ideally offer starter content."},
  {q:"Analytics show 60% drop-off at 'Set up your profile'. What should you do next?",opts:["Run sessions with first-time users to learn why, then test a fix (e.g. make the step optional)","Delete the analytics","Add a longer explanation without investigating","Assume the users weren't serious"],a:0,x:"Analytics show where; qualitative testing shows why."},
  {q:"Who should you recruit to test an onboarding flow?",opts:["People who have never used the product and match the target audience","Your own team, because they know the product best","Power users with years of experience","Only the designers who built it"],a:0,x:"Anyone who already knows the product can't experience it as a first-time user."},
  {q:"A team celebrates that 90% of users complete the new product tour. What should they check?",opts:["Whether activation and D7/D30 retention actually improved","Nothing, 90% completion is success","Whether the tour can be longer","How many screens the tour has"],a:0,x:"Tour completion is a vanity metric. Activation and retention show real impact."},
  {q:"Which early action is the best candidate for an activation metric?",opts:["The early action that best predicts long-term retention in your data","Whatever the CEO likes","Opening the app","Viewing the settings page"],a:0,x:"Find the behaviour that correlates with users staying, then design onboarding to get people there."}
 ]};

/* ---------------- MISSION / BADGE / EXAM ---------------- */
(function(){
  MISSIONS.splice(MISSIONS.findIndex(m=>m.id==="psychq")+1,0,
   {id:"onboardq",kind:"quiz",mod:"onboardq",ch:MISSIONS.find(m=>m.id==="psychq").ch,skill:"ui",mins:6,learn:["Time to value, activation and the aha moment","Tours, coach marks, checklists and learning by doing","Sign-up, permissions, empty states and onboarding metrics"]});
  BADGES.splice(BADGES.findIndex(b=>b.id==="psych")+1,0,{id:"onboard",e:"🚀",n:"Onboarding Architect",d:"80%+ in the Onboarding Lab"});
  TIPS.push("Count the steps from install to the first real value. Every step you remove raises activation.","Ask for permissions in context, with a reason, never all at once on first launch.");
  EXAM_RECIPE.push(["quiz","onboardq",1]);
  EXAM_N=EXAM_RECIPE.reduce((a,r)=>a+r[2],0);
  MISSIONS.find(m=>m.id==="exam").learn[0]=`${EXAM_N} mixed questions across every chapter`;
})();

/* ---------------- GLOSSARY ---------------- */
if(typeof GLOSSARY!=="undefined"){
 const have=new Set(GLOSSARY.map(g=>g.t.toLowerCase()));
 [{t:"Onboarding",c:"Process",al:["user onboarding"],d:"Everything that helps a new user reach real value quickly.",s:"ob-overview"},
  {t:"Aha moment",c:"Metrics",d:"The first time a user experiences the product's core value.",s:"ob-overview"},
  {t:"Activation",c:"Metrics",al:["activation rate","activated"],d:"A new user reaching the aha moment. The activation rate is the share of new users who do.",s:"ob-overview"},
  {t:"Time to value",f:"TTV",c:"Metrics",al:["TTV"],d:"How long it takes a new user to get real value from the product.",s:"ob-overview"},
  {t:"Welcome carousel",c:"UI",d:"A few swipeable intro screens shown at first launch. Often skipped.",s:"ob-patterns"},
  {t:"Product tour",c:"UI",al:["product tours","guided tour"],d:"A sequence of highlights that walks users through the interface.",s:"ob-patterns"},
  {t:"Coach mark",c:"UI",al:["coach marks","tooltip tour"],d:"An overlay that points at a UI element and explains it.",s:"ob-patterns"},
  {t:"Onboarding checklist",c:"UI",d:"A short list of setup tasks with progress, used to guide new users.",s:"ob-patterns"},
  {t:"Interactive walkthrough",c:"UI",d:"Onboarding where users complete a real or sample task step by step.",s:"ob-patterns"},
  {t:"Progressive onboarding",c:"UI",al:["contextual onboarding"],d:"Teaching features in context, at the moment users first need them.",s:"ob-patterns"},
  {t:"Lazy registration",c:"UI",al:["guest checkout","deferred sign-up"],d:"Letting people use a product before asking them to create an account.",s:"ob-signup"},
  {t:"Permission priming",c:"UI",al:["pre-permission prompt","soft ask"],d:"Explaining why a permission is needed, in context, before showing the system dialog.",s:"ob-signup"},
  {t:"Starter content",c:"UI",al:["templates","sample data"],d:"Templates or sample data that make a new account useful immediately.",s:"ob-empty"},
  {t:"Retention",c:"Metrics",al:["D1 retention","D7 retention","D30 retention"],d:"The share of users who come back after a period (day 1, 7 or 30).",s:"ob-measure"},
  {t:"Cohort",c:"Metrics",al:["cohorts","cohort analysis"],d:"A group of users who share a starting point (e.g. signed up in the same week), compared over time.",s:"ob-measure"}
 ].forEach(g=>{ if(!have.has(g.t.toLowerCase())) GLOSSARY.push(g); });
 if(typeof _gRe!=="undefined") _gRe=null;
}

/* ---------------- DIAGRAMS ---------------- */
if(typeof DIAGRAMS!=="undefined"){
 /* 1. Time to value: heavy upfront vs value first */
 (()=>{const F={heavy:["Heavy upfront",[["Install",100],["Sign-up form",72],["5-screen tour",58],["4 permissions",44],["Profile",36],["First payment ✨",31]],"Six hurdles before any value. Each one loses people, so only 31% reach the aha moment."],
            light:["Value first",[["Install",100],["Mobile + OTP",88],["Link bank",76],["Send ₹1 to yourself ✨",68],["Profile (later)",64],["Tips in context",62]],"Users reach the aha moment at step 4 with 68% still there. Profile and tips come after the value."]};
  DIAGRAMS["ob-overview"]={t:"Time to value: every step before the aha moment loses users",hint:"Compare two onboarding flows · click a step",
   h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:620px;height:180px"><span class="floor-lbl">BAR HEIGHT = % OF NEW USERS STILL HERE (ILLUSTRATIVE)</span><div class="abrow obrow">${[0,1,2,3,4,5].map(i=>cub(86,70,0,"56,189,248",`<b class="obn"></b><small class="obp"></small>`,`data-k="${i}"`)).join("")}</div></div></div>`,
   c:()=>gb("heavy","❌ Heavy upfront",true,"data-f")+gb("light","✅ Value first",false,"data-f"),
   init(api){ let f="heavy";
     const draw=()=>{ const [n,steps,d]=F[f]; api.qa(".cub[data-k]").forEach(c=>{const [s,p]=steps[+c.dataset.k]; c.querySelector(".obn").textContent=s; c.querySelector(".obp").textContent=p+"%"; c.style.setProperty("--h",(p*1.1)+"px"); c.style.setProperty("--c",s.includes("✨")?"253,224,71":p>=60?"52,211,153":p>=40?"251,191,36":"244,63,94");});
       api.info(`${n}: ${steps.find(s=>s[0].includes("✨"))[1]}% reach the aha moment`,d+"<br><span class='sm'>✨ = the aha moment. Figures are illustrative.</span>"); };
     api.qa(".cub[data-k]").forEach(c=>c.addEventListener("click",()=>{ const [s,p]=F[f][1][+c.dataset.k], prev=+c.dataset.k?F[f][1][+c.dataset.k-1][1]:100; api.info(`${s} · ${p}% remain`,`This step loses ${prev-p} percentage points. ${s.includes("✨")?"This is the aha moment: get here as early as possible.":"Ask: can it be removed, delayed until later, or made optional?"}`); }));
     dgSeg(api,"f",v=>{f=v;draw();}); setTimeout(draw,80); }};})();

 /* 2. Pattern picker */
 (()=>{const P=[["Welcome carousel","Benefits in 3 screens; often skipped"],["Coach marks","Point at 1–3 key controls"],["Contextual tips","Appear when a feature is first used"],["Checklist","3–5 setup tasks with progress"],["Interactive walkthrough","Do a real task, guided"],["Templates & sample data","Start from something, not blank"],["Personalisation Qs","1–3 questions that change the experience"],["No onboarding","A clear, conventional UI"]];
  const S={simple:["Simple, familiar app (e.g. a calculator or notes)",[7,2],"Conventional UI needs almost no teaching. Add a contextual tip only for anything unusual."],
           complex:["Complex tool (e.g. accounting, project management)",[3,4,5],"Break setup into a checklist, let users learn by doing a real task, and start from templates."],
           creative:["Creative tool (e.g. design, video editing)",[5,4,2],"A blank canvas is intimidating: offer templates, a guided first project and tips in context."],
           personal:["Different users need different things (e.g. learning or fitness)",[6,4],"Ask 1–3 questions (goal, level) and use the answers to tailor the first session. Then guide the first task."],
           feature:["Launching a new feature to existing users",[2,1],"Announce it in context, where the feature lives, with one coach mark. Don't block the whole app."]};
  DIAGRAMS["ob-patterns"]={t:"Which onboarding pattern fits?",hint:"Pick a situation · the best patterns light up",
   h:()=>`<div class="iso" style="--base:rotateX(40deg) rotateZ(-8deg)"><div class="floor glass-flat tpick" style="grid-template-columns:repeat(4,1fr);width:580px">${P.map((p,i)=>`<button class="tcard glass" data-k="${i}"><b>${p[0]}</b><small>${p[1]}</small></button>`).join("")}</div></div>`,
   c:()=>Object.entries(S).map(([k,s],i)=>gb(k,s[0].split(" (")[0],i===0,"data-s")).join(""),
   init(api){ const pick=k=>{ const [n,ids,d]=S[k]; api.qa(".tcard").forEach(c=>{const i=+c.dataset.k,on=ids.includes(i); c.classList.toggle("top",on); c.classList.toggle("dim",!on); c.style.setProperty("--r",ids.indexOf(i));}); api.info(n+" → "+ids.map(i=>P[i][0]).join(" + "),d+"<br><span class='sm'>Whatever you choose: make it skippable, short, and findable again later.</span>"); };
     dgSeg(api,"s",pick); api.qa(".tcard").forEach(c=>c.addEventListener("click",()=>{const p=P[+c.dataset.k]; api.info(p[0],p[1]+".");})); pick("simple"); }};})();

 /* 3. Permission priming */
 DIAGRAMS["ob-signup"]={t:"Asking for permissions: at launch vs in context",hint:"Switch the approach · see the allow rate (illustrative)",tilt:false,
  h:()=>`<div class="phone obph"><div class="obscr"></div></div>`,
  c:()=>gb("launch","❌ All at launch",true,"data-a")+gb("context","✅ In context, with a reason",false,"data-a")+gb("denied","🔁 After 'Don't allow'",false,"data-a"),
  init(api){ const scr=api.q(".obscr");
   const A={launch:[`<div class="ob-bg">🛒 FreshCart<br><small>Loading…</small></div><div class="ob-sys"><b>"FreshCart" would like to use your location</b><small>No explanation, first second after opening</small><div><span>Don't allow</span><span>Allow</span></div></div>`,"❌ All at launch · about 40% allow location","No context and no benefit yet. Many users refuse, and on most phones the system dialog can't be shown again, so the decision sticks."],
            context:[`<div class="ob-bg">🛒 Stores near you</div><div class="ob-pre"><span style="font-size:26px">📍</span><b>Find stores that deliver to you in 20 minutes</b><small>We use your location only while you're using the app.</small><div><span>Not now</span><span class="pri">Continue</span></div></div>`,"✅ In context, with a reason · about 80% allow","Asked when the user taps 'Stores near me', with a clear benefit. 'Not now' keeps the system dialog unused, so you can ask again later."],
            denied:[`<div class="ob-bg">🛒 Stores near you</div><div class="ob-pre"><span style="font-size:26px">📍</span><b>Location is off</b><small>Turn it on in Settings, or enter your PIN code.</small><input placeholder="PIN code e.g. 560001" aria-label="PIN code"><div><span>Enter PIN</span><span class="pri">Open Settings</span></div></div>`,"🔁 Handling 'Don't allow' gracefully","Offer a manual alternative (PIN code) and a clear path to Settings. Never block the feature or nag on every launch."]};
   dgSeg(api,"a",k=>{ const [h,t,b]=A[k]; scr.innerHTML=h; api.info(t,b+"<br><span class='sm'>Allow rates are illustrative.</span>"); });
   const [h,t,b]=A.launch; scr.innerHTML=h; api.info(t,b+"<br><span class='sm'>Allow rates are illustrative.</span>"); }};

 /* 4. Empty-state variants */
 DIAGRAMS["ob-empty"]={t:"First-use empty states: from blank to helpful",hint:"Step through the four versions",tilt:false,
  h:()=>`<div class="obemp glass-flat"><div class="obe-h">📒 My budgets</div><div class="obe-b"></div></div>`,
  c:()=>gb("blank","1 · Blank",true,"data-e")+gb("msg","2 · Message only",false,"data-e")+gb("cta","3 · Message + action",false,"data-e")+gb("starter","4 · Starter content",false,"data-e"),
  init(api){ const b=api.q(".obe-b");
   const E={blank:[`<div class="obe-plus">+</div>`,"❌ Blank","Feels broken or confusing. What goes here? What does + do?"],
            msg:[`<div class="obe-msg">No data</div>`,"⚠️ Message only","Tells users nothing useful: why is it empty and what should they do?"],
            cta:[`<div class="obe-msg"><span style="font-size:28px">💰</span><b>Plan where your money goes</b><small>Create a budget and we'll track your spending against it.</small><span class="mbtn">Create your first budget</span></div>`,"✅ Message + one action","Explains the value in one line and offers one clear next step."],
            starter:[`<div class="obe-msg"><b>Start with a template</b><div class="obe-tpl"><span>🏠 Monthly household</span><span>🎓 Student</span><span>✈️ Trip</span></div><small>or <u>start from scratch</u></small></div>`,"✅✅ Starter content","Templates make the screen useful immediately and show what a filled budget looks like."]};
   dgSeg(api,"e",k=>{ const [h,t,d]=E[k]; b.innerHTML=h; api.info(t,d); }); const [h,t,d]=E.blank; b.innerHTML=h; api.info(t,d); }};

 /* 5. Activation funnel with fixes */
 (()=>{const ST=["Installed","Signed up","Setup done","Aha action","Active on day 7"];
  const FX={delay:["Lazy registration (try first)",[0,10,4,3,2]],cut:["Cut setup to 2 fields",[0,0,12,6,3]],check:["Add a 3-task checklist",[0,0,3,8,5]],perm:["Ask permissions in context",[0,0,6,4,2]]};
  const BASE=[100,62,40,28,18];
  DIAGRAMS["ob-measure"]={t:"The activation funnel: where new users drop off",hint:"Turn fixes on and off · click a step",
   h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:600px;height:180px"><span class="floor-lbl">BAR HEIGHT = % OF INSTALLS (ILLUSTRATIVE)</span><div class="abrow">${ST.map((s,i)=>cub(96,72,0,"167,139,250",`<b>${s}</b><small class="fv"></small>`,`data-k="${i}"`)).join("")}</div></div></div>`,
   c:()=>Object.entries(FX).map(([k,f])=>`<button class="gbtn" data-fx="${k}">${f[0]}</button>`).join(""),
   init(api){ const on=new Set();
     const vals=()=>{ const v=[...BASE]; on.forEach(k=>FX[k][1].forEach((d,i)=>{ v[i]+=d; })); for(let i=1;i<v.length;i++) v[i]=Math.min(v[i],v[i-1]); return v; };
     const draw=()=>{ const v=vals(); api.qa(".cub[data-k]").forEach(c=>{const i=+c.dataset.k; c.style.setProperty("--h",(v[i]*1.2)+"px"); c.querySelector(".fv").textContent=v[i]+"%"; c.style.setProperty("--c",i===3?"253,224,71":i===4?"52,211,153":"167,139,250");});
       api.info(`Activation ${v[3]}% · day-7 active ${v[4]}%`,on.size?`Fixes on: ${[...on].map(k=>FX[k][0]).join(", ")}. Confirm each change with an A/B test, and judge it by activation and retention, not by onboarding completion.`:"Baseline. The biggest drop is between installing and signing up, then during setup. Turn on fixes to see the effect (illustrative)."); };
     api.qa("[data-fx]").forEach(b=>b.addEventListener("click",()=>{ const k=b.dataset.fx; on.has(k)?on.delete(k):on.add(k); b.classList.toggle("on",on.has(k)); draw(); }));
     api.qa(".cub[data-k]").forEach(c=>c.addEventListener("click",()=>{ const i=+c.dataset.k,v=vals(); api.info(`${ST[i]}: ${v[i]}%`,i?`${v[i-1]-v[i]} points lost since '${ST[i-1]}'. Run first-time-user sessions to find out why.`:"Everyone who installed the app."); }));
     setTimeout(draw,80); }};})();
}
