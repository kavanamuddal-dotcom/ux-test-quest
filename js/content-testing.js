/* =====================================================================
   COMPETITIVE ANALYSIS, SWOT, OTHER RESEARCH TYPES + TYPES OF TESTING
   Notes, interactive diagrams, 2 missions, badges, glossary entries.
   Loaded after content-ux.js, diagrams.js and glossary.js. Guards keep
   it runnable in the CI smoke test (no DOM there).
   ===================================================================== */

/* ---------------- RESEARCH: new sections ---------------- */
NOTES.research.sections.push(
 {id:"rm-compete",t:"Competitive analysis (in depth)",
  o:"<p>Competitive analysis studies how other products solve the same user needs, so you can learn from them, find <b>opportunity gaps</b> and set realistic benchmarks. In UX it's about <b>experiences</b>, not just feature lists.</p>",
  k:["<b>Direct</b> competitors: same product type, same audience (two travel-booking apps)","<b>Indirect</b> competitors: different solution, same need (a travel agent, a spreadsheet, WhatsApp groups)","<b>Analogous / aspirational</b>: other industries that excel at a pattern you need (e.g. food delivery's live tracking)","Dimensions: value proposition, key tasks and flows, IA and navigation, content, pricing transparency, accessibility, performance, onboarding, trust signals, support","Methods: feature matrix, task walkthroughs with screenshots, heuristic benchmarking (score each product), <b>competitive usability testing</b> (same tasks, real users), app-store and review mining, positioning map","Output: patterns to adopt or avoid, gaps to exploit, benchmarks, and inputs to a SWOT","Refresh regularly: competitors ship every week"],
  ex:"Task walkthrough: 'Change a booked flight's date' takes 4 taps in Competitor A, 9 taps plus a phone call in ours. That's a weakness in our SWOT and a clear opportunity.",
  m:["A feature checklist with no user-task perspective","Copying a competitor pattern without evidence that it works for users","Only looking at direct competitors"],
  tip:"Run the same 3–5 key tasks on each product, record time and steps, and capture screenshots in one board. It makes gaps obvious to stakeholders.",go:["strategy"]},
 {id:"rm-swot",t:"SWOT analysis (and TOWS, PESTLE)",
  o:"<p><b>SWOT</b> summarises a product's strategic position: <b>Strengths</b> and <b>Weaknesses</b> are <i>internal</i> (things you control); <b>Opportunities</b> and <b>Threats</b> are <i>external</i> (market, competitors, regulation, technology). In UX, a good SWOT is <b>evidence-based</b>: research findings, analytics, competitive tests.</p>",
  k:["Strengths: what users value and what you do better (e.g. 'Fastest search, SUS 82')","Weaknesses: where your experience fails (e.g. 'Changing a booking needs a phone call')","Opportunities: external openings (e.g. 'Competitors lack fare alerts', 'UPI adoption growing')","Threats: external risks (e.g. 'New dark-pattern regulations', 'Competitor launches price-lock')","<b>TOWS</b> turns SWOT into strategy: <b>SO</b> use strengths to seize opportunities · <b>WO</b> fix weaknesses by using opportunities · <b>ST</b> use strengths to counter threats · <b>WT</b> minimise weaknesses and avoid threats","<b>PESTLE</b> scans the external environment for O/T: Political, Economic, Social, Technological, Legal, Environmental","Be specific, prioritise (top 3–5 per quadrant) and cite evidence for each point"],
  ex:"WO strategy: weakness 'no self-serve date change' + opportunity 'competitors charge change fees' → build free online date changes and market it.",
  m:["Mixing internal and external factors (e.g. listing a competitor's launch as a weakness)","Vague items like 'good UX' with no evidence","A SWOT that never turns into actions (use TOWS)"],
  tip:"Put the evidence source next to every SWOT item (e.g. '(usability test, 6/8 failed)'). It turns opinion into a research artefact.",go:["strategy"]},
 {id:"rm-stake",t:"Stakeholder interviews & requirements",
  o:"<p>Before researching users, interview the <b>people inside</b> the organisation who shape and are affected by the product: business, product, engineering, support, sales, legal.</p>",
  k:["Goals: understand business objectives, constraints, success metrics, history, politics and assumptions","Ask: 'What does success look like in 6 months?', 'What have you tried before?', 'What worries you about this project?', 'What do customers complain about most?'","Support and sales teams are goldmines of user pain points","Capture assumptions explicitly, then test them with user research","Share a summary back so everyone sees the alignment, or the conflicts"],
  ex:"Sales says enterprise clients churn because of reporting; support says it's SSO setup. Two hypotheses to test with users.",
  m:["Treating stakeholder opinions as user evidence"],
  tip:"Stakeholder interviews also build buy-in: people support research they helped shape."},
 {id:"rm-prefs",t:"Measuring priorities: Kano, MaxDiff, conjoint",
  o:"<p>When you need to know <b>which features or attributes matter most</b>, use structured quantitative methods instead of 'rate everything 1–5'.</p>",
  k:["<b>Kano survey</b>: paired functional and dysfunctional questions classify features as must-be, performance, attractive (delighters), indifferent or reverse","<b>MaxDiff</b> (best–worst scaling): respondents pick the most and least important items from small sets, producing a clear ranking","<b>Conjoint analysis</b>: respondents choose between product bundles with varying attributes (price, features), revealing trade-offs and willingness to pay","<b>Top-task survey</b> (Gerry McGovern): people choose their top 5 tasks from a long list, revealing the 'long neck' of critical tasks","Typically 100–300+ respondents per segment"],
  ex:"MaxDiff across 20 features shows 'free date changes' ranks #1 and 'in-app games' last. That directly feeds the roadmap.",
  m:["Rating scales where everything comes out 'important'"],
  tip:"Run top-task analysis before an IA redesign. The top 5% of tasks usually drive about 25% of the demand."},
 {id:"rm-codesign",t:"Participatory design & co-design",
  o:"<p>Co-design invites users and stakeholders to <b>create</b> alongside the team (sketching, arranging, prioritising), not just react to designs.</p>",
  k:["Activities: collage, card-based journey building, 'build your ideal dashboard', paper prototyping, priority games","Great for complex domains, underserved communities and accessibility (design <i>with</i>, not <i>for</i>)","Facilitate carefully: participants' artefacts are data to interpret, not specs to implement","Pay participants as experts; make materials accessible"],
  ex:"Nurses arrange paper widgets to build their shift-handover screen. Every group puts 'patient alerts' top-left, a strong IA signal.",
  m:["Treating a co-design output as a finished design"],
  tip:"Ask participants to explain their artefact. The explanation is the real insight."}
);

