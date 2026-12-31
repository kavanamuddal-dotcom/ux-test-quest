/* =====================================================================
   Practitioner-level content (aimed at ~3 years of UX testing experience)
   ===================================================================== */

const HICON = {H1:"📡",H2:"🌍",H3:"↩️",H4:"📐",H5:"🛡️",H6:"👁️",H7:"⚡",H8:"✨",H9:"🩹",H10:"📖",
  A1:"🖼️",A2:"🌓",A3:"🎨",A4:"🏷️",A5:"⌨️",A6:"🎯",A7:"🔗",A8:"🔊",A9:"⏱️",A10:"👆",
  A11:"🙈",A12:"🖐️",A13:"🔐",A14:"📋",A15:"📢",A16:"❗"};

/* WCAG 2.2 additions */
Object.assign(A11Y,{
  A11:{n:"Focus obscured (2.4.11)",d:"When an element receives focus it must not be entirely hidden by author content such as sticky headers, footers or cookie banners."},
  A12:{n:"Dragging movements (2.5.7)",d:"Any function that uses dragging must also work with a single pointer without dragging (e.g. tap/click, +/- buttons)."},
  A13:{n:"Accessible authentication (3.3.8)",d:"No cognitive function test (memorising, transcribing, puzzles) to log in unless an alternative or assistance exists — e.g. allow paste and password managers."},
  A14:{n:"Redundant entry (3.3.7)",d:"Information already entered in the same process must be auto-populated or available to select, not typed again."},
  A15:{n:"Status messages not announced (4.1.3)",d:"Status updates (e.g. 'Promo applied', '3 results') must be exposed to assistive tech via roles/live regions without moving focus."},
  A16:{n:"Error not identified in text (3.3.1)",d:"When an input error is detected, the item in error is identified and the error is described to the user in text."}
});

/* Advanced hunt levels. `alt` lists defensible alternative classifications that also score. */
HUNTS.heur.levels.push(
 {name:"OpsDesk Admin Console", pro:true,
  brief:"Enterprise B2B console used 6+ hours a day by support leads. Subtle issues only. Several could be argued under more than one heuristic, and defensible alternatives also score.",
  html:`<div class="mk" style="max-width:560px"><div class="mk-top" style="background:#1f2937;color:#fff"><b>OpsDesk</b><span style="font-size:12px">Tickets · Admin</span></div>
<div class="mk-body" style="gap:8px">
 <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
   <span class="mk-chip" style="background:#e0e7ff;color:#3730a3">Status: Open ✕</span>
   <span class="mk-chip" style="background:#e0e7ff;color:#3730a3">Priority: P1 ✕</span>
   <span data-hs="f" class="mk-small" style="margin-left:auto">ⓘ Filters reset when you open a ticket</span>
 </div>
 <div data-hs="sel" style="display:flex;justify-content:space-between;align-items:center;background:#fef2f2;border:1px solid #fecaca;border-radius:6px;padding:6px 8px;font-size:12px">
   <span>☑ Header checkbox selected</span><span class="mk-btn" style="background:#dc2626;padding:5px 10px;font-size:12px">Delete selected (248)</span>
 </div>
 <div style="font-size:12px;border:1px solid #e5e7eb;border-radius:6px;overflow:hidden">
  <div style="display:grid;grid-template-columns:22px 1fr 70px 80px 24px;gap:6px;padding:6px 8px;background:#f9fafb;font-weight:700;color:#555"><span>☑</span><span>Subject</span><span>Health</span><span data-hs="dt">Updated</span><span></span></div>
  <div style="display:grid;grid-template-columns:22px 1fr 70px 80px 24px;gap:6px;padding:6px 8px;border-top:1px solid #eee"><span>☑</span><span>Refund not received</span><span data-hs="c"><span style="color:#eab308">●</span> Pending</span><span>03/04/2026</span><span data-hs="k" style="color:#888">⋯</span></div>
  <div style="display:grid;grid-template-columns:22px 1fr 70px 80px 24px;gap:6px;padding:6px 8px;border-top:1px solid #eee"><span>☑</span><span>Login loop on SSO</span><span><span style="color:#eab308">●</span> Degraded</span><span>04/03/2026</span><span style="color:#888">⋯</span></div>
  <div style="display:grid;grid-template-columns:22px 1fr 70px 80px 24px;gap:6px;padding:6px 8px;border-top:1px solid #eee"><span>☑</span><span>Invoice PDF blank</span><span><span style="color:#22c55e">●</span> Healthy</span><span>12/01/2026</span><span style="color:#888">⋯</span></div>
  <div style="padding:5px 8px;border-top:1px solid #eee;color:#888;font-size:11px">Showing 1–25 of 248</div>
 </div>
 <div data-hs="to" style="background:#111827;color:#fff;font-size:12px;padding:8px 10px;border-radius:6px">Session expired after 15 min idle. Unsaved changes were discarded.</div>
 <div data-hs="e" style="text-align:center;color:#9ca3af;font-size:12px;padding:6px;border:1px dashed #e5e7eb;border-radius:6px">Assigned to me: No data</div>
</div></div>`,
  issues:{
   sel:{a:"H5",alt:["H1"],t:"Bulk delete silently spans all pages",x:"Only 25 rows are visible but the header checkbox selected all 248 across pages, and Delete runs with no confirmation. Fix: Gmail-style 'All 25 on this page are selected — select all 248?' plus a confirmation step or undo."},
   f:{a:"H6",alt:["H3"],t:"Filters lost when drilling into a record",x:"Leads triage dozens of tickets an hour; rebuilding filters relies on memory and wastes time. Fix: persist filter state in the URL/session and keep it when returning from a record."},
   dt:{a:"H4",alt:["H2"],t:"Ambiguous locale date format",x:"In a global team, 03/04/2026 can be 3 April or 4 March. Fix: unambiguous format (3 Apr 2026) or relative time with an absolute tooltip, respecting the user's locale."},
   c:{a:"H4",t:"Same colour, different meanings",x:"Yellow means 'Pending' (a workflow state) in one row and 'Degraded' (system health) in the next. Fix: one semantic colour system, with different encodings for state vs health."},
   k:{a:"H7",t:"No accelerators for expert users",x:"Every action is hidden behind a ⋯ menu: no keyboard shortcuts, inline actions or bulk edit for people working 6+ hours a day. Fix: shortcuts (J/K, E to assign), inline quick actions and saved views."},
   to:{a:"H5",alt:["H1"],t:"Silent timeout discards work",x:"There was no warning before expiry, and the data was lost. Fix: a warning with 'Stay signed in', plus auto-saved drafts that are restored after re-authenticating."},
   e:{a:"H9",alt:["H1"],t:"Empty state that doesn't explain itself",x:"'No data' doesn't say that the active P1 filter excludes everything. Fix: 'No P1 tickets assigned to you — clear Priority filter' with a one-click action."}
  }}
);
HUNTS.a11y.levels.push(
 {name:"GreenCart Payment (WCAG 2.2)", pro:true,
  brief:"A checkout payment step being audited against the WCAG 2.2 AA criteria added in 2023. Find all 6 failures. Code hints are shown in grey, as you'd see them in DevTools.",
  html:`<div class="mk" style="max-width:500px"><div class="mk-top" style="background:#0f766e;color:#fff"><b>GreenCart</b><span style="font-size:12px">Step 3 of 4 · Payment</span></div>
<div class="mk-body" style="padding-bottom:64px">
 <div class="mk-lbl">Card number</div>
 <div data-hs="er" class="mk-in" style="color:#222;border:2px solid #dc2626">4111 1111 1111 11</div>
 <div class="mk-lbl">Billing address</div>
 <div data-hs="re" class="mk-in">Street address (re-enter, must match shipping)</div>
 <div class="mk-lbl">Delivery window</div>
 <div data-hs="dr" style="padding:6px 0">
  <div style="position:relative;height:6px;background:#d1fae5;border-radius:99px;margin:10px 6px"><div style="position:absolute;left:30%;width:28%;top:0;bottom:0;background:#0f766e;border-radius:99px"></div>
   <div style="position:absolute;left:30%;top:-7px;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid #0f766e;margin-left:-10px"></div>
   <div style="position:absolute;left:58%;top:-7px;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid #0f766e;margin-left:-10px"></div></div>
  <div class="mk-small" style="display:flex;justify-content:space-between"><span>8 am</span><span>drag handles to set range</span><span>8 pm</span></div>
 </div>
 <div class="mk-lbl">One-time password</div>
 <div data-hs="au" class="mk-in" style="color:#222">• • • • • •<span class="mk-small" style="float:right">onpaste="return false"</span></div>
 <div data-hs="st" style="display:flex;gap:8px;align-items:center;font-size:13px">Promo SAVE10 <span style="color:#0f766e;font-weight:700">✓ Applied −₹124</span><span class="mk-small">(text swapped, no live region)</span></div>
 <div style="position:relative">
  <span class="mk-btn" style="background:#0f766e;display:block;outline:3px solid #f59e0b;outline-offset:2px">Pay ₹1,116</span>
 </div>
 <div data-hs="fo" style="position:absolute;left:0;right:0;bottom:0;background:#111;color:#fff;font-size:12px;padding:12px 14px;border-radius:0 0 12px 12px;display:flex;justify-content:space-between;align-items:center;z-index:2">🍪 We use cookies to improve your experience. <span style="background:#fff;color:#111;padding:4px 10px;border-radius:4px;font-weight:700">Accept</span></div>
</div></div>`,
  issues:{
   er:{a:"A16",alt:["A3"],t:"Error shown only as a red border",x:"The invalid card number is flagged only by a red border, with no text that describes it. Fix: 'Card number must be 16 digits' tied to the field via aria-describedby, and set aria-invalid."},
   re:{a:"A14",t:"Billing address must be retyped",x:"The address was entered at the shipping step. Fix: a 'Same as shipping address' option or pre-filled values."},
   dr:{a:"A12",t:"Range slider is drag-only",x:"Users with tremors or switch devices can't drag. Fix: tappable time slots, select menus or +/− steppers as a single-pointer alternative."},
   au:{a:"A13",t:"OTP field blocks paste",x:"Blocking paste forces transcription from another device, which is a cognitive-function test. Fix: allow paste and autocomplete='one-time-code'."},
   st:{a:"A15",t:"Promo confirmation not announced",x:"Screen readers don't hear the change. Fix: render the message in a role='status' (polite live region)."},
   fo:{a:"A11",t:"Sticky banner hides the focused button",x:"Tabbing to 'Pay' puts focus under the fixed cookie banner (see the amber ring). Fix: scroll-padding, a non-overlapping banner, or dismissing the banner first."}
  }}
);