/* ---------------- NEW TOPIC: TYPES OF TESTING ---------------- */
NOTES.testing={icon:"🔀",title:"Types of testing",intro:"A field guide to UX testing types: what each answers, when to use it, sample sizes, cost and pitfalls. Use the interactive picker to choose the right test for your question.",sections:[
 {id:"tt-overview",t:"Choosing a testing type",
  o:"<p>Testing types differ by the <b>question</b> (why vs how many vs which is better vs will they want it), the <b>stage</b> (idea, design, live product) and the <b>constraints</b> (time, budget, traffic). Pick the question first, then the test.</p>",
  k:["Why do people struggle? → moderated usability testing (in person or remote)","Quick sanity check, tiny budget → guerrilla or hallway testing","Which version performs better on live traffic? → A/B test (multivariate if you have huge traffic)","Will people want this before we build it? → fake-door, smoke test, concept test, Wizard of Oz","How usable is it, as a number? → benchmark or comparative testing","Where do people look? → eye tracking","Does it work for people with disabilities? → accessibility testing with assistive-technology users","How does it behave in real life over time? → beta testing, diary or field studies"],
  ex:"A PM asks for an A/B test on a page with 300 visits a month. It would take years to reach significance, so run 6 moderated tests plus a first-click test instead.",
  m:["Choosing the test you know rather than the one that fits the question"],
  tip:"Write the question, the decision and the constraint (time, traffic, budget) on one line before choosing a test type.",go:["testing"]},
 {id:"tt-ab",t:"A/B testing, split-URL, A/A & holdouts",
  o:"<p>An <b>A/B test</b> randomly assigns live users to a control (A) and a variant (B) and compares a pre-defined metric. It's the gold standard for <b>causal</b> 'which performs better' questions, if you have enough traffic.</p>",
  k:["<b>Split-URL test</b>: variants live on different URLs. Useful for whole-page redesigns","<b>A/A test</b>: two identical versions, to check the tooling and randomisation (expect no difference)","<b>Holdout group</b>: a slice of users who never get the change, to measure long-term impact","Pre-register: hypothesis, primary metric, guardrails, minimum detectable effect, sample size, duration (full weekly cycles)","Check for sample ratio mismatch; don't peek; beware novelty and primacy effects","Low traffic? Test bigger changes, use a more sensitive metric, or use qualitative methods instead"],
  ex:"Checkout button copy 'Pay ₹4,999' vs 'Continue': 2 weeks, 48k users per arm, conversion 4.0% → 4.6% (+0.6 pp absolute, +15% relative), no SRM, refunds unchanged (guardrail).",
  m:["Stopping the test the day it hits p < 0.05","Testing 10 tiny changes at once and not knowing which mattered"],
  tip:"Pair every A/B win with 3–5 usability sessions so you know why it won, and can reuse the learning.",go:["testing","stats"]},
 {id:"tt-mvt",t:"Multivariate testing & multi-armed bandits",
  o:"<p>When you want to test <b>several elements at once</b>, or keep learning while also maximising results, there are alternatives to a simple A/B test.</p>",
  k:["<b>Multivariate test (MVT)</b>: tests combinations of several elements (e.g. 2 headlines × 2 images = 4 versions) and estimates each element's effect and interactions","MVT needs <b>far more traffic</b>: each combination needs enough users","<b>Multi-armed bandit</b>: gradually shifts traffic toward better-performing variants during the test, so less traffic goes to losers, but you get less statistical certainty about why","Bandits suit short-lived decisions (e.g. a promo banner); A/B suits learning and big decisions","Personalisation and contextual bandits target different variants at different segments"],
  ex:"Festival-sale banner running for 3 days: a bandit moves traffic to the best-performing creative within hours. There's no time for a classic A/B test.",
  m:["Running MVT on low-traffic pages: it never reaches significance"],
  tip:"If you can't explain which element caused the lift, you haven't learned anything reusable. Prefer A/B for strategic questions.",go:["testing"]},
 {id:"tt-guerrilla",t:"Guerrilla & hallway testing",
  o:"<p>Fast, cheap, informal tests that catch <b>obvious</b> usability problems early. Not a replacement for testing with representative users.</p>",
  k:["<b>Guerrilla testing</b>: approach people in public places (cafés, co-working spaces, malls) for 5–10 minute tests, in exchange for a coffee or a small voucher","<b>Hallway testing</b>: grab colleagues who aren't on the project (not the target users, but fresh eyes)","1–3 short tasks, a quick think-aloud, notes on obvious failures","Great for first-impression checks, labels, early prototypes and copy","Limits: unrepresentative people, a distracting context, no deep probing, ethics (consent, no recording without permission)"],
  ex:"In 1 hour at a café, 6 people try a new 'Split bill' flow on paper. 5 miss the 'Add people' button, so you fix it before the formal study.",
  m:["Treating guerrilla results as proof for specialised audiences (doctors, traders)","Recording people in public without consent"],
  tip:"Prepare a 1-minute intro script, a consent card and a 3-task sheet. Speed is the point.",go:["testing"]},
 {id:"tt-modes",t:"Moderated vs unmoderated, remote vs in-person lab",
  o:"<p>Two independent choices: <b>is a facilitator present?</b> and <b>where does the session happen?</b></p>",
  k:["<b>Moderated in-person (lab)</b>: richest observation (body language, devices, eye tracking), controlled setup, observation room; costly and slower","<b>Moderated remote</b>: video call and screen share. Broad geographic reach and the participant's own device, with probing","<b>Unmoderated remote</b>: tool-guided tasks, fast and scalable (20–100+); great for metrics, weak for why","<b>Field / in-context</b>: participants' real environment (home, store, warehouse)","Mobile testing: real devices, document cameras or mirroring apps; capture touches"],
  ex:"Benchmark: 40 unmoderated remote sessions for metrics, plus 6 moderated remote sessions on the worst-scoring task to learn why.",
  m:["Unmoderated tasks that need clarification halfway through"],
  tip:"Run a soft-launch of 3–5 unmoderated sessions and watch them before releasing the full study.",go:["methods"]},
 {id:"tt-early",t:"Early validation: concept, Wizard of Oz, fake-door & smoke tests",
  o:"<p>Test <b>demand and understanding</b> before investing in building.</p>",
  k:["<b>Concept testing</b>: show storyboards, value propositions or rough prototypes. Do people understand it, and would it solve a real problem?","<b>Wizard of Oz</b>: users interact with what seems like a working system, but a human behind the scenes produces the responses (e.g. a 'chatbot' answered by a researcher)","<b>Fake-door (painted-door) test</b>: add a button or menu entry for a feature that doesn't exist yet and measure clicks, then show an honest 'coming soon' message","<b>Smoke test</b>: a landing page and sign-up for a product that isn't built, to measure real interest","Measure behaviour (clicks, sign-ups, pre-orders), not stated interest"],
  ex:"Fake-door: 'Price-lock ₹199' button on search results. 7% of users click it; the 'coming soon, join waitlist' message gets 2,100 sign-ups in a week. Build it.",
  m:["Fake doors that mislead users with no honest follow-up (an ethics problem)","Treating concept-test enthusiasm as proof of adoption"],
  tip:"Fake-door tests need a short duration, honest messaging and a way to opt in, so users feel heard rather than tricked.",go:["testing"]},
 {id:"tt-live",t:"Beta testing, dogfooding & field testing",
  o:"<p>Testing with a <b>working product in real conditions</b>, before or right after launch.</p>",
  k:["<b>Alpha</b>: internal or very early testers; <b>beta</b>: real external users on a pre-release (closed or open beta)","<b>Dogfooding</b>: employees use their own product daily. Good for finding bugs and friction, but employees aren't typical users","<b>Field testing</b>: real environments (network, noise, devices) over days or weeks","Collect structured feedback: in-app prompts, surveys, analytics, a bug channel, plus follow-up interviews","Staged rollouts with feature flags, and monitoring of guardrail metrics"],
  ex:"Closed beta of an offline boarding pass with 500 frequent flyers. Field reports reveal it fails when the phone's storage is full.",
  m:["Calling a beta 'user research' when it's only bug reports"],
  tip:"Ask beta users one in-app SEQ question after key tasks. It gives a cheap usability signal at scale."},
 {id:"tt-compare",t:"Comparative, competitive & benchmark testing",
  o:"<p>Quantitative usability tests that compare designs, competitors or releases using the <b>same tasks and metrics</b>.</p>",
  k:["<b>Comparative</b>: two or more design alternatives (within- or between-subjects, counterbalanced)","<b>Competitive usability testing</b>: your product vs competitors on identical key tasks","<b>Benchmark</b>: baseline measures (success, time, errors, SEQ, SUS) repeated each release or year","Sample sizes: ~20–40+ per condition for reasonable precision; report confidence intervals","Keep the protocol identical: tasks, order rules, success criteria, devices"],
  ex:"Yearly benchmark: 'Change flight date' success rose from 58% (95% CI 44–71%) to 86% (73–93%) after the redesign. The intervals don't overlap: a clear win.",
  m:["Changing task wording between benchmark rounds, which makes the comparison invalid"],
  tip:"Store benchmark protocols in your repository so next year's study is identical.",go:["testing","stats"]},
 {id:"tt-eye",t:"Eye tracking & biometrics",
  o:"<p>Specialised methods for <b>visual attention</b> and <b>physiological response</b>.</p>",
  k:["Eye tracking measures fixations, saccades, gaze plots and heatmaps (aggregated attention)","Answers questions like 'Do people see the warning?' or 'What do they read first?'","Stable heatmaps need more participants (about 30+), with calibrated hardware and lab or webcam setups","Seeing ≠ understanding: combine it with think-aloud or a retrospective interview","Biometrics (skin conductance, facial expression coding, heart rate) indicate arousal, not whether it's positive or negative; niche and costly"],
  ex:"Eye tracking shows 80% never fixate on the 'baggage not included' notice. Move it next to the price.",
  m:["Using eye tracking for questions a first-click or 5-second test could answer"],
  tip:"Run retrospective think-aloud while replaying the gaze video. Participants explain what they were looking for."},
 {id:"tt-expert",t:"Expert-based testing: heuristic review, cognitive walkthrough, accessibility audit",
  o:"<p>Inspection methods where <b>experts</b>, not users, evaluate the design. They're fast and cheap, and complement user testing.</p>",
  k:["<b>Heuristic evaluation</b>: 3–5 evaluators against principles (e.g. Nielsen's 10)","<b>Cognitive walkthrough</b>: step through a task as a new user: will they know what to do, see how, and understand the feedback?","<b>Accessibility audit</b>: WCAG review with automated tools, a keyboard pass and screen readers","<b>Design QA</b>: build vs design specifications","<b>Content audit</b>: inventory and evaluate content for accuracy, consistency and need"],
  ex:"A cognitive walkthrough of onboarding shows a new user can't know that 'Workspace' means 'company account'. Rename it before user testing.",
  m:["Replacing user testing with expert opinion alone"],
  tip:"Use expert reviews to clean up obvious issues first, so user testing finds the deeper problems.",go:["heur:0","a11y:0"]},
 {id:"tt-qa",t:"UX testing vs QA testing vs UAT",
  o:"<p>These terms are often confused. They answer <b>different questions</b>, and mature teams do all of them.</p>",
  k:["<b>Usability (UX) testing</b>: can real users achieve their goals easily? (behaviour, understanding)","<b>QA / functional testing</b>: does the software work as specified? (bugs, regressions, edge cases); includes regression, integration and performance testing","<b>UAT (user acceptance testing)</b>: do the business or client accept that it meets the requirements before go-live? Usually done by business users against acceptance criteria","<b>Accessibility testing</b> spans both: WCAG conformance (QA) and real use by disabled people (UX)","A feature can pass QA and UAT and still fail usability testing"],
  ex:"The 'Change date' flow passes all functional tests and UAT sign-off, but in usability tests 5 of 8 customers can't find it under 'Manage booking › More'.",
  m:["Calling UAT 'user testing' and skipping usability testing"],
  tip:"Add usability acceptance criteria (e.g. '≥80% task success in a 5-user test') to the Definition of Done for key flows."}
]};
NOTE_ORDER.splice(NOTE_ORDER.indexOf("research")+1,0,"testing");