/* ---------------- QUIZZES ---------------- */
const QUIZZES = {
 studio:{title:"Study Design Studio",icon:"🧪",blurb:"Choose the right study design, sample and trade-offs when stakeholders push back.",
  qs:[
   {q:"The PM wants to 'prove' the redesign is better by testing it with 5 users and showing the success rate to execs.",opts:["Explain that 5 users suits formative discovery; a summative comparison needs a baseline, larger samples (≈20+ per design or within-subjects) and confidence intervals","Run 5 users and present the success %; it's the industry standard","Run an A/B test with 5 users per variant","Give 5 users a SUS survey and compare the result to 68"],a:0,x:"Nielsen's '5 users' is about <b>finding problems</b>, not measuring. Claims like 'better than' need a comparison, enough power, and intervals. Reframe the question before you run the study."},
   {q:"Two competing IA proposals, no UI yet. Leadership wants a confident answer on which is more findable.",opts:["Between-subjects tree test, ~50+ participants per tree; compare success, directness and time","Open card sort with 15 participants","First-click test on hi-fi mockups of each","Moderated sessions with 5 users per IA"],a:0,x:"Tree testing isolates the hierarchy from visuals. To compare two trees statistically you need larger unmoderated samples; directness (no backtracking) is a key secondary metric."},
   {q:"An unmoderated test reports 92% success, but recordings show many participants speeding through and guessing.",opts:["Add quality controls (minimum task time, attention checks, validation questions) and exclude low-quality sessions using pre-documented criteria","Report 92%: the data is the data","Switch the study to a survey","Just raise the incentive"],a:0,x:"Panel fraud and speeders are common in unmoderated studies. Define exclusion rules up front (not after seeing results) and report how many sessions were excluded."},
   {q:"Stakeholders want a survey asking users 'Which features should we build next?'",opts:["Reframe: people predict their future behaviour poorly. Use interviews/observation to find needs, then quantify with prioritisation methods (Kano, MaxDiff)","Ship the survey with a list of 30 features to rate 1–5","Run an NPS survey instead","Do a 5-second test"],a:0,x:"Self-reported feature wish lists are unreliable and tend to rate everything 'important'. MaxDiff forces trade-offs, and Kano separates must-haves from delighters."},
   {q:"You're running a within-subjects comparison of two checkout flows. What's essential?",opts:["Counterbalance the order (e.g. half see A first) to control learning and order effects","Always show the new design first","Use different tasks for each design","Run A and B on different days"],a:0,x:"In within-subjects designs, experience with the first design carries over. Counterbalancing (or Latin squares for >2 conditions) spreads that bias evenly."},
   {q:"Your B2B product has ~40 enterprise admins worldwide. You need feedback on a complex configuration workflow.",opts:["5–8 moderated remote sessions with real admins recruited via CSMs, triangulated with product analytics/logs","Unmoderated test on a general consumer panel","A/B test the workflow","Survey 1,000 panel participants"],a:0,x:"With small specialist populations, representativeness beats volume. General panels can't do expert tasks. Watch out for CSMs only nominating happy power users."},
   {q:"In a 3-week diary study, participation drops sharply after week 1.",opts:["Lighter, prompted entries (short structured prompts, reminders), mid-study check-ins and staged incentives","Extend the study to 6 weeks","Remove incentives until the end","Ask for longer, more detailed entries"],a:0,x:"Diary fatigue is the #1 failure mode. Make entries effortless, keep contact personal, and tie incentives to milestones."},
   {q:"You need a short, in-product perceived-usability measure to track across releases.",opts:["UMUX-Lite (2 items), which correlates strongly with SUS","NPS","Full SUS after every click","A single 'Were you happy?' emoji rating"],a:0,x:"UMUX-Lite is a validated 2-item measure that can be mapped onto a SUS-equivalent scale. NPS measures loyalty, not usability."},
   {q:"You need a reasonably precise completion rate for a benchmark, not just a list of problems. What does that mean for the sample?",opts:["You need many more participants (often around 100 or more), not 5–8","5 users is always enough","2 users is enough","Sample size doesn't matter for benchmarks"],a:0,x:"Discovery tests find problems with small samples; measuring precisely needs far bigger ones. Precision gets expensive fast."},
   {q:"Analytics: 40% drop-off at step 3. Your 6 lab sessions found no problems at step 3.",opts:["Segment the analytics (device, browser, traffic source, error logs) — lab participants may not reflect real context, data or environments","Trust the lab: there's no problem","Trust analytics and redesign step 3 from scratch","Run 6 more lab sessions with the same script"],a:0,x:"Triangulate. Real users may hit a bug on a specific browser, or lack information the lab scenario supplied (e.g. a tax ID). Let the quant point to <i>where</i> to look and the qual explain <i>why</i>."},
   {q:"In a concept test, 9 of 10 participants say 'I'd definitely use this'.",opts:["Treat stated intent sceptically; look for behavioural evidence (past behaviour, fake-door tests, commitment like joining a waitlist)","Greenlight: 90% intent is excellent","Report it as a 90% adoption forecast","Increase to 100 participants asking the same question"],a:0,x:"Social desirability and hypothetical bias inflate stated intent. Behaviour (or commitment that costs something) is far more predictive."}
  ]},
 critique:{title:"Plan Critique",icon:"📝",blurb:"Review test plans, tasks, screeners and findings written by others. Spot the biggest flaw.",
  qs:[
   {q:"What's the main flaw in this task?",ctx:"<i>Task 2:</i> \"Use the <b>Smart Filters</b> panel to find a blue dress under ₹2,000.\"",opts:["It names the UI feature, which leads participants and tests label-matching instead of findability","The price is too specific","It should say 'please'","It's too short"],a:0,x:"Better: \"You're going to a wedding next month and want a blue dress, budget around ₹2,000. Find one you'd consider.\" Describe the goal, never the UI."},
   {q:"What's wrong with this screener question?",ctx:"\"Do you love shopping online? ○ Yes ○ No\"",opts:["It's leading and binary, so it telegraphs the 'right' answer; ask about behaviour frequency with balanced options","It should be a free-text field","It's fine","It should be the last question"],a:0,x:"Better: \"In the last 3 months, how often did you buy something online?\" with ranges plus distractors. Screen on behaviour, and hide which answer qualifies."},
   {q:"Biggest problem with this plan section?",ctx:"<b>Goal:</b> Get feedback on the new app.<br><b>Method:</b> Usability test.",opts:["No research questions or decisions the study will inform, so success can't be defined or tasks prioritised","The method should be a survey","'App' should be capitalised","It's too detailed"],a:0,x:"Start from decisions: \"Can first-time users set up a recurring payment without help? Which of two onboarding flows reduces setup errors?\" Research questions drive tasks, metrics and sample."},
   {q:"What's wrong here for a consumer banking app?",ctx:"<b>Participants:</b> 6 colleagues from our sales team (quick to schedule).",opts:["Not representative: insiders know the product and terminology and have incentives to be polite","6 is too many","Sales people are too busy","Nothing, convenience sampling is fine"],a:0,x:"Internal participants can be fine for a pilot, never for findings. Recruit from the actual target segments."},
   {q:"Critique this post-task question:",ctx:"\"On a scale of 1–5, how easy and fast was it to complete the task?\"",opts:["It's double-barrelled: ease and speed are different constructs","The scale should be 1–10","It should be open-ended only","It's perfect"],a:0,x:"Ask one thing per question. The Single Ease Question (SEQ, 7-point) is a validated alternative: \"Overall, how difficult or easy was the task to complete?\""},
   {q:"What's the methodological problem?",ctx:"<b>Metrics:</b> We'll benchmark time-on-task using our moderated concurrent think-aloud sessions.",opts:["Concurrent think-aloud slows participants and moderator probes interrupt them, so time-on-task is invalid","Time should be measured in minutes","You need eye tracking","Think-aloud is outdated"],a:0,x:"Separate the two goals: use think-aloud for formative insight, and silent unmoderated (or retrospective think-aloud) sessions for timing benchmarks."},
   {q:"How would you improve this finding?",ctx:"<b>Finding 4:</b> Users hated the checkout.",opts:["Make it observable and evidenced: what happened, how many, impact, severity, quote/clip, and a recommendation","Add more emphasis: 'really hated'","Remove it","Move it to the appendix"],a:0,x:"Better: \"5 of 8 didn't notice the promo field until after paying (2 contacted support). Severity 3. Clip 04:12. Recommendation: move the promo field above the total.\""},
   {q:"What's wrong with this survey item?",ctx:"\"How satisfied are you with our fast and reliable support?\"",opts:["It presupposes the support is fast and reliable (leading/loaded) and bundles two attributes","It's too short","Satisfaction can't be measured","It should be a yes/no question"],a:0,x:"Neutral wording, one construct: \"How satisfied or dissatisfied are you with the speed of our support?\""},
   {q:"What's the flaw in this comparative study?",ctx:"All 12 participants try Design A first, then Design B. Result: B was 30% faster.",opts:["Order effect: participants learned the tasks on A, so B benefits; counterbalance","12 is too few to run anything","B should always go first","Nothing — 30% is a lot"],a:0,x:"Without counterbalancing, practice effects are confounded with design. Half should see B first."},
   {q:"What's the problem with this interview question?",ctx:"\"Would you pay ₹499/month for this?\"",opts:["Hypothetical willingness-to-pay is unreliable; use behavioural or structured pricing methods (Van Westendorp, conjoint, fake door)","₹499 is too expensive","It should be ₹500","Never discuss price"],a:0,x:"People overstate what they'd pay when nothing is at stake. Probe current spend and alternatives, and use pricing research methods."}
  ]},
 facil:{title:"Facilitation Under Pressure",icon:"🎙️",blurb:"Handle messy real-world sessions: ethics, stakeholders, accessibility, broken prototypes.",
  qs:[
   {q:"Remote session: the participant accidentally shares their screen showing their personal banking app with account details.",opts:["Ask them to stop sharing or close it, pause the recording, and redact/delete that segment per your data policy","Keep recording, since they consented to recording","Ignore it and carry on","Take a screenshot for the report to show context"],a:0,x:"Consent covers the study, not incidental PII. Minimise what you capture, and know your redaction process before the session."},
   {q:"Your participant uses a screen reader. The prototype is a Figma click-through that isn't screen-reader accessible.",opts:["Acknowledge it, pay the full incentive, and pivot to a valuable alternative (their current workflow, or the coded build); fix the setup for future sessions","Ask them to try anyway","Have them use the mouse","End the session without paying"],a:0,x:"Figma prototypes are largely invisible to assistive tech. Plan accessible stimuli (coded prototypes) when recruiting disabled participants. Their time is never wasted on your logistics failure."},
   {q:"The Head of Product (observing) messages you: \"Ask them: don't you think the new dashboard is much clearer?\"",opts:["Rephrase neutrally: 'How does this compare to what you use today?', then discuss leading questions in the debrief","Ask it word-for-word, since they're senior","Ignore the message completely","Stop the session to argue"],a:0,x:"You own the integrity of the session. Capture the intent behind the question, ask it neutrally, and use the debrief to coach stakeholders."},
   {q:"Five minutes in, it's clear the participant doesn't match the screener (never used invoicing software; the screener required weekly use).",opts:["Politely shorten or end the session, pay the incentive, exclude the data and flag it to the recruiter","Continue and include their data","Coach them through what invoicing is","Refuse to pay"],a:0,x:"Mis-recruits contaminate findings. Always pay, since it's not their fault, and give the vendor feedback (screener loopholes, professional testers)."},
   {q:"After failing a task the participant asks: \"How was I supposed to do that?\" Two more tasks remain.",opts:["Defer: 'Great question, let's come back to it at the end', so the answer doesn't influence later tasks","Show them immediately","Say 'it's obvious, the button's right there'","Skip the remaining tasks"],a:0,x:"Explaining mid-session teaches the interface and biases later tasks. Close the loop at the end so they leave feeling good."},
   {q:"The participant becomes visibly upset while describing a recent medical diagnosis (health-app study).",opts:["Pause, acknowledge their feelings, offer a break or to skip the topic, and remind them they can stop at any time and still be paid","Move quickly to the next task","Probe deeper since it's rich data","End the session abruptly"],a:0,x:"Participant wellbeing outranks data. Sensitive-topic studies need a distress protocol planned in advance."},
   {q:"Mid-task the prototype hits a dead link (not built yet).",opts:["Say it's a prototype limitation, not them; describe what would happen or move them past it; note it and continue","Let them struggle to see what they do","End the session","Blame the designer in front of the participant"],a:0,x:"Plan 'happy paths' and know the prototype's limits. Keep the participant confident and keep the data clean: a prototype dead end isn't a usability finding."},
   {q:"\"What do most people usually do here?\"",opts:["\"I'm most interested in what you'd do, there's no right answer.\"","\"Most people click Settings.\"","\"Nobody gets this one.\"","\"I'm not allowed to say.\" (awkwardly)"],a:0,x:"Redirect warmly, without leading or making them feel judged."},
   {q:"Debrief: the team wants to fix every comment any participant made, including one person's dislike of the font.",opts:["Synthesise across sessions: weigh frequency, severity and evidence; separate observed behaviour from opinion; flag single-instance issues as low confidence","Fix everything mentioned","Only fix what the PM likes","Ignore anything mentioned by fewer than all participants"],a:0,x:"Your value is synthesis. Affinity-map observations, rate severity, and connect findings to the research questions."},
   {q:"Participant says: \"This is great, really easy!\" They needed three hints and took 9 minutes.",opts:["Record both, and weight observed behaviour and metrics over the self-report; it's a known gap between performance and preference","Mark the task as easy","Delete the hint data","Ask 'Are you sure?'"],a:0,x:"Post-task ratings are inflated by politeness and by the relief of finishing. Report performance and perception separately."}
  ]},
 triage:{title:"Severity Triage",icon:"🚦",blurb:"Rate findings on Nielsen's 0–4 scale weighing frequency, impact, persistence and business risk.",type:"scale",
  qs:[
   {q:"8 of 8 mobile participants couldn't pay: the 'Pay' button sits behind a cookie banner that can't be dismissed.",a:4,x:"Catastrophe: blocks the core revenue task for everyone. Fix before release."},
   {q:"Only 1 of 8 participants hit it, but they entered a medication dose 10× too high without noticing (unit switches mg↔g silently).",a:4,x:"Low frequency doesn't mean low severity. Impact is patient harm, and the error is undetectable. Catastrophic."},
   {q:"3 of 8 users hesitated at the ambiguous label 'Process', but all figured it out within 10 seconds.",a:2,x:"Minor: some friction, quick recovery, low impact."},
   {q:"Password rules appear only after a failed attempt. 6 of 8 failed at least once and 2 abandoned sign-up.",a:3,x:"Major: frequent, and it causes abandonment at acquisition. High priority."},
   {q:"One participant mentioned they personally prefer dark mode. All tasks completed easily.",a:0,x:"A preference, not a usability problem. Log it as a feature idea if it recurs."},
   {q:"The export silently uses the wrong date range. Users don't notice and send incorrect reports to clients.",a:4,x:"Catastrophe: silent data corruption with external consequences."},
   {q:"All 8 skip the 5-screen onboarding carousel; it has no effect on task completion.",a:1,x:"Cosmetic/low: wasted effort, but no impact on success. Worth simplifying."},
   {q:"Power users (2 of 8) couldn't find bulk edit and made 40 edits one by one, taking 12 minutes extra.",a:3,x:"Major for a key segment: low frequency in the sample but high, recurring cost every day for your highest-value users."},
   {q:"Search returns nothing for plurals ('shoes'). 5 of 8 retried with other terms; all eventually succeeded.",a:3,x:"Major: very frequent and persistent, though recoverable. (2 gets partial credit.)"},
   {q:"Inconsistent capitalisation across menu items ('My account' vs 'Order History').",a:1,x:"Cosmetic: polish and consistency, no task impact."}
  ]},
 stats:{title:"Stats Lab",icon:"📊",blurb:"Reading metrics honestly: small samples, likely ranges, task times, SUS and A/B pitfalls. No calculations.",
  qs:[
   {type:"mc",q:"8 of 10 participants completed the task. How should you report it?",opts:["'8 of 10 completed', noting that with so few people the true rate could be anywhere from about half to almost all users","'80% of users can complete it'","'Almost everyone can do it'","Don't report it; the sample is too small"],a:0,x:"Small samples give a wide likely range. Report the raw numbers and the uncertainty, not a confident percentage."},
   {type:"mc",q:"What happens to the likely range of a result when you test more participants?",opts:["It gets narrower, so the result is more certain","It gets wider","It stays the same","It disappears completely"],a:0,x:"More data means less uncertainty. That's why benchmarks need many more people than discovery tests."},
   {type:"mc",q:"Task times from 8 users: most took 30–50 s, one took 4 minutes. Which figure best describes the typical time?",opts:["The median (middle value), because one very slow person distorts the average","The simple average","The fastest time","The slowest time"],a:0,x:"Task times are uneven. A few slow participants pull the average up, so the median is the better 'typical' figure."},
   {type:"mc",q:"A colleague checks the A/B dashboard daily and stops as soon as it shows a 'winner'.",opts:["Peeking like this produces false wins; decide the test length in advance","Fine, it saves time","Fine if they check only once a day","Only a problem with fewer than 1,000 users"],a:0,x:"Checking repeatedly and stopping early makes random ups and downs look like real wins."},
   {type:"mc",q:"An A/B test set up as 50/50 shows 52,400 vs 47,600 users. What do you do?",opts:["Suspect sample ratio mismatch (SRM): investigate the assignment or tracking before trusting any result","Ignore it and read the results","It's normal at this scale","Pick the variant with more users"],a:0,x:"With this much traffic, a split that uneven signals a bug (redirects, bot filtering, a crash in one version)."},
   {type:"mc",q:"Version A scores SUS 72 and B scores 68, with 12 people each, and their likely ranges overlap heavily. What do you report?",opts:["The difference isn't proven; call it inconclusive or gather more data","A is better, ship A","B is below average, kill B","SUS can't compare versions"],a:0,x:"Don't over-claim. Heavily overlapping ranges mean the difference could be noise."},
   {type:"mc",q:"What does a SUS score of 80 mean?",opts:["Excellent perceived usability, better than about 90% of products","80% of users found it usable","80% of tasks were completed","A below-average score"],a:0,x:"SUS is a 0–100 score, not a percentage. About 68 is average; about 80 is excellent."},
   {type:"mc",q:"What is SUS?",opts:["A standard 10-question survey of perceived usability, scored 0–100","A task completion rate","An eye-tracking measure","A type of A/B test"],a:0,x:"The System Usability Scale measures how usable people feel a product is."},
   {type:"mc",q:"Why might 5 users miss a problem that affects only 1 in 10 people?",opts:["Rare problems often don't show up in small samples; you need more users or targeted recruiting","5 users always find every problem","Rare problems don't matter","The problem must be fake"],a:0,x:"'5 users' works for common problems. Rare but serious ones need bigger samples or the right participants."},
   {type:"mc",q:"Version B converted slightly better than A. How should you report it?",opts:["Say how big the difference is, how certain it is, and whether you mean percentage points or a change relative to A","Just say 'B is 15% better'","Say B won, without numbers","Report only the version names"],a:0,x:"Be clear about the size of the difference and its certainty, and say which kind of difference you mean."},
   {type:"mc",q:"Which is the best set of core usability metrics for a test?",opts:["Task success, time on task, errors and a satisfaction rating (e.g. SEQ or SUS)","Page views and downloads","Clicks on the logo","Social media likes"],a:0,x:"These cover effectiveness, efficiency and satisfaction, the three parts of usability."},
   {type:"mc",q:"Who should do the statistical calculations in a UX study?",opts:["A reliable tool or calculator (or a data colleague); your job is choosing the right measure and explaining it clearly","Always calculate by hand","Nobody; skip the numbers","The participants"],a:0,x:"Tools handle the maths. The UX skill is picking the right measure and communicating uncertainty honestly."}
  ]}
};
const SEV_DESC=["Not a usability problem.","Cosmetic: fix if time allows.","Minor: low priority.","Major: high priority.","Catastrophe: fix before release."];