/* ---------------- QUIZZES ---------------- */
QUIZZES.testing={title:"Testing Types Lab",icon:"🔀",blurb:"A/B, multivariate, bandits, guerrilla, Wizard of Oz, fake-door, beta, benchmark, eye tracking: choose the right test.",
 qs:[
  {q:"A pricing page gets ~500 visits a month. The PM wants an A/B test of two layouts. Best advice?",opts:["Traffic is too low to reach significance in reasonable time. Use moderated tests plus a first-click or preference test (with reasons), or test a much bigger change","Run the A/B test for 2 weeks and pick the winner","Run a multivariate test instead","Use a bandit so it finishes faster"],a:0,x:"A/B tests need enough traffic for the minimum detectable effect. MVT and bandits need even more, or give less certainty."},
  {q:"You want to test 3 headlines × 2 hero images × 2 button colours together on a high-traffic homepage, including interactions between them. Which test?",opts:["Multivariate test (12 combinations)","Three sequential A/B tests","Guerrilla test","Five-second test"],a:0,x:"MVT estimates the effect of each element and their interactions, but needs far more traffic than an A/B test."},
  {q:"A 3-day festival-sale banner. You want to send most traffic to the best creative quickly. Which approach?",opts:["Multi-armed bandit","A/A test","Benchmark study","Diary study"],a:0,x:"Bandits shift traffic toward winners during the test, which suits short-lived, optimise-now decisions."},
  {q:"Before launching an experimentation platform, the team runs two identical versions against each other. What is this, and why?",opts:["An A/A test: to verify randomisation and tooling show no false differences","A split-URL test, to compare URLs","A holdout, to measure long-term impact","A smoke test, to check demand"],a:0,x:"A/A tests catch broken assignment, SRM and inflated false-positive rates before real experiments."},
  {q:"You have 2 hours, no budget and an early paper prototype of a bill-splitting feature. What's the most useful test?",opts:["Guerrilla testing: 5–8 quick sessions with people in a café, with consent and a short task script","A 40-person unmoderated benchmark","Eye-tracking lab study","A/B test"],a:0,x:"Guerrilla tests are ideal for fast, cheap discovery of obvious problems early on (not for specialised audiences or metrics)."},
  {q:"A team wants to know if users will engage with an AI travel-planning assistant before building the AI. Best method?",opts:["Wizard of Oz: users chat with what looks like the assistant, while a human expert writes the replies behind the scenes","A survey asking 'Would you use an AI assistant?'","Card sorting","Tree testing"],a:0,x:"Wizard of Oz simulates complex functionality to observe real interaction and expectations before building it."},
  {q:"To gauge demand for a 'Price-lock ₹199' feature cheaply, the team adds a button that leads to 'Coming soon, join the waitlist'. What is this, and what's the key ethical rule?",opts:["A fake-door (painted-door) test. Be honest immediately, keep it short, and offer an opt-in","A smoke test. Never tell users it isn't real","A beta test. Charge users anyway","A bandit test. Hide it from analytics"],a:0,x:"Fake doors measure real intent, but users must not be misled for long. Follow up honestly."},
  {q:"Employees use the internal build of the app for their own trips for a month. What's this called, and what's its limitation?",opts:["Dogfooding: good for finding bugs and friction, but employees aren't representative users","Beta testing with real customers","UAT sign-off","Guerrilla testing"],a:0,x:"Dogfooding builds empathy and finds issues, but insiders know the jargon and workarounds."},
  {q:"Leadership wants proof that this year's redesign improved 'Change flight date' compared with last year. Best test type?",opts:["A benchmark (comparative) study repeating last year's protocol: same tasks, success criteria and metrics, with confidence intervals","A 5-user think-aloud test","A heatmap","A stakeholder workshop"],a:0,x:"Benchmarks need identical protocols and enough participants to compare reliably over time."},
  {q:"'Do users even notice the baggage-fee notice on the fare card?' Which method directly measures visual attention?",opts:["Eye tracking (fixations and gaze plots), combined with a retrospective think-aloud","SUS questionnaire","Card sorting","MaxDiff"],a:0,x:"Eye tracking shows where people look. Pair it with think-aloud, because seeing isn't understanding."},
  {q:"The client says: 'We already did user testing, it's in UAT.' What's the gap?",opts:["UAT checks that requirements are met (often by business users); it doesn't show whether real users can achieve goals easily, which needs usability testing","No gap: UAT and usability testing are the same","UAT is more rigorous, so skip usability testing","Usability testing is only for marketing pages"],a:0,x:"QA, UAT and usability testing answer different questions. A feature can pass UAT and still fail users."},
  {q:"You need both the 'what' at scale and the 'why' for a new onboarding flow. Best combination?",opts:["A/B test the onboarding against the current one (what/how much), plus 5–6 moderated remote sessions on the variant (why)","Two A/B tests","Only a survey","Only analytics"],a:0,x:"Combine a causal quantitative test with qualitative sessions to explain the result."}
 ]};