/* ---------------- OBSERVATION SESSIONS ---------------- */
const SESSIONS = {
 s1:{title:"Observation Room: MediBook",participant:{name:"Ravi",age:34,face:"👨🏽‍💼",bio:"Accountant. Books appointments for his parents about once a month. Confident with apps."},
  task:"Book an appointment with Dr. Anita Rao (cardiology) for next Tuesday morning.",
  html:`<div class="mk mk-phone" style="max-width:320px">
 <div class="mk-top" style="background:#2563eb;color:#fff"><b>✚ MediBook</b><span style="font-size:12px">9:41</span></div>
 <div class="mk-body" style="min-height:440px;background:#f7f9fc">
  <section data-scr="home">
   <div class="mk-in" data-el="search" style="color:#222"><span style="color:#999">🔍 Search doctors</span></div>
   <div data-el="res" style="margin-top:10px;display:flex;flex-direction:column;gap:8px"></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
    <div class="mk-tile">❤️ Cardiology</div><div class="mk-tile">🦴 Orthopedics</div><div class="mk-tile">🧠 Neurology</div><div class="mk-tile">👶 Pediatrics</div></div>
  </section>
  <section data-scr="slots" hidden>
   <div style="display:flex;gap:10px;align-items:center"><div style="font-size:36px">👩🏽‍⚕️</div><div><b>Dr. Anita Rao</b><div class="mk-small">Cardiologist · 12 yrs · ⭐ 4.8</div></div></div>
   <div class="mk-lbl" style="margin-top:14px">Choose a date</div>
   <div class="mk-cal" data-el="cal">
    <div style="background:#e5e5e5">Mon<br><b>22</b></div><div data-el="tue" style="background:#dcdcdc">Tue<br><b>23</b></div><div style="background:#e5e5e5">Wed<br><b>24</b></div><div style="background:#dcdcdc">Thu<br><b>25</b></div><div style="background:#e5e5e5">Fri<br><b>26</b></div><div style="background:#dcdcdc">Sat<br><b>27</b></div><div style="background:#e5e5e5">Sun<br><b>28</b></div>
   </div>
   <div data-el="times" hidden style="margin-top:12px"><div class="mk-lbl" style="margin-bottom:4px">Tue 23 · Morning</div><span class="mk-slot">9:00</span><span class="mk-slot" data-el="t930">9:30</span><span class="mk-slot">10:00</span><span class="mk-slot">11:30</span></div>
  </section>
  <section data-scr="confirm" hidden>
   <b>Review booking</b>
   <div class="mk-card" style="flex-direction:column;align-items:flex-start;margin-top:8px"><span>👩🏽‍⚕️ Dr. Anita Rao</span><span>📅 Tue 23 · 9:30</span><span>🏥 Indiranagar clinic</span><span>💳 ₹800 at clinic</span></div>
   <div style="flex:1;min-height:110px"></div>
   <span class="mk-btn" data-el="confirm" style="background:#2563eb;display:block">Confirm booking</span>
   <div data-el="status" style="font-size:12px;margin-top:8px;color:#b45309"></div>
  </section>
  <section data-scr="done" hidden>
   <div style="text-align:center;padding-top:40px"><div class="mk-small">Reference</div><div style="font-family:monospace;font-size:20px;font-weight:700">MB-88AX</div><div class="mk-small" style="margin-top:6px">status: PENDING_SYNC</div></div>
  </section>
 </div></div>`,
  steps:[
   {scr:"home"},{say:"Okay — Dr. Rao for my mum, next Tuesday. Let me search.",mood:"neutral"},
   {move:"search"},{click:1},{type:["search","Dr Rao"]},{act:"Presses Enter"},
   {set:["res",`<div class="mk-small" style="text-align:center;padding:10px">No doctors found.</div>`]},
   {issue:"search"},{say:"No doctors found? She's definitely on here…",mood:"confused"},
   {move:"search"},{click:1},{type:["search","Anita Rao"]},{act:"Presses Enter"},{wait:600},
   {say:"Still nothing. Do I need the 'Dr.'? Let me just try 'Rao'.",mood:"confused"},
   {type:["search","Rao"]},
   {set:["res",`<div class="mk-card" data-el="hit">👩🏽‍⚕️ <b>Rao, Dr. Anita</b> · Cardiology</div>`]},
   {say:"There. Took three tries though.",mood:"annoyed"},
   {move:"hit"},{click:1},{scr:"slots"},
   {say:"I'd prefer the photos were bigger, but fine.",mood:"neutral",herring:1},
   {move:"cal"},{issue:"avail"},{wait:500},
   {say:"Which days are actually available? They all look… grey.",mood:"confused"},
   {move:"tue"},{click:1},{show:"times"},
   {say:"Oh, it showed times, so Tuesday's free I guess.",mood:"neutral"},
   {move:"t930"},{click:1},{scr:"confirm"},
   {say:"Okay, review… looks right.",mood:"happy"},
   {move:"confirm"},{click:1},{issue:"feedback"},{wait:1800},
   {say:"Did that work? Nothing happened…",mood:"confused"},
   {click:1},{act:"Taps 'Confirm booking' again"},
   {set:["status","⚠ You already have a booking at this time."]},
   {say:"'Already have a booking'?! Did I just book twice?",mood:"annoyed"},
   {wait:800},{scr:"done"},{issue:"confirm"},
   {say:"'MB-88AX… PENDING_SYNC'. So… is it booked or not? Do I get an SMS?",mood:"confused"},
   {say:"Honestly, I'd call the clinic to double-check.",mood:"annoyed"},{wait:1200}
  ],
  issues:{
   search:{t:"Search requires an exact name format",sev:3,x:"Two of three queries failed for a common search pattern. Search should be tolerant of titles, word order and partial names (fuzzy matching, synonyms, 'Did you mean…')."},
   avail:{t:"Available dates are visually indistinguishable",sev:3,x:"Available vs unavailable days differ by a barely perceptible grey (also a contrast and colour-only issue). Users pick by trial and error. Clearly mark available days and disable the rest."},
   feedback:{t:"No feedback after Confirm, leading to a duplicate booking",sev:4,x:"No loading state or disabled button, so the user tapped again and created a conflicting or duplicate booking. That's a real-world cost for the clinic and the patient. Show progress, prevent double submits, and make the server idempotent."},
   confirm:{t:"Unclear booking confirmation",sev:3,x:"A raw reference and a system status ('PENDING_SYNC') don't confirm success. The user plans to phone the clinic, so the product failed its job. Show a clear success state with details, add-to-calendar and an SMS/email confirmation."}
  }},
 s2:{title:"Observation Room: Tunely",participant:{name:"Meera",age:27,face:"👩🏻‍🎨",bio:"Freelance designer. Has been on Premium for 2 years; wants to cancel to save money."},
  task:"Cancel your Tunely Premium subscription.",
  html:`<div class="mk" style="max-width:560px;background:#121212;color:#eee">
 <div class="mk-top" style="background:#000;color:#fff"><b style="color:#1ed760">♫ Tunely</b><span data-el="avatar" style="width:28px;height:28px;border-radius:50%;background:#e91e63;display:grid;place-items:center;font-size:12px;font-weight:700">M</span></div>
 <div style="display:flex;min-height:360px">
  <div style="width:118px;background:#000;padding:14px 12px;font-size:13px;display:flex;flex-direction:column;gap:12px;color:#bbb;border-radius:0 0 0 12px"><span>🏠 Home</span><span>📚 Library</span><span>🔎 Discover</span><span data-el="nprofile">👤 Profile</span></div>
  <div style="flex:1;padding:16px;position:relative">
   <section data-scr="home"><b style="font-size:18px">Good evening, Meera</b>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
     <div class="mk-pl"><i style="background:linear-gradient(135deg,#7c3aed,#db2777)"></i>Lo-fi Focus</div><div class="mk-pl"><i style="background:linear-gradient(135deg,#0ea5e9,#22c55e)"></i>Indie Mix</div>
     <div class="mk-pl"><i style="background:linear-gradient(135deg,#f59e0b,#ef4444)"></i>Workout</div><div class="mk-pl"><i style="background:linear-gradient(135deg,#64748b,#0f172a)"></i>Sleep</div></div></section>
   <section data-scr="profile" hidden><div style="display:flex;gap:12px;align-items:center"><div style="width:56px;height:56px;border-radius:50%;background:#e91e63;display:grid;place-items:center;font-size:22px;font-weight:700">M</div><div><b style="font-size:18px">Meera</b><div style="font-size:12px;color:#aaa">24 playlists · 112 followers</div></div></div>
    <div style="margin-top:14px;display:flex;gap:8px"><span class="mk-btn" style="background:#333">Edit profile</span><span class="mk-btn" style="background:#333">Share</span></div>
    <div style="margin-top:16px;font-size:12px;color:#aaa">Top artists this month…</div>
    <div style="height:90px"></div><div data-el="acct" style="font-size:10px;color:#666">Account settings</div></section>
   <section data-scr="settings" hidden><b>Settings</b>
    <div style="display:flex;gap:4px;margin-top:10px;border-bottom:1px solid #333"><span class="mk-tab on">General</span><span class="mk-tab">Privacy</span><span class="mk-tab">Notifications</span><span class="mk-tab" data-el="tbill">Billing</span></div>
    <div data-el="setc" style="margin-top:12px;font-size:13px;color:#bbb">Language: English<br>Audio quality: High<br>Autoplay: On</div></section>
   <section data-scr="plan" hidden><div style="font-size:12px;color:#aaa">Your plan</div><b style="font-size:20px">Premium Individual</b><div style="color:#aaa;font-size:13px">₹119 / month · renews 2 Jan</div>
    <span class="mk-btn" style="background:#1ed760;color:#000;display:block;margin-top:16px;padding:14px">✨ Upgrade to Family — 6 accounts</span>
    <span class="mk-btn" style="background:#2a2a2a;display:block;margin-top:8px">Change payment method</span>
    <div style="height:60px"></div><div data-el="cancel" style="font-size:10px;color:#555;text-align:center">cancel</div></section>
   <section data-scr="shame" hidden><div style="background:#1e1e1e;border-radius:12px;padding:18px;text-align:center;margin-top:20px"><div style="font-size:30px">😢</div><b style="font-size:17px">Leaving so soon?</b><div style="font-size:12px;color:#aaa;margin:6px 0 14px">You'll lose 100M songs, offline mode and your 2-year streak.</div>
    <span class="mk-btn" style="background:#1ed760;color:#000;display:block">Keep my benefits</span><div data-el="nope" style="font-size:11px;color:#888;margin-top:10px;text-decoration:underline">No thanks, I don't like great music</div></div></section>
   <section data-scr="survey" hidden><b>Before you go (required)</b><div style="font-size:12px;color:#aaa;margin:4px 0 10px">All fields required to continue.</div>
    <div style="font-size:12px;display:flex;flex-direction:column;gap:6px"><span>Main reason * ▾</span><span>Which feature did you use least? * ▾</span><span>Would you recommend us? (0–10) *</span></div>
    <div data-el="txt" style="background:#222;border:1px solid #444;border-radius:6px;min-height:56px;padding:8px;font-size:12px;margin-top:8px;color:#ddd"></div><div style="font-size:10px;color:#888">Minimum 200 characters</div>
    <span data-el="submit" class="mk-btn" style="background:#333;display:block;margin-top:10px">Submit & continue</span></section>
   <section data-scr="final" hidden><div style="text-align:center;padding-top:50px"><div style="font-size:28px">📨</div><b>Your request has been received.</b><div style="font-size:12px;color:#aaa;margin-top:6px">Changes may take effect in due course.</div></div></section>
  </div></div></div>`,
  steps:[
   {scr:"home"},{say:"Right, cancel Premium. Probably under my profile?",mood:"neutral"},
   {say:"The dark theme's nice, I'd want it a bit warmer though.",mood:"happy",herring:1},
   {move:"nprofile"},{click:1},{scr:"profile"},
   {say:"Profile… edit, share, stats… nothing about my plan.",mood:"confused"},
   {move:"avatar"},{click:1},{act:"Taps avatar, nothing happens"},{issue:"buried"},
   {say:"Hmm. Where is it? This is taking a while.",mood:"annoyed"},
   {move:"acct"},{say:"Oh, 'Account settings', tiny at the bottom.",mood:"neutral"},{click:1},{scr:"settings"},
   {say:"Four tabs. Billing, maybe?",mood:"neutral"},{move:"tbill"},{click:1},
   {set:["setc",`<div data-el="manage" style="color:#fff">Premium Individual · <u>Manage plan ›</u></div>`]},
   {move:"manage"},{click:1},{scr:"plan"},
   {issue:"tiny"},{say:"Upgrade to Family?! I want the opposite…",mood:"annoyed"},{wait:900},
   {say:"…is that grey 'cancel' at the bottom? I nearly missed it.",mood:"confused"},
   {move:"cancel"},{click:1},{scr:"shame"},{issue:"shame"},
   {say:"'I don't like great music'? Wow. That's a bit rude.",mood:"annoyed"},
   {move:"nope"},{click:1},{scr:"survey"},{issue:"survey"},
   {say:"A required survey, and 200 characters minimum? I just want to leave.",mood:"annoyed"},
   {move:"txt"},{click:1},{type:["txt","Too expensive for me right now. "]},{act:"Pastes filler text to reach 200 characters"},
   {set:["txt","Too expensive for me right now. asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf asdf"]},
   {move:"submit"},{click:1},{scr:"final"},{issue:"ambig"},
   {say:"'Request received'… so am I cancelled? Will they charge me on the 2nd?",mood:"confused"},
   {say:"I'm screenshotting this, just in case.",mood:"annoyed"},{wait:1200}
  ],
  issues:{
   buried:{t:"Cancellation buried several levels deep",sev:3,x:"Cancel lives at Profile → tiny Account settings → Billing tab → Manage plan, with no path from the obvious entry points. Regulators (e.g. FTC 'click-to-cancel') increasingly require cancelling to be as easy as signing up."},
   tiny:{t:"Cancel visually suppressed beneath the upsell",sev:3,x:"An asymmetric dark pattern: a prominent upsell next to a near-invisible grey 'cancel'. Make the options visually equivalent."},
   shame:{t:"Confirmshaming",sev:2,x:"Guilt-tripping copy ('I don't like great music') manipulates users and erodes trust. Use neutral wording: 'Cancel subscription' / 'Keep subscription'."},
   survey:{t:"Mandatory exit survey with a minimum length",sev:3,x:"Forced, long surveys obstruct the task and produce junk data (see the filler text). Make the survey optional and short (one tap)."},
   ambig:{t:"Ambiguous final state",sev:3,x:"'Request received' doesn't confirm cancellation, the end date or whether she'll be charged. Show 'Cancelled. Premium ends 2 Jan, no further charges' and send an email receipt."}
  }}
};

/* ---------------- CAREER MAP ---------------- */
const CHAPTERS=[
 {n:"Expert Review",c:"#5b4cf0",d:"Heuristic evaluation, from consumer to enterprise"},
 {n:"Study Design",c:"#0e9f9a",d:"Plan studies that survive stakeholder scrutiny"},
 {n:"In the Lab",c:"#d9487a",d:"Observe and facilitate real sessions"},
 {n:"Inclusive Design",c:"#c77a00",d:"WCAG 2.2 AA auditing"},
 {n:"Analysis & Stats",c:"#3a73e0",d:"Prioritise and quantify with rigour"},
 {n:"Certification",c:"#7c3aed",d:"Prove it end-to-end"}
];
const MISSIONS=[
 {id:"heur:0",kind:"hunt",mod:"heur",li:0,ch:0,skill:"heur",mins:4,learn:["Warm-up: calibrate on a consumer checkout","Separate prevention (H5) from recovery (H9)"]},
 {id:"heur:1",kind:"hunt",mod:"heur",li:1,ch:0,skill:"heur",mins:4,learn:["Consistency vs real-world match in fintech","Recognising data freshness as a status problem"]},
 {id:"heur:2",kind:"hunt",mod:"heur",li:2,ch:0,skill:"heur",mins:4,learn:["Mobile flow review","Undo, constraints and progress for long waits"]},
 {id:"heur:3",kind:"hunt",mod:"heur",li:3,ch:0,skill:"heur",mins:6,learn:["Expert-user efficiency in B2B tools","Defensible multi-heuristic classification"]},
 {id:"studio",kind:"quiz",mod:"studio",ch:1,skill:"design",mins:7,learn:["Formative vs summative studies","Sampling, counterbalancing and data quality","Triangulating qual and quant"]},
 {id:"critique",kind:"quiz",mod:"critique",ch:1,skill:"design",mins:6,learn:["Critique tasks, screeners and survey items","Write evidence-based findings"]},
 {id:"sim:s1",kind:"sim",mod:"s1",ch:2,skill:"observe",mins:5,learn:["Live observation and note-taking","Telling real issues apart from preferences","Rating severity from observed evidence"]},
 {id:"facil",kind:"quiz",mod:"facil",ch:2,skill:"observe",mins:6,learn:["Ethics, PII and participant wellbeing","Managing stakeholders in the room","Recovering from broken sessions"]},
 {id:"sim:s2",kind:"sim",mod:"s2",ch:2,skill:"observe",mins:5,learn:["Spotting dark patterns in the wild","Regulatory risk as a severity factor"]},
 {id:"a11y:0",kind:"hunt",mod:"a11y",li:0,ch:3,skill:"a11y",mins:4,learn:["Core WCAG A/AA failures in forms"]},
 {id:"a11y:1",kind:"hunt",mod:"a11y",li:1,ch:3,skill:"a11y",mins:4,learn:["Media, link purpose and keyboard access"]},
 {id:"a11y:2",kind:"hunt",mod:"a11y",li:2,ch:3,skill:"a11y",mins:6,learn:["WCAG 2.2: focus obscured, dragging, redundant entry, accessible auth","Status messages and live regions"]},
 {id:"triage",kind:"quiz",mod:"triage",ch:4,skill:"stats",mins:5,learn:["Frequency × impact × persistence","When rare issues are catastrophic"]},
 {id:"stats",kind:"quiz",mod:"stats",ch:4,skill:"stats",mins:9,learn:["Reporting small samples honestly, with likely ranges","A/B pitfalls: peeking and SRM","Interpreting SUS correctly"]},
 {id:"exam",kind:"quiz",mod:"exam",ch:5,skill:null,mins:12,learn:["15 mixed questions across every skill","70% to earn your certificate"]}
];
const SKILLS={heur:"Heuristic review",design:"Study design",observe:"Facilitation",a11y:"Accessibility",stats:"Analysis & stats"};
const RANKS=["UX Researcher","UX Researcher II","Senior UX Researcher","Lead UX Researcher","Staff UX Researcher","Principal UX Researcher","Head of UX Research"];
const BADGES=[
 {id:"first",e:"🎯",n:"First Find",d:"Log your first issue"},
 {id:"heur",e:"🕵️",n:"Heuristic Hero",d:"Clear every Expert Review mission"},
 {id:"a11y",e:"♿",n:"A11y Advocate",d:"Clear every accessibility audit"},
 {id:"studio",e:"🧪",n:"Study Architect",d:"80%+ in Study Design Studio"},
 {id:"critique",e:"📝",n:"Sharp Reviewer",d:"80%+ in Plan Critique"},
 {id:"facil",e:"🎙️",n:"Calm Facilitator",d:"80%+ in Facilitation Under Pressure"},
 {id:"observer",e:"🎥",n:"Keen Observer",d:"Complete both observation sessions"},
 {id:"eagle",e:"🦅",n:"Eagle Eye",d:"Catch every issue in a session with zero false flags"},
 {id:"triage",e:"🚦",n:"Triage Pro",d:"80%+ in Severity Triage"},
 {id:"stats",e:"📊",n:"Stats Whiz",d:"80%+ in Stats Lab"},
 {id:"streak",e:"🔥",n:"On Fire",d:"5 correct in a row"},
 {id:"streak10",e:"☄️",n:"Unstoppable",d:"10 correct in a row"},
 {id:"perfect",e:"💎",n:"Perfectionist",d:"100% on any mission"},
 {id:"grad",e:"🎓",n:"Certified",d:"Pass the final exam (70%+)"}
];
const TIPS=[
 "Report findings as observation → evidence → impact → recommendation. Opinions without evidence get debated; clips get fixed.",
 "'5 users' is about discovering problems with p ≈ 0.31. Rare issues (p = 0.1) need ~16 users for an 80% chance of seeing them.",
 "Never combine concurrent think-aloud with time-on-task benchmarks. Talking slows people down.",
 "Pilot every study. The pilot is where you find the broken prototype link, not participant #1.",
 "Screen on behaviour ('how often in the last 3 months'), not attitudes ('do you like…'). Hide which answer qualifies.",
 "Severity weighs how often it happens, how bad it is and whether users can learn around it, plus business risk. A 1-in-8 issue can still be a 4.",
 "Automated accessibility scanners catch only ~30–40% of WCAG failures. Always do a keyboard pass and a screen-reader pass.",
 "Report the median task time: a few very slow participants distort the average.",
 "Check for sample ratio mismatch before reading any A/B result.",
 "Invite stakeholders to observe live. Watching one participant struggle beats any slide deck.",
 "SUS isn't a percentage: 68 ≈ 50th percentile, 80+ ≈ top 10%.",
 "Behaviour > opinion. Note what people do, then ask why."
];