QUIZZES.strategy={title:"Competitive & SWOT Studio",icon:"🧭",blurb:"Competitive analysis, SWOT/TOWS, PESTLE, stakeholder interviews, Kano, MaxDiff and conjoint.",
 qs:[
  {q:"Which is an INDIRECT competitor for a flight-booking app?",opts:["A corporate travel agent who books flights by email and phone","Another flight-booking app","A flight-booking website","A metasearch flight comparison app"],a:0,x:"Indirect competitors solve the same need differently. They often reveal what users value (e.g. a human handling changes)."},
  {q:"A team lists 'Competitor launched free date changes' under Weaknesses. What's wrong?",opts:["It's an external factor, so it belongs under Threats; Weaknesses are internal (e.g. 'our date change needs a phone call')","Nothing, it's fine","It should go under Strengths","SWOT shouldn't mention competitors"],a:0,x:"S and W are internal (you control them); O and T are external."},
  {q:"Which SWOT item is best written?",opts:["Weakness: changing a booked flight requires a phone call; 6/8 usability participants failed the task online (Mar 2026 study)","Weakness: bad UX","Weakness: the app could be better","Weakness: users don't like it"],a:0,x:"Specific, evidenced items make SWOT actionable and credible."},
  {q:"Strength: 'fastest flight search (benchmark)'. Opportunity: 'competitors lack fare alerts'. Which TOWS strategy combines them?",opts:["SO: use the fast search to launch smart fare alerts and win price-sensitive users","WT: retreat from the market","WO: fix weaknesses","ST: counter threats"],a:0,x:"SO strategies use internal strengths to seize external opportunities."},
  {q:"New dark-pattern rules (e.g. India's 2023 guidelines) would fall under which PESTLE factor, and which SWOT quadrant?",opts:["Legal (PESTLE) → Threat, or an Opportunity if you're already compliant and competitors aren't","Social → Strength","Technological → Weakness","Environmental → Strength"],a:0,x:"PESTLE scans the external environment and feeds the O and T quadrants."},
  {q:"Which competitive-analysis activity gives the most UX-relevant evidence?",opts:["Running the same key tasks on each product (time, steps, errors), or a competitive usability test with real users","Counting features on marketing pages","Comparing logo colours","Reading competitors' press releases only"],a:0,x:"Task-based comparison reveals the experience, not just the feature list."},
  {q:"A 2×2 positioning map (Ease of changes × Price) shows no product in 'easy + low-cost'. What does this suggest?",opts:["A potential opportunity gap, to validate with users (is it valued? is it viable?)","That quadrant is always impossible","The map is wrong","Copy the most expensive competitor"],a:0,x:"Empty spaces suggest opportunities but must be validated: some are empty for good reasons."},
  {q:"You must rank 25 possible features by importance to customers. Best method?",opts:["MaxDiff (best–worst scaling) survey with ~200+ respondents","A 1–5 importance rating for each feature","Ask 5 stakeholders","A focus group vote"],a:0,x:"MaxDiff forces trade-offs and produces a clear ranking; rating scales make everything 'important'."},
  {q:"Which feature would a Kano analysis most likely classify as 'must-be' (basic)?",opts:["Secure payment and booking confirmation","An animated celebration when you book","A travel-quiz mini game","AR seat preview"],a:0,x:"Must-be features cause dissatisfaction when missing but don't delight when present."},
  {q:"What's the main purpose of stakeholder interviews at the start of a UX project?",opts:["Understand business goals, constraints, success metrics and assumptions, and build buy-in. Then validate the assumptions with users","Replace user research","Collect UI preferences from executives","Decide the final design"],a:0,x:"Stakeholders shape constraints and success, but their assumptions are hypotheses, not user evidence."}
 ]};

/* ---------------- MISSIONS / BADGES / EXAM ---------------- */
(function(){
  const at=MISSIONS.findIndex(m=>m.id==="methods")+1;
  MISSIONS.splice(at,0,
   {id:"testing",kind:"quiz",mod:"testing",ch:4,skill:"design",mins:7,learn:["A/B, split-URL, A/A, multivariate and bandits","Guerrilla, hallway, Wizard of Oz, fake-door, beta, dogfooding","Benchmark, eye tracking, and UX vs QA vs UAT"]},
   {id:"strategy",kind:"quiz",mod:"strategy",ch:4,skill:"design",mins:6,learn:["Direct, indirect and analogous competitors","SWOT → TOWS strategies, PESTLE","Kano, MaxDiff, conjoint and stakeholder interviews"]});
  BADGES.splice(BADGES.findIndex(b=>b.id==="methods")+1,0,
   {id:"testing",e:"🔀",n:"Test Strategist",d:"80%+ in the Testing Types Lab"},
   {id:"strategy",e:"🧭",n:"Competitive Analyst",d:"80%+ in the Competitive & SWOT Studio"});
  TIPS.push("Low traffic? Don't A/B test. Run moderated sessions or bigger, bolder tests instead.","SWOT: Strengths and Weaknesses are internal; Opportunities and Threats are external. Turn it into action with TOWS.");
  EXAM_RECIPE.push(["quiz","testing",1],["quiz","strategy",1]);
  EXAM_N=EXAM_RECIPE.reduce((a,r)=>a+r[2],0);
  MISSIONS.find(m=>m.id==="exam").learn[0]=`${EXAM_N} mixed questions across every chapter`;
})();

/* ---------------- GLOSSARY ---------------- */
if(typeof GLOSSARY!=="undefined"){
 [{t:"SWOT",f:"Strengths, Weaknesses, Opportunities, Threats",c:"Research",cs:1,d:"A strategic summary: internal strengths and weaknesses, external opportunities and threats.",s:"rm-swot"},
  {t:"TOWS",f:"Threats, Opportunities, Weaknesses, Strengths matrix",c:"Research",cs:1,d:"Turns a SWOT into strategies: SO, WO, ST and WT combinations.",s:"rm-swot"},
  {t:"PESTLE",f:"Political, Economic, Social, Technological, Legal, Environmental",c:"Research",cs:1,al:["PEST"],d:"A scan of external factors that feeds the Opportunities and Threats in a SWOT.",s:"rm-swot"},
  {t:"Competitive analysis",c:"Research",al:["competitor analysis"],d:"Studying how other products solve the same needs, to find patterns, gaps and benchmarks.",s:"rm-compete"},
  {t:"Direct competitor",c:"Research",al:["direct competitors"],d:"Same type of product for the same audience.",s:"rm-compete"},
  {t:"Indirect competitor",c:"Research",al:["indirect competitors"],d:"A different solution to the same user need (e.g. a travel agent vs a booking app).",s:"rm-compete"},
  {t:"Feature matrix",c:"Research",d:"A table comparing which features each competitor offers. Useful, but add task-based evidence.",s:"rm-compete"},
  {t:"Positioning map",c:"Research",al:["perceptual map"],d:"A 2-axis chart placing competitors on attributes users care about, revealing gaps.",s:"rm-compete"},
  {t:"Stakeholder interview",c:"Research",al:["stakeholder interviews"],d:"An interview with internal people (business, product, support) about goals, constraints and assumptions.",s:"rm-stake"},
  {t:"MaxDiff",f:"Maximum Difference scaling (best–worst)",c:"Research",d:"A survey where respondents pick the most and least important items from sets, giving a robust ranking.",s:"rm-prefs"},
  {t:"Conjoint analysis",c:"Research",al:["conjoint"],d:"A choice-based survey on product bundles that reveals trade-offs and willingness to pay.",s:"rm-prefs"},
  {t:"Top tasks",c:"Research",al:["top-task"],d:"Gerry McGovern's method: people vote for their top 5 tasks from a long list.",s:"rm-prefs"},
  {t:"Co-design",c:"Research",al:["participatory design","co-creation"],d:"Designing with users and stakeholders through hands-on creative activities.",s:"rm-codesign"},
  {t:"Split-URL test",c:"Testing",al:["split URL","split-URL"],d:"An A/B test where variants live on different URLs, often for full-page redesigns.",s:"tt-ab"},
  {t:"A/A test",c:"Testing",d:"Two identical versions tested against each other to validate the experimentation setup.",s:"tt-ab"},
  {t:"Holdout group",c:"Testing",al:["holdout"],d:"Users deliberately kept on the old experience to measure the long-term impact of changes.",s:"tt-ab"},
  {t:"Novelty effect",c:"Testing",d:"A temporary lift because something is new. It fades over time.",s:"tt-ab"},
  {t:"Multivariate test",f:"MVT",c:"Testing",al:["multivariate testing","multivariate","MVT"],d:"A test of combinations of several elements at once. Needs much more traffic than A/B.",s:"tt-mvt"},
  {t:"Multi-armed bandit",c:"Testing",al:["bandit","bandits"],d:"An adaptive test that shifts traffic toward winning variants while it runs.",s:"tt-mvt"},
  {t:"Hallway testing",c:"Testing",al:["hallway test"],d:"Quick tests with colleagues who aren't on the project. Fresh eyes, but not target users.",s:"tt-guerrilla"},
  {t:"Wizard of Oz",c:"Testing",d:"A test where users interact with a seemingly working system while a hidden human produces the responses.",s:"tt-early"},
  {t:"Fake-door test",c:"Testing",al:["fake door","painted-door test","painted door"],d:"A button or entry for a not-yet-built feature, to measure real interest, followed by an honest 'coming soon' message.",s:"tt-early"},
  {t:"Smoke test",c:"Testing",d:"A landing page and sign-up for an unbuilt product, to measure real demand.",s:"tt-early"},
  {t:"Concept testing",c:"Testing",al:["concept test"],d:"Showing early ideas (storyboards, value propositions) to check understanding and appeal.",s:"tt-early"},
  {t:"Beta testing",c:"Testing",al:["beta","beta test","closed beta","open beta"],d:"Real external users try a pre-release version in real conditions.",s:"tt-live"},
  {t:"Dogfooding",c:"Testing",d:"Employees using their own product in daily life.",s:"tt-live"},
  {t:"Field testing",c:"Testing",al:["field test"],d:"Testing in real environments (network, noise, devices) over time.",s:"tt-live"},
  {t:"Comparative testing",c:"Testing",al:["comparative usability testing","competitive usability testing"],d:"The same tasks and metrics across designs or competitors.",s:"tt-compare"},
  {t:"Eye tracking",c:"Testing",al:["eye-tracking","gaze plot"],d:"Measures where people look (fixations, saccades) via heatmaps and gaze plots.",s:"tt-eye"},
  {t:"Biometrics",c:"Testing",d:"Physiological measures (skin conductance, heart rate, facial coding) indicating arousal or emotion.",s:"tt-eye"},
  {t:"UAT",f:"User Acceptance Testing",c:"Testing",cs:1,d:"Business or client verification that a system meets requirements before go-live. Not usability testing.",s:"tt-qa"},
  {t:"QA",f:"Quality Assurance",c:"Testing",cs:1,d:"Testing that software works as specified: functional, regression, integration, performance.",s:"tt-qa"},
  {t:"Regression testing",c:"Testing",d:"Re-testing existing functionality after changes to make sure nothing broke.",s:"tt-qa"},
  {t:"Content audit",c:"Research",d:"An inventory and evaluation of all content for accuracy, consistency, ownership and need.",s:"tt-expert"}
 ].forEach(g=>{ g.id=GLOSSARY.length; GLOSSARY.push(g); });
 GLOSS_CATS.Testing="🔀";
 if(typeof _gRe!=="undefined") _gRe=null;
}

/* ---------------- DIAGRAMS ---------------- */
if(typeof DIAGRAMS!=="undefined"){
 (()=>{const Q={
   S:{n:"Strengths",e:"💪",c:"52,211,153",io:"Internal · helpful",it:["Fastest flight search (benchmark: 4.1 s vs 7.8 s)","SUS 82 for booking flow","Trusted UPI payments, 0.3% failure"]},
   W:{n:"Weaknesses",e:"🩹",c:"251,146,60",io:"Internal · harmful",it:["Changing a date needs a phone call (6/8 failed online)","Hidden ₹649 fee at payment (complaints)","No Hindi or regional language support"]},
   O:{n:"Opportunities",e:"🚀",c:"56,189,248",io:"External · helpful",it:["Competitors lack fare alerts","Tier-2 cities' first-time flyers growing","WhatsApp booking updates widely accepted"]},
   T:{n:"Threats",e:"⚠️",c:"244,63,94",io:"External · harmful",it:["Competitor launched free date changes","Dark-pattern regulations (drip pricing)","Airlines pushing direct booking with perks"]}};
  const TW={SO:["S","O","Use strengths to seize opportunities","Use our fast search to launch smart fare alerts for price-sensitive first-time flyers."],
            WO:["W","O","Fix weaknesses by using opportunities","Add self-serve date changes with WhatsApp confirmations; add regional languages for Tier-2 users."],
            ST:["S","T","Use strengths to counter threats","Promote our trusted, fast checkout and match free date changes on popular routes."],
            WT:["W","T","Minimise weaknesses, avoid threats","Show all-in prices from the first screen now, before regulation forces it and competitors use it against us."]};
  DIAGRAMS["rm-swot"]={t:"SWOT → TOWS for a travel app (FlyNow)",hint:"Click a quadrant, then try a TOWS strategy",
   h:()=>`<div class="iso" style="--base:rotateX(48deg) rotateZ(-20deg)"><div class="floor glass-flat swotf"><span class="floor-lbl">↑ INTERNAL (you control) · ↓ EXTERNAL (market)</span>
     <div class="swotg">${["S","W","O","T"].map(k=>`<div class="swq" data-k="${k}">${cub(180,96,0,Q[k].c,`<span style="font-size:22px">${Q[k].e}</span><b>${Q[k].n}</b><small>${Q[k].io}</small>`)}</div>`).join("")}</div></div></div>`,
   c:()=>["S","W","O","T"].map(k=>gb(k,`${Q[k].e} ${Q[k].n}`)).join("")+`<span class="sm" style="margin-left:6px">TOWS:</span>`+Object.keys(TW).map(k=>gb(k,k,false,"data-tw")).join(""),
   i0:"<b class='h'>Click a quadrant</b>Top row = <b>internal</b> (strengths, weaknesses); bottom row = <b>external</b> (opportunities, threats). Every item cites evidence.",
   init(api){ const lift=ks=>api.qa(".swq").forEach(q=>q.querySelector(".cub").style.setProperty("--h",ks.includes(q.dataset.k)?"70px":"18px"));
     dgPick(api,Q,(k,v)=>{ lift([k]); api.qa("[data-tw]").forEach(b=>b.classList.remove("on")); return [`${v.e} ${v.n} · ${v.io}`,"<ul style='margin:4px 0 0;padding-left:18px'>"+v.it.map(i=>`<li>${i}</li>`).join("")+"</ul>"]; });
     api.qa("[data-tw]").forEach(b=>b.addEventListener("click",()=>{ const [a,c,n,s]=TW[b.dataset.tw]; api.qa("[data-tw]").forEach(x=>x.classList.toggle("on",x===b)); api.qa("[data-k]").forEach(e=>e.classList.toggle("sel",e.dataset.k===a||e.dataset.k===c)); lift([a,c]);
       api.info(`${b.dataset.tw} strategy · ${n}`,`${Q[a].e} ${Q[a].n} + ${Q[c].e} ${Q[c].n} → <b>${s}</b>`); }));
     setTimeout(()=>lift(["S","W","O","T"]),80); }};})();

 (()=>{const C=[
   {n:"FlyNow (us)",c:"#a78bfa",v:{price:45,ease:30,breadth:70,trust:65},s:"Fast search, trusted payments",w:"Date changes need a call; hidden fee",p:"Price-lock and fare alerts could differentiate"},
   {n:"Jetora",c:"#22d3ee",v:{price:70,ease:80,breadth:55,trust:75},s:"Free self-serve changes, clear all-in pricing",w:"Higher fares; limited regional routes",p:"Pattern to learn: 3-tap date change"},
   {n:"TripNest",c:"#f472b6",v:{price:30,ease:45,breadth:90,trust:50},s:"Bundles flights + hotels + activities",w:"Cluttered UI; dark-pattern add-ons",p:"Avoid: pre-checked insurance"},
   {n:"FareKite",c:"#fbbf24",v:{price:15,ease:20,breadth:35,trust:35},s:"Cheapest fares, aggressive deals",w:"Poor support; confusing refunds",p:"Price-sensitive users churn here after bad refunds"},
   {n:"Travel agent",c:"#34d399",v:{price:80,ease:65,breadth:60,trust:90},s:"Human handles all changes (indirect competitor)",w:"Slow, office hours, costly",p:"Users value 'someone handles changes', a need we can meet digitally"}];
  const AX={pe:["price","ease","Price (low → high)","Ease of changes (hard → easy)"],bt:["breadth","trust","Breadth of offer (narrow → broad)","Trust & support (low → high)"]};
  DIAGRAMS["rm-compete"]={t:"Competitive positioning map (direct + indirect competitors)",hint:"Switch axes · click a competitor · show the gap",
   h:()=>`<div class="iso" style="--base:rotateX(34deg) rotateZ(-6deg)"><div class="board glass-flat pmap" style="width:520px;height:320px"><div class="ax-h"></div><div class="ax-v"></div><span class="axl pmx"></span><span class="axl vl pmy" style="left:6px;top:50%"></span><div class="pgap"></div>${C.map((c,i)=>`<button class="pdot" data-k="${i}" style="--pc:${c.c}"><i></i><span>${c.n}</span></button>`).join("")}</div></div>`,
   c:()=>gb("pe","Price × Ease of changes",true,"data-ax")+gb("bt","Breadth × Trust",false,"data-ax")+gb("1","✨ Show opportunity gap",false,"data-gap"),
   i0:"<b class='h'>Click a competitor</b>Includes an <b>indirect</b> competitor (a travel agent). Gaps on the map are opportunities to validate with users, not conclusions.",
   init(api){ let ax="pe";
     const place=()=>{ const [x,y,lx,ly]=AX[ax]; api.q(".pmx").textContent=lx+" →"; api.q(".pmx").style.cssText="left:50%;bottom:6px;transform:translateX(-50%)"; api.q(".pmy").textContent=ly;
       api.qa(".pdot").forEach(d=>{const c=C[+d.dataset.k]; d.style.left=(8+c.v[x]*.84)+"%"; d.style.bottom=(8+c.v[y]*.84)+"%";}); };
     dgPick(api,C,(k,c)=>[c.n,`✅ <b>Strengths:</b> ${c.s}<br>⚠️ <b>Weaknesses:</b> ${c.w}<br>💡 <b>Implication:</b> ${c.p}`]);
     dgSeg(api,"ax",a=>{ax=a;api.q(".pmap").classList.remove("gap");api.q("[data-gap]").classList.remove("on");place();});
     api.q("[data-gap]").addEventListener("click",e=>{ const on=api.q(".pmap").classList.toggle("gap"); e.currentTarget.classList.toggle("on",on);
       if(on) api.info("✨ Opportunity gap",ax==="pe"?"Nobody offers <b>low prices AND easy changes</b> (bottom-right). FlyNow's fast, low-cost base plus self-serve changes could own it. Validate that users value it and that it's viable.":"Few combine <b>broad offer with high trust</b>. TripNest is broad but distrusted (dark patterns). Transparent bundles could win."); });
     place(); }};})();

 (()=>{const T=[
   ["Moderated usability","why","design","mid","Rich 'why' insight with probing; 5–8 per segment."],
   ["Unmoderated test","many","design","low","Task metrics at scale; quick turnaround."],
   ["Guerrilla / hallway","why","idea","low","Fast, cheap; catches obvious issues early."],
   ["A/B test","better","live","high","Causal 'which performs better'; needs traffic."],
   ["Multivariate","better","live","high","Several elements together; needs huge traffic."],
   ["Bandit","better","live","mid","Optimise during a short campaign."],
   ["Fake-door","want","live","low","Real intent for an unbuilt feature."],
   ["Wizard of Oz","want","idea","mid","Simulate complex tech with a hidden human."],
   ["Concept test","want","idea","low","Understanding and appeal of early ideas."],
   ["Benchmark","many","live","mid","Baseline metrics over releases or competitors."],
   ["Eye tracking","why","design","high","Visual attention: what people see first."],
   ["Beta / dogfood","why","live","mid","Real-world use before full launch."],
   ["First-click / 5-sec","many","design","low","Clarity and findability, fast."],
   ["Heuristic review","why","design","low","Expert inspection, no users needed."]];
  const QL={why:"Why do people struggle?",many:"How many / how usable (numbers)?",better:"Which version performs better?",want:"Will people want it?"};
  const STL={idea:"💡 Idea / concept",design:"✏️ Design / prototype",live:"🚀 Live product"};
  DIAGRAMS["tt-overview"]={t:"Testing-type picker: question × stage × budget",hint:"Choose your situation · the best fits light up",
   h:()=>`<div class="iso" style="--base:rotateX(40deg) rotateZ(-8deg)"><div class="floor glass-flat tpick">${T.map((t,i)=>`<button class="tcard glass" data-k="${i}"><b>${t[0]}</b><small>${QL[t[1]].replace("?","")}</small></button>`).join("")}</div></div>`,
   c:()=>`<span class="sm">Question</span>`+Object.entries(QL).map(([k,v],i)=>gb(k,v,i===0,"data-q")).join("")+`<span class="sm">Stage</span>`+Object.entries(STL).map(([k,v],i)=>gb(k,v,i===1,"data-st")).join("")+`<span class="sm">Budget</span>`+gb("low","💸 Low",true,"data-b")+gb("high","💰 Flexible",false,"data-b"),
   init(api){ let q="why",st="design",b="low";
     const score=t=>(t[1]===q?3:0)+(t[2]===st?2:0)+(b==="low"?(t[3]==="low"?1.5:t[3]==="mid"?.5:-1):0);
     const draw=()=>{ const sc=T.map((t,i)=>[i,score(t)]).sort((a,b)=>b[1]-a[1]); const top=sc.filter(x=>x[1]>=3).slice(0,3).map(x=>x[0]);
       api.qa(".tcard").forEach(c=>{const i=+c.dataset.k; c.classList.toggle("top",top.includes(i)); c.classList.toggle("dim",!top.includes(i)); c.style.setProperty("--r",top.indexOf(i));});
       api.info(`Best fits: ${top.map(i=>T[i][0]).join(" · ")||"none, so widen your constraints"}`,top.map((i,n)=>`<b>${n+1}. ${T[i][0]}</b>: ${T[i][4]}`).join("<br>")+`<br><span class="sm">Question: ${QL[q]} · Stage: ${STL[st]} · Budget: ${b}</span>`); };
     dgSeg(api,"q",v=>{q=v;draw();}); dgSeg(api,"st",v=>{st=v;draw();}); dgSeg(api,"b",v=>{b=v;draw();});
     api.qa(".tcard").forEach(c=>c.addEventListener("click",()=>{const t=T[+c.dataset.k]; api.info(t[0],`${t[4]}<br><span class="sm">Best for: ${QL[t[1]]} · ${STL[t[2]]} · cost: ${t[3]}</span>`);}));
     draw(); }};})();

 DIAGRAMS["tt-ab"]={t:"How traffic is split: A/B vs multivariate vs bandit",hint:"Pick a test type · drag the days slider for the bandit",
  h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:520px;height:170px"><span class="floor-lbl">BAR HEIGHT = SHARE OF TRAFFIC</span><div class="abrow"></div></div></div>`,
  c:()=>gb("ab","A/B test",true,"data-t")+gb("mvt","Multivariate (2×2)",false,"data-t")+gb("bandit","Multi-armed bandit",false,"data-t")+`<label class="bday">Day <input type="range" class="rday" min="1" max="7" value="1"><b class="oday">1</b></label>`,
  init(api){ let t="ab"; const row=api.q(".abrow"), cols=["167,139,250","34,211,238","244,114,182","251,191,36"];
   const draw=()=>{ const day=+api.q(".rday").value; api.q(".oday").textContent=day; api.q(".bday").style.opacity=t==="bandit"?1:.35; api.q(".rday").disabled=t!=="bandit";
     let arms;
     if(t==="ab") arms=[["A (control)",50],["B (variant)",50]];
     else if(t==="mvt") arms=[["H1 + Img1",25],["H1 + Img2",25],["H2 + Img1",25],["H2 + Img2",25]];
     else { const w=[0,6,12,18,24,30,36][day-1]; arms=[["Banner A",25-w*.25],["Banner B",25+w],["Banner C",25-w*.4],["Banner D",25-w*.35]]; }
     row.innerHTML=arms.map(([n,p],i)=>cub(90,70,0,cols[i],`<b>${Math.round(p)}%</b><small>${n}</small>`)).join("");
     setTimeout(()=>row.querySelectorAll(".cub").forEach((c,i)=>c.style.setProperty("--h",(arms[i][1]*2.2)+"px")),30);
     api.info(t==="ab"?"A/B: two arms, fixed 50/50":t==="mvt"?"Multivariate: every combination gets traffic":`Bandit, day ${day}: traffic shifts to the winner`,
       t==="ab"?"Simple and causal. Each arm needs enough users for your minimum detectable effect, so low-traffic pages can't use it.":
       t==="mvt"?"2 headlines × 2 images = 4 arms at 25% each. You learn each element's effect and interactions, but need roughly 2× (or more) the traffic of an A/B test, and more with more factors.":
       "The algorithm keeps exploring a little but exploits the best performer (Banner B), maximising results during a short campaign. The trade-off is less certainty about why and by how much."); };
   dgSeg(api,"t",v=>{t=v;draw();}); api.q(".rday").addEventListener("input",draw); draw(); }};
}
