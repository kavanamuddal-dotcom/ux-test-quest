/* =====================================================================
   UX RESEARCH METHODS + END-TO-END UX DESIGN PROCESS
   Study notes, a Research Methods Lab, an End-to-End UX challenge,
   an Ethics & Content audit (hunt) and a new chapter.
   Loaded after notes.js (mutates NOTES / NOTE_ORDER / MISSIONS …).
   ===================================================================== */

/* ---------------- STUDY NOTES: RESEARCH METHODS ---------------- */
NOTES.research={icon:"🔬",title:"UX research methods",intro:"A practitioner's guide to each research method: when to use it, how to run it, sample sizes, outputs and pitfalls. Use it with the method landscape in Foundations.",sections:[
 {id:"rm-interview",t:"User interviews",
  o:"<p>One-to-one conversations that explore people's <b>goals, context, behaviours, motivations and pain points</b>. Usually <b>semi-structured</b>: a discussion guide with open questions, plus the freedom to follow interesting threads.</p>",
  k:["Use for: discovery, understanding a domain, building personas and journeys, finding problems worth solving","Sample: ~5–8 per segment, continuing until themes saturate","Ask about <b>past behaviour</b> ('Tell me about the last time you…'), not hypotheticals ('Would you use…?')","Open questions, then probe: 'Why was that important?', 'What happened next?', 'Can you show me?'","Structure: intro and consent → warm-up → core topics (broad → specific) → wrap-up ('Anything I should have asked?')","Listen 80%, talk 20%; capture verbatims and timestamps"],
  ex:"Instead of 'Would you use a budgeting feature?', ask: 'Walk me through how you tracked spending last month. What tools did you use? Where did it get frustrating?'",
  m:["Pitching the product during the interview","Leading or double-barrelled questions","Treating stated preferences as proof of future behaviour"],
  tip:"End with: 'If you had a magic wand, what would you change?' Then treat the answer as a clue to the underlying need, not a feature request.",go:["methods"]},
 {id:"rm-context",t:"Contextual inquiry & field studies",
  o:"<p>Researchers observe and interview people <b>in their real environment</b> while they do real work. It follows a master–apprentice model: the participant is the expert, and you learn by watching and asking.</p>",
  k:["Principles: context, partnership, interpretation (check your understanding with the participant), focus","Reveals workarounds, interruptions, sticky notes, spreadsheets and tools that interviews miss","Typically 1–3 hours per visit, 4–12 visits","Capture photos (with permission), artefacts, sequence and flow models","Remote variant: screen-share of real work, or a 'show me' tour of their setup"],
  ex:"Shadowing pharmacy staff shows they keep a paper list of 'problem prescriptions' because the system can't flag them, an opportunity no interview had surfaced.",
  m:["Asking people to describe their work instead of doing it","Interrupting so often the work stops being natural"],
  tip:"Ask 'What's that?' about every sticky note, printout and spreadsheet. Workarounds are unmet needs."},
 {id:"rm-survey",t:"Surveys & questionnaires",
  o:"<p>Surveys collect <b>attitudes and self-reported behaviour at scale</b>. They're excellent for how many and how much, and weak for why and what people actually do.</p>",
  k:["Start from the decision and the analysis plan: every question must earn its place","Closed questions for measurement; a few open questions for colour","Balanced scales with labelled points; include 'N/A' or 'Don't know' where relevant","Avoid double-barrelled ('fast and easy'), leading and loaded questions, and absolutes ('always')","Order: easy → harder → sensitive → demographics last; randomise option order where appropriate","Sample: precise survey results need several hundred responses; a few dozen only show the rough direction","Pilot with 5 people and think-aloud to catch confusing wording","Standardised instruments: SUS, UMUX-Lite, SEQ, NPS (loyalty), CSAT, CES"],
  ex:"'How satisfied are you with our fast and reliable delivery?' → split into two neutral questions, each on a 5-point satisfaction scale.",
  m:["Asking people to predict their future behaviour","Interpreting a 3% response rate as representative","50 questions in one survey, which causes fatigue and straight-lining"],
  tip:"Add one open 'Why did you give that score?' after a key rating. Code the answers into themes; they explain the number.",go:["methods"]},
 {id:"rm-diary",t:"Diary studies",
  o:"<p>Participants self-report experiences, behaviours and feelings <b>over time</b> (days to weeks) in their natural context, via an app, messages or a form.</p>",
  k:["Use for: longitudinal behaviour, infrequent or spread-out tasks, habits, onboarding over the first weeks","~10–15 participants for 1–4 weeks","Logging types: interval-contingent (daily), signal-contingent (prompted), event-contingent (when X happens)","Brief participants carefully, send reminders, and keep entries short (photos and voice notes help)","Follow up with a debrief interview to dig into entries","Pay in stages to reduce drop-off"],
  ex:"A 3-week diary of first-time investors shows anxiety peaks on market-dip days, not at sign-up as the team assumed.",
  m:["Long entry forms that participants abandon by day 3"],
  tip:"Pre-schedule the debrief interviews before the diary starts, and refer to specific entries in them."},
 {id:"rm-cardsort",t:"Card sorting",
  o:"<p>Participants group content items (cards) into categories that make sense to them. It reveals <b>mental models</b> for information architecture.</p>",
  k:["<b>Open</b> sort: participants create and name groups (generative)","<b>Closed</b> sort: predefined categories (evaluative)","<b>Hybrid</b>: predefined categories plus the option to create new ones","30–60 cards; ~15–20 participants for qualitative insight, 30+ for stable quantitative patterns","Analyse with a similarity matrix, dendrogram and agreement %","Moderated sorts with think-aloud give the reasons behind groupings"],
  ex:"Low agreement on 'Delivery charges' (split between 'Orders' and 'Shopping help') → cross-list it, or test clearer labels.",
  m:["Cards whose labels share words with categories (people match words, not meaning)","Treating the card sort result as the final IA without a tree test"],
  tip:"Follow every card sort with a tree test: card sorting generates the structure, tree testing validates it.",go:["methods"]},
 {id:"rm-tree",t:"Tree testing",
  o:"<p>Participants find items in a <b>text-only hierarchy</b> (no visual design) by completing find-it tasks. It isolates the IA and labelling from the visual design.</p>",
  k:["Metrics: success rate, <b>directness</b> (no backtracking), time, first-click path","~50 participants per tree (unmoderated) for stable numbers","Write tasks as goals ('You want to return a jacket…') and avoid label words","Compare tree variants, or a current vs proposed tree","Look at where people first click and where they end up wrong"],
  ex:"Only 38% found 'warranty claim'. 45% first clicked 'Support', which didn't contain it. Move or cross-list it.",
  m:["Tasks that give away the label","Testing too many tasks per participant (keep it to about 10)"],
  tip:"Report first-click destinations as a pie chart per task. It instantly shows which label is attracting people wrongly."},
 {id:"rm-usab",t:"Usability testing variants",
  o:"<p>Usability testing comes in several flavours, chosen by goal, budget and timeline.</p>",
  k:["<b>Moderated in-person/remote</b>: richest insight, can probe; 5–8 per segment","<b>Unmoderated</b>: fast and scalable, good for benchmarking; needs crystal-clear tasks and quality checks","<b>Guerrilla</b>: quick intercepts (café, hallway); cheap but less representative","<b>RITE</b> (Rapid Iterative Testing & Evaluation): fix issues between sessions as soon as they're clear","<b>Competitive / benchmark</b>: same tasks across products or releases, with metrics","<b>Accessibility usability testing</b> with assistive-technology users","<b>Concept / prototype testing</b>: early validation of direction, not polish"],
  ex:"A RITE study fixes the confusing 'Save draft' label after participant 2; participants 3–6 confirm the fix and expose the next issue.",
  m:["Using unmoderated tests to answer deep 'why' questions","Running a single 'big' test at the end instead of small rounds throughout"],
  tip:"Formative rounds of 5–6 every sprint beat one round of 20 before launch.",go:["methods","studio"]},
 {id:"rm-quick",t:"Quick tests: first-click, 5-second, preference",
  o:"<p>Lightweight, often unmoderated tests that answer narrow questions quickly.</p>",
  k:["<b>First-click test</b>: where would you click to…? A correct first click is a strong predictor of task success (in one well-known study, about 87% vs 46% success)","<b>5-second test</b>: show the screen for 5 seconds, then ask what it was about. Tests clarity and first impressions","<b>Preference test</b>: A vs B, always with a 'why?'. Preference ≠ performance","<b>Desirability test</b>: choose adjectives (e.g. reaction cards) to measure brand perception","Use 20–50+ participants for stable results"],
  ex:"5-second test on a landing page: only 3 of 25 could say what the product does → rewrite the headline before anything else.",
  m:["Choosing a design based on preference votes alone"],
  tip:"Pair a first-click test with a confidence rating ('How sure are you?'). Confident wrong clicks are the most dangerous."},
 {id:"rm-analytics",t:"Analytics & behavioural data",
  o:"<p>Product analytics show <b>what</b> people do at scale on the live product: funnels, paths, retention, feature adoption. They need qualitative research to explain <b>why</b>.</p>",
  k:["Funnels: where do people drop off between steps?","Cohorts and retention: do people come back? Which cohorts?","Heatmaps and scroll maps: attention and reach on a page","Session replays: watch real sessions (mask personal data; respect consent)","Search logs: the words users use and the searches that return nothing","Define events and metrics up front (tracking plan); validate the data quality"],
  ex:"The funnel shows a 38% drop on the address step; session replays show the postcode lookup failing for new developments → a usability test confirms it.",
  m:["Assuming correlation is causation","Optimising a vanity metric (page views) instead of the outcome"],
  tip:"Use analytics to pick <i>where</i> to research, and qualitative methods to learn <i>why</i>."},
 {id:"rm-desk",t:"Desk research, competitive analysis & expert reviews",
  o:"<p>Before recruiting anyone, learn from what already exists.</p>",
  k:["Desk research: past studies, support tickets, app-store reviews, sales and CS notes, industry reports","Competitive analysis: feature matrix, task walkthroughs, heuristic benchmarking of competitors","Expert reviews: heuristic evaluation, cognitive walkthrough, accessibility audit","Research repository: search previous insights before starting new studies","Social listening and community forums show real language and pain points"],
  ex:"300 support tickets coded in a day show '2FA lockout' as the top contact driver. The usability study then focuses on recovery flows.",
  m:["Copying competitors' patterns without knowing whether they work"],
  tip:"Tag support tickets with the same codes as your research insights, so the two can be compared over time.",go:["heur:0"]},
 {id:"rm-synth",t:"Synthesis: affinity, themes, insights, JTBD",
  o:"<p>Synthesis turns raw data into <b>insights</b>: true, non-obvious statements about people that lead to action.</p>",
  k:["<b>Affinity diagramming</b>: one observation per note → cluster bottom-up → name the clusters","<b>Thematic analysis</b>: code the data, review the codes, define themes, with transparent coding","<b>Insight statement</b>: observation + why it happens + implication ('Users … because … so we should …')","<b>Jobs to be done</b>: 'When [situation], I want to [motivation], so I can [outcome]'","<b>Opportunity solution tree</b> (continuous discovery): outcome → opportunities → solutions → experiments","Weight by frequency, severity and strategic fit; keep the link back to evidence"],
  ex:"Insight: 'Small-business owners check invoices on their phones between jobs, but invoice PDFs aren't readable on mobile, so payments are delayed. Design mobile-first invoice views.'",
  m:["Insights that are just observations ('Users found it confusing')","Synthesising alone, with no peer challenge"],
  tip:"Every insight should answer 'So what?'. If it doesn't change a decision, it's trivia."},
 {id:"rm-ops",t:"ResearchOps, continuous discovery & democratisation",
  o:"<p>Mature teams make research <b>repeatable, fast and shared</b>.</p>",
  k:["ResearchOps: recruiting panels, consent templates, tooling, a repository, a budget, governance","Continuous discovery: weekly touchpoints with customers by the product trio (PM, design, engineering)","Democratisation: train non-researchers to run simple studies with guardrails and templates; researchers own the complex ones","Repository: atomic insights tagged by product area and persona; searchable; linked to evidence","Measure research impact: decisions influenced, issues fixed, metrics moved"],
  ex:"A shared template plus a 1-hour training lets PMs run unmoderated first-click tests; researchers review the tasks before launch.",
  m:["Democratising without training, which produces biased studies at scale"],
  tip:"Keep a research roadmap aligned with the product roadmap, so research arrives before decisions are made, not after."}
]};

/* ---------------- STUDY NOTES: END-TO-END UX DESIGN ---------------- */
NOTES.process={icon:"🧩",title:"UX design process, end to end",intro:"From a fuzzy problem to a shipped, measured experience: framing, research artefacts, information architecture, flows, ideation, prototyping, interaction and content design, patterns, ethics, handoff and measurement.",sections:[
 {id:"ux-dd",t:"Design thinking & the Double Diamond",
  o:"<p>The UK Design Council's <b>Double Diamond</b> describes design as two rounds of <b>divergent</b> thinking (opening up options) followed by <b>convergent</b> thinking (narrowing down): first to find the right problem, then to find the right solution.</p>",
  k:["<b>Discover</b> (diverge): research to understand the problem space","<b>Define</b> (converge): synthesise into a clear problem statement / HMW","<b>Develop</b> (diverge): ideate, prototype and test many solutions","<b>Deliver</b> (converge): refine, build, launch, measure","It is <b>not linear</b>: teams loop back when testing reveals the problem was framed wrongly","Design thinking (IDEO/d.school): empathise → define → ideate → prototype → test"],
  ex:"The brief 'add a chatbot' → Discover shows that customers contact support because delivery ETAs are vague → Define: 'HMW give customers reliable delivery updates?' → Develop: live tracking, proactive SMS → Deliver.",
  m:["Jumping straight into Develop with a solution-shaped brief","Skipping Define, so ideation has no focus"],
  tip:"When you get a solution-shaped brief, ask 'What problem does this solve, and how do we know?'. It moves the team back to the first diamond.",go:["uxproc"]},
 {id:"ux-frame",t:"Problem framing & success metrics",
  o:"<p>A well-framed problem aligns the team and makes success measurable.</p>",
  k:["Problem statement: <i>[User] needs a way to [need] because [insight]. We'll know we've succeeded when [metric].</i>","<b>How Might We</b> questions turn insights into opportunity prompts, neither too broad nor too narrow","<b>Assumption mapping</b>: list assumptions; plot importance vs evidence; test the risky ones first","Define outcome metrics up front (task success, conversion, retention, support contacts)","Capture constraints (tech, legal, timeline) and non-goals"],
  ex:"'HMW help first-time renters understand the true monthly cost before they apply?' Success: a 30% drop in 'hidden fees' support tickets.",
  m:["HMW that embeds a solution ('HMW add a cost calculator')","No success metric, so the 'done' debate never ends"],
  tip:"Write the problem statement on the first slide of every review. It keeps the critique anchored."},
 {id:"ux-persona",t:"Personas, JTBD & empathy maps",
  o:"<p>These artefacts make research <b>usable</b> for the whole team by summarising who you design for and what they're trying to get done.</p>",
  k:["<b>Personas</b>: evidence-based archetypes with goals, behaviours, context, pain points and frustrations, not demographics trivia","<b>Proto-personas</b>: assumption-based, explicitly labelled, to be validated","<b>Jobs to be done</b>: focus on the progress people want, not who they are","<b>Empathy map</b>: says / thinks / does / feels, for one user or segment","Keep them few (3–5), named by behaviour ('The Planner', 'The Last-minute Booker'), and linked to evidence"],
  ex:"JTBD: 'When I'm booking travel for my team, I want to see total costs per person, so I can stay within budget without spreadsheets.'",
  m:["Personas invented in a workshop with no research","A persona poster that nobody uses in decisions"],
  tip:"Recruit for usability tests using persona behaviours, so the artefact and the research reinforce each other.",go:["uxproc"]},
 {id:"ux-journey",t:"Journey maps & service blueprints",
  o:"<p>A <b>journey map</b> visualises one persona's experience across stages and touchpoints, including emotions, pain points and opportunities. A <b>service blueprint</b> adds what happens behind the scenes to deliver that experience.</p>",
  k:["Journey map rows: stages → actions → touchpoints → thoughts → emotions (curve) → pain points → opportunities","Current-state maps diagnose; future-state maps envision","Service blueprint lanes: customer actions → frontstage (visible) → backstage (invisible) → support processes","Lines: interaction, visibility, internal interaction","Base it on research, not workshop guesses"],
  ex:"The emotion curve dips at 'Pre-trip' because check-in rules are unclear. The blueprint shows the airline's system sends the reminder after the check-in window opens.",
  m:["Maps of the ideal 'happy path' only","Mapping the organisation's process instead of the customer's experience"],
  tip:"Highlight the lowest emotional point and the moment of truth. Fix those first (the peak-end rule).",go:["uxproc"]},
 {id:"ux-ia",t:"Information architecture & navigation",
  o:"<p>Information architecture (IA) is the structural design of shared information environments: how content is <b>organised, labelled, navigated and searched</b> (Rosenfeld & Morville).</p>",
  k:["Organisation schemes: exact (alphabetical, chronological, geographic) and ambiguous (topic, task, audience)","Labelling: users' words (from interviews, search logs and card sorts), consistent, mutually exclusive","Navigation systems: global, local, contextual, utility, breadcrumbs, footer","Search: scoped, forgiving (typos, synonyms), useful zero-results pages","Breadth vs depth: moderately broad and shallow hierarchies usually perform best","Validate with card sorting (generate) → tree testing (validate) → first-click tests"],
  ex:"'Resources' as a menu label hides very different content (guides, pricing, API docs). Split it into user-language labels validated by tree testing.",
  m:["Mirroring the org chart in the navigation","Clever or branded labels nobody understands"],
  tip:"Audit search logs for top queries. They tell you which labels users actually need.",go:["methods"]},
 {id:"ux-flows",t:"User flows, task flows & wireflows",
  o:"<p>Flows map the <b>steps and decisions</b> needed to complete a task. They expose complexity, edge cases and dead ends before screens exist.</p>",
  k:["<b>Task flow</b>: one linear path for a single task","<b>User flow</b>: paths for a persona with decision points (diamonds), entry points and outcomes","<b>Wireflow</b>: flows built from low-fidelity screens","Include entry points (email, search, deep link), errors, empty states and alternative paths","Count steps and decisions; remove, merge or default them (Tesler's law)"],
  ex:"Mapping password reset reveals 3 dead ends: an expired link, a changed email address, and SSO accounts.",
  m:["Only mapping the happy path","Flows that never get updated after design changes"],
  tip:"Turn each flow's alternative paths into usability-test tasks and QA test cases."},
 {id:"ux-ideate",t:"Ideation & prioritisation",
  o:"<p>Generate many ideas, then converge on the most promising with explicit criteria.</p>",
  k:["Techniques: Crazy 8s, design studio (sketch → present → critique → iterate), SCAMPER, analogous inspiration","Quantity first; defer judgement; build on others' ideas","Converge: dot voting, then decide with criteria (not loudness)","Prioritise: impact/effort matrix, MoSCoW, <b>RICE</b> (weigh reach, impact and confidence against effort), Kano model","Turn chosen ideas into testable hypotheses: 'We believe [change] will [outcome] for [users]; we'll know when [metric]'"],
  ex:"RICE: idea A reaches many users but takes 4 weeks; idea B reaches fewer but takes 1 week. They come out about even, so test the cheaper B first.",
  m:["The HiPPO effect (highest-paid person's opinion) deciding everything"],
  tip:"Invite engineers to ideation. They often see the simplest feasible solution.",go:["uxproc"]},
 {id:"ux-fidelity",t:"Sketches, wireframes, mockups & prototypes",
  o:"<p>Fidelity should match the <b>question</b> you're trying to answer. Higher fidelity costs more and attracts feedback on polish rather than concept.</p>",
  k:["<b>Sketch</b>: minutes; explore many directions","<b>Wireframe</b> (low-fi): structure, layout, content priority; grey boxes","<b>Mockup</b> (high-fi static): visual design, real content, brand","<b>Prototype</b>: interactive, from clickable low-fi to coded high-fi; tests flows and interactions","Paper prototypes are still great for early concept tests","Use real content early: lorem ipsum hides content problems"],
  ex:"A team testing navigation labels uses a clickable wireframe; a team testing trust signals on checkout needs a high-fidelity mockup.",
  m:["Polishing visuals before the flow is validated","Testing a prototype whose dead ends invalidate the task"],
  tip:"Say explicitly in sessions: 'This is an early version, so nothing you say will hurt anyone.' Low fidelity invites honest feedback.",go:["figmaq"]},
 {id:"ux-ixd",t:"Interaction design & microinteractions",
  o:"<p>Interaction design shapes how a product <b>behaves</b>: what happens when people act, and how it communicates back.</p>",
  k:["The 5 dimensions of interaction design: words, visuals, physical objects/space, time, behaviour","Microinteractions (Dan Saffer): <b>trigger → rules → feedback → loops & modes</b>","Feedback within ~100 ms feels instant; over ~1 s needs a progress indicator; over ~10 s needs percent done or the option to background it","Motion: ~100–300 ms for most UI transitions on mobile; easing out for entering elements; respect prefers-reduced-motion","Direct manipulation, undo and forgiving interactions","States: idle, hover, focus, pressed, loading, success, error, disabled"],
  ex:"A 'Like' microinteraction: trigger (tap) → rules (toggle; count +1) → feedback (heart fills, haptic, count animates) → loop (stays liked; tap again to undo).",
  m:["Decorative animation that delays the task","Optimistic UI with no rollback when the server fails"],
  tip:"In tests, watch for double taps and repeated clicks. They mean feedback was too slow or too subtle."},
 {id:"ux-content",t:"Content design & UX writing",
  o:"<p>Words are interface. Content design makes copy <b>clear, concise, useful and human</b>, at the moment people need it.</p>",
  k:["Front-load key words; one idea per sentence; plain language (aim for a reading age of about 9–12)","Buttons: specific verbs that say what happens ('Pay ₹4,999', 'Download invoice'), not 'Submit' or 'OK'","Error messages: what happened + why + how to fix, without blame and without codes","Voice stays consistent; tone adapts to context (celebratory vs serious)","Consistent terminology (a content style guide plus a glossary)","Inclusive language; avoid idioms for global and translated audiences; leave space for 30–40% longer translations"],
  ex:"'Error 422: invalid input' → 'Enter a 6-digit PIN code, like 560001.'",
  m:["Writing copy last, inside an already-fixed layout","Clever microcopy that obscures meaning"],
  tip:"Highlighter test: give participants the copy on paper; green = clear, pink = confusing. It's fast and revealing.",go:["ethics:0"]},
 {id:"ux-forms",t:"Form design best practices",
  o:"<p>Forms are where users give you value (money, data, commitment), and where most friction lives.</p>",
  k:["Single column; logical grouping; ask only what you need (justify every field)","Labels above fields, always visible, never placeholder-only","Mark optional fields (or required ones) clearly and consistently","Right input types and autocomplete attributes (email, tel, one-time-code, postal-code)","Inline validation after the field loses focus (not on every keystroke); success cues for complex fields","Errors: next to the field and summarised at the top, in plain language, with input preserved","Don't split phone or card numbers into multiple boxes; accept flexible formats (Postel's law)","Primary action clearly distinguished; no reset/clear buttons"],
  ex:"Adding autocomplete='one-time-code' and inputmode='numeric' to the OTP field roughly halves OTP entry time on mobile.",
  m:["Placeholder as label","Errors shown only after submit, at the top, with all fields cleared"],
  tip:"Time a form-filling task with password managers and autofill on, and off. Both must work.",go:["ethics:0","a11y:0"]},
 {id:"ux-patterns",t:"Core UI patterns & states",
  o:"<p>Patterns are proven solutions to recurring problems. Use them, test them, and design every state.</p>",
  k:["Navigation: tab bar/nav bar, rail, drawer, breadcrumbs, mega menu, priority+","Search & filtering: autocomplete, recent searches, facets with counts, applied-filter chips, clear all","Tables & lists: sorting, sticky headers, bulk actions with a selection count, pagination vs infinite scroll","Onboarding: progressive, contextual, skippable; prefer learn-by-doing over tours","Feedback: toasts/snackbars (brief), banners (persistent), dialogs (blocking, used sparingly), inline messages","<b>States</b>: empty (first use, no results, cleared), loading (skeletons), partial, error, success, offline"],
  ex:"An empty dashboard state with 'Connect your bank to see spending' plus one primary button converts far better than an empty chart with zeros.",
  m:["Designing only the 'full data' state","Infinite scroll on pages with a footer or where people need to return to a position"],
  tip:"In design QA, ask for the empty, loading, error and very-long-content state of every new screen.",go:["ui:1"]},
 {id:"ux-dataviz",t:"Data visualisation & dashboards",
  o:"<p>Good dashboards answer specific questions at a glance and support drill-down for detail.</p>",
  k:["Start from the questions and decisions users make; one dashboard per audience","Choose the chart for the task: comparison → bars; trend → lines; part-to-whole → stacked bars (pie only for ≤3 parts); distribution → histogram","Highlight what matters: the KPI, its target, the trend and the context (vs last period)","Accessible: not colour-only; direct labels; sufficient contrast; data tables available","Sort bars meaningfully; start bar axes at zero; avoid 3D charts and dual axes"],
  ex:"12 equally weighted KPIs → 3 headline KPIs with sparklines and targets, the rest one click away.",
  m:["Decoration (3D, gradients) that distorts the data","Rainbow palettes with no meaning"],
  tip:"Run a '10-second question' test: 'Is revenue on track this month?' If people can't answer in 10 seconds, the dashboard needs work."},
 {id:"ux-ethics",t:"Dark patterns & ethical design",
  o:"<p><b>Deceptive (dark) patterns</b> trick or pressure people into choices they wouldn't otherwise make. They erode trust, and many are now <b>illegal</b>: for example under the EU Digital Services Act and consumer-protection law, and India's Guidelines for Prevention and Regulation of Dark Patterns (2023), which list 13 specified patterns.</p>",
  k:["<b>Confirmshaming</b>: guilt-tripping decline copy ('No thanks, I don't like saving money')","<b>Sneak into basket</b>: pre-selected add-ons","<b>Drip pricing / hidden costs</b>: fees revealed late in checkout","<b>False urgency / scarcity</b>: fake timers, 'only 1 left' that isn't true","<b>Roach motel / obstruction</b>: easy to join, hard to cancel","<b>Trick questions</b>: confusing double negatives in opt-ins","<b>Disguised ads, nagging, forced action, subscription traps</b>","Ethical alternative: transparent pricing, opt-in by default, symmetric choices (cancel as easy as join), honest urgency"],
  ex:"Pre-checked 'Add travel insurance ₹299' → unchecked by default, with a neutral 'Add insurance' / 'No insurance' choice.",
  m:["Measuring short-term conversion while ignoring refunds, complaints and churn"],
  tip:"Add 'deceptive pattern check' to your heuristic review. Testers are often the last line of defence for users.",go:["ethics:0"]},
 {id:"ux-handoff",t:"Handoff, design QA & launch",
  o:"<p>Great designs fail in implementation without collaboration. Handoff is a <b>process</b>, not a moment.</p>",
  k:["Involve engineers early (feasibility, effort, edge cases)","Specs: Dev Mode, annotations (behaviour, states, limits), tokens, components and accessibility notes","Acceptance criteria per story, including UX and accessibility criteria","Design QA before release: spacing, tokens, states, responsive behaviour, content, accessibility","Launch plan: feature flags, staged rollout, analytics events, a feedback channel"],
  ex:"Acceptance criterion: 'Error message appears below the field, is announced by screen readers, and the input value is kept.'",
  m:["Throwing designs over the wall","Testing only after release"],
  tip:"Pair a designer, a developer and a tester for a 30-minute 'bug bash' on staging before every release.",go:["figmaq"]},
 {id:"ux-measure",t:"Measuring UX: HEART, goals & iteration",
  o:"<p>Measure whether the experience actually improved, then iterate. Google's <b>HEART</b> framework, with <b>Goals → Signals → Metrics</b>, links UX to product outcomes.</p>",
  k:["<b>H</b>appiness (satisfaction, SUS, NPS) · <b>E</b>ngagement (frequency, depth) · <b>A</b>doption (new users of a feature) · <b>R</b>etention (users returning) · <b>T</b>ask success (completion, time, errors)","For each: goal → signal (behaviour that indicates it) → metric","Combine behavioural (analytics) and attitudinal (surveys) data with periodic usability benchmarks","North-star metric plus guardrail metrics (e.g. conversion up, refunds not up)","Close the loop: measure → learn → iterate (build-measure-learn)"],
  ex:"Goal: people find answers without contacting support → Signal: self-serve article views followed by no ticket → Metric: support-contact rate per 1,000 orders.",
  m:["Vanity metrics such as page views and time on site (more time isn't always better)"],
  tip:"Benchmark key tasks before a redesign. Without a baseline, you can't prove improvement.",go:["stats"]},
 {id:"ux-agile",t:"UX in agile teams",
  o:"<p>UX fits into agile delivery through <b>dual-track</b> working: discovery runs a sprint or two ahead of delivery, continuously.</p>",
  k:["Dual-track agile: a discovery track (research, prototypes, tests) feeding a delivery track (build)","Lean UX: outcomes over outputs, hypotheses, MVPs and experiments, collaborative design","Definition of Ready includes validated design and acceptance criteria; Definition of Done includes design QA and accessibility","Design system components speed up delivery and consistency","Regular research cadence (e.g. 'test Thursdays') keeps evidence flowing"],
  ex:"Every Thursday, 3 sessions test whatever is in progress. Findings are triaged on Friday into next sprint's backlog.",
  m:["UX as a phase at the start (big design up front) or end (polish)"],
  tip:"Keep a 'UX debt' backlog label, and report its trend in retros so it gets prioritised.",go:["uxproc"]}
]};
NOTE_ORDER.splice(1,0,"research","process");

/* ---------------- HUNT: ETHICS & CONTENT AUDIT ---------------- */
const ETH={
  P1:{n:"Confirmshaming",d:"Guilt-tripping or shaming language on the decline option."},
  P2:{n:"Sneak into basket",d:"Pre-selected add-ons or opt-ins the user didn't choose."},
  P3:{n:"Hidden costs / drip pricing",d:"Mandatory fees revealed late, not in the headline price."},
  P4:{n:"False urgency / scarcity",d:"Fake timers, invented demand or 'only 1 left' pressure."},
  P5:{n:"Unhelpful error message",d:"Codes or blame with no explanation of how to fix it."},
  P6:{n:"Placeholder-only labels",d:"Field labels that disappear as soon as people type."},
  P7:{n:"Vague action labels",d:"Generic buttons ('Submit', 'OK') that don't say what happens."},
  P8:{n:"Roach motel / obstruction",d:"Easy to get in, deliberately hard to get out (e.g. cancelling)."},
  P9:{n:"Jargon & system language",d:"Internal terms and technical wording instead of the user's words."}};
Object.assign(HICON,{P1:"😔",P2:"🛒",P3:"💸",P4:"⏳",P5:"⚠️",P6:"🏷️",P7:"🔘",P8:"🪤",P9:"🤖"});
HUNTS.ethics={title:"Ethics & Content Audit",icon:"⚖️",cats:ETH,catLabel:"Which deceptive pattern or content problem is this?",
  type:"Ethics & content audit",mi:"⚖️",noun:"pattern",cheat:"Patterns",q:"Which deceptive pattern or content problem is this?",
  coach:"Ethics & content audit. You're reviewing a checkout before launch. Hunt for <b>deceptive patterns</b> (which can be illegal) and <b>content or form problems</b>. Click each one and name it.",
  blurb:"Find dark patterns and content problems in a flight checkout.",
  levels:[{name:"FlyNow Checkout",pro:true,
   brief:"Legal and the CX team asked for an audit before launch. Find all 7 deceptive patterns and content problems in this flight checkout.",
   html:`<div class="mk" style="max-width:600px">
 <div class="mk-top" style="background:#0f172a;color:#fff"><b>✈ FlyNow</b><span class="mk-small" style="color:#cbd5e1">Step 3 of 3 · Payment</span></div>
 <div class="mk-body" style="gap:10px">
  <div data-hs="urg" style="background:#fee2e2;color:#991b1b;border-radius:8px;padding:8px 10px;font-weight:700;font-size:13px">⏳ Hurry! Only 1 seat left at this price · 14 people are viewing this flight · 04:59</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap">
   <div data-hs="ph" style="flex:1;min-width:160px;display:flex;flex-direction:column;gap:6px"><span class="mk-in" style="color:#9ca3af">Full name</span><span class="mk-in" style="color:#111">9876543210</span><span class="mk-in" style="color:#9ca3af">Email</span></div>
   <div style="flex:1;min-width:180px;border:1px solid #e5e7eb;border-radius:8px;padding:8px;font-size:13px">
    <div data-hs="ins" style="display:flex;gap:6px;align-items:flex-start"><span style="font-size:15px">☑</span><span>Add Travel Protect insurance <b>₹299</b></span></div>
    <div data-hs="shame" style="margin-top:6px;font-size:11.5px;color:#6b7280;text-decoration:underline">No thanks, I'm fine risking my whole trip</div>
   </div></div>
  <div data-hs="err" style="background:#fff7ed;border:1px solid #fdba74;color:#9a3412;border-radius:6px;padding:6px 9px;font:12px ui-monospace,Menlo,monospace">ERR_PAYLOAD_422: field validation failed (pnr_contact)</div>
  <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap">
   <div data-hs="fee"><div style="font-size:20px;font-weight:800">₹4,999</div><div style="font-size:9px;color:#9ca3af">+ ₹649 convenience & processing fee applied at payment</div></div>
   <span class="mk-btn" style="background:#2563eb">Pay ₹4,999</span></div>
  <div data-hs="cancel" class="mk-small" style="border-top:1px solid #e5e7eb;padding-top:6px">Joined FlyNow Plus with one tap? To cancel membership, call our helpline (Mon–Fri, 10am–4pm) or send a written request by post.</div>
 </div></div>`,
   issues:{
    urg:{a:"P4",t:"Fake countdown and invented demand",x:"A resetting 5-minute timer and unverifiable 'viewing' counts pressure people into rushing. False urgency is a named deceptive pattern in India's 2023 guidelines and under consumer law elsewhere. Fix: show real, verifiable availability only, with no fake timers."},
    ph:{a:"P6",alt:["P9"],t:"Placeholder-only labels",x:"Once typed, the label disappears: here the phone number sits where 'Full name' was, and nobody can tell which field is which. It's also an accessibility failure (labels, 3.3.2). Fix: persistent visible labels above each field, plus autocomplete attributes."},
    ins:{a:"P2",t:"Insurance pre-selected",x:"Pre-checking a paid add-on (sneak into basket) adds cost the user didn't choose. Fix: unchecked by default, with a neutral explicit choice ('Add insurance ₹299' / 'No insurance')."},
    shame:{a:"P1",t:"Guilt-tripping decline copy",x:"'I'm fine risking my whole trip' shames the decline choice (confirmshaming). Fix: neutral, symmetric options with equal visual weight."},
    err:{a:"P5",alt:["P9"],t:"System error shown to customers",x:"An error code and internal field name, with no explanation of what to fix. Fix: say what happened and how to fix it, next to the field: 'Enter a 10-digit mobile number so we can send your booking updates.'"},
    fee:{a:"P3",t:"Mandatory fee hidden in the small print",x:"The headline and the button say ₹4,999 while a mandatory ₹649 fee is added at payment (drip pricing). Fix: show the full price including mandatory fees from the first step, and on the button."},
    cancel:{a:"P8",t:"Join in one tap, cancel by post",x:"Asymmetric effort: signing up is one tap, cancelling needs phone calls in office hours or a letter (roach motel / obstruction). Fix: cancel online in as few steps as it took to join."}
   }}]};

/* ---------------- QUIZZES ---------------- */
QUIZZES.methods={title:"Research Methods Lab",icon:"🔬",blurb:"Pick the right method for real product questions: interviews, diaries, card sorts, tree tests, surveys, analytics and more.",
 qs:[
  {q:"A team is redesigning navigation for a 600-page help centre and wants to know how customers group topics. They have no proposed structure yet. Best first method?",opts:["Open card sort (~15–30 participants), then tree test the resulting structure","A/B test two navigation menus","Survey asking which menu labels people like","Eye tracking on the current homepage"],a:0,x:"Open card sorting reveals mental models when no structure exists; tree testing then validates it. A/B needs built variants and traffic."},
  {q:"You have two candidate IA trees and need evidence about which lets people find things faster, before any visual design exists.",opts:["Tree test both trees with ~50 participants each on the same tasks, comparing success and directness","Closed card sort with 5 people","Five-second test","Stakeholder vote"],a:0,x:"Tree testing isolates structure and labels from visual design. Compare success, directness and first clicks."},
  {q:"A banking app wants to understand how people's saving habits change over the first month after opening an account.",opts:["Diary study (~10–15 participants, 3–4 weeks) followed by debrief interviews","One-hour usability test","Survey at sign-up","Heuristic evaluation"],a:0,x:"Behaviour over time in its natural context is exactly what diary studies capture."},
  {q:"Analytics show 40% of users drop off at the address step of checkout. What should you do next to learn why?",opts:["Watch session replays of drop-offs and run moderated usability tests focused on the address step","Ship a new design immediately","Survey all users about checkout satisfaction","Run a card sort"],a:0,x:"Analytics tells you where; qualitative methods tell you why. Then design and validate a fix."},
  {q:"Marketing asks: 'Do visitors understand what our product does from the homepage?'",opts:["5-second test: show the page briefly, then ask what the product does and who it's for","Diary study","Tree test","Contextual inquiry"],a:0,x:"First impressions and message clarity are exactly what 5-second tests measure."},
  {q:"A B2B tool is used by warehouse supervisors on noisy floors with gloves on. The team has never seen them work.",opts:["Contextual inquiry: observe and interview supervisors on the warehouse floor during real shifts","Remote unmoderated test from home","Online survey","Focus group in the office"],a:0,x:"Context (noise, gloves, interruptions) shapes needs that interviews and lab tests will miss."},
  {q:"Which survey question is best?",opts:["'In the past 30 days, how many times did you order groceries online?' (0 / 1–2 / 3–5 / 6+)","'How much do you love our fast and easy app?'","'Would you use a feature that predicts your groceries?'","'Don't you agree that delivery fees are too high?'"],a:0,x:"Specific, behavioural, time-bounded and neutral. The others are leading, double-barrelled or hypothetical."},
  {q:"Your interview guide says: 'Would you pay ₹199/month for premium?' Better approach?",opts:["Ask about past behaviour: 'Tell me about the last time you paid for an app or upgrade. What made it worth it?', then validate pricing with behavioural tests","Keep it, since direct questions are clearest","Ask them to rate the price 1–10","Remove all pricing topics"],a:0,x:"Stated intent to pay is unreliable (hypothetical bias). Past behaviour and real commitment tests (fake-door, pre-orders) are stronger."},
  {q:"After 12 interviews, how should the team synthesise?",opts:["Collaborative affinity mapping of individual observations, then insight statements (observation → why → implication) linked to evidence","Each person writes their favourite quotes on a slide","Count how often each feature was requested and build the top 3","The researcher writes conclusions alone from memory"],a:0,x:"Bottom-up clustering with peers reduces bias; insights must be actionable and traceable to evidence."},
  {q:"You need to measure whether the new checkout is easier than the old one, with numbers for leadership.",opts:["A summative benchmark: same tasks on both versions with enough participants, measuring success, time, errors and SEQ, with confidence intervals","5 moderated think-aloud sessions on the new version only","A preference survey showing both screenshots","A heuristic evaluation"],a:0,x:"Comparative, quantitative questions need a summative design, a sufficient sample and intervals."},
  {q:"Which pairing best triangulates a decision about a struggling onboarding flow?",opts:["Funnel analytics (what/where) + moderated usability tests (why) + a post-onboarding SEQ survey (how hard it feels)","Two surveys","Three A/B tests at once","Card sort + tree test"],a:0,x:"Combine behavioural-quant, behavioural-qual and attitudinal data for a robust picture."},
  {q:"A PM wants to run research weekly without a researcher on every study. What's the healthiest setup?",opts:["Democratise with guardrails: templates, training, researcher review of plans for simple studies; researchers lead complex ones; insights go to a shared repository","Let anyone run any study with no review","Ban non-researchers from talking to users","Outsource all research to an agency"],a:0,x:"ResearchOps and continuous discovery scale learning while protecting quality."}
 ]};
QUIZZES.uxproc={title:"End-to-End UX",icon:"🧩",blurb:"Double Diamond, problem framing, personas, journeys, IA, flows, fidelity, interaction and content design, forms, ethics and HEART.",
 qs:[
  {q:"A stakeholder brief says: 'Build a chatbot to reduce support calls.' What's the best first move?",opts:["Go back to the first diamond: research why customers contact support, then frame the problem before choosing a solution","Start designing chatbot conversation flows","Benchmark competitor chatbots' visual design","Run an A/B test of two chatbot avatars"],a:0,x:"Solution-shaped briefs skip Discover/Define. The real driver (e.g. unclear delivery ETAs) may need a different solution."},
  {q:"Which is the best 'How Might We' statement?",opts:["How might we help first-time renters understand the true monthly cost before they apply?","How might we add a cost calculator to the listing page?","How might we improve the app?","How might we redesign everything?"],a:0,x:"Good HMWs are grounded in an insight, neither too narrow (a solution) nor too broad."},
  {q:"What distinguishes a service blueprint from a journey map?",opts:["The blueprint adds frontstage, backstage and support processes behind the customer's journey, with a line of visibility","Blueprints are only for physical products","Journey maps are quantitative; blueprints are qualitative","There's no difference"],a:0,x:"Blueprints show how the organisation delivers each step, revealing root causes of pain points."},
  {q:"Which persona practice is most useful?",opts:["A few behaviour-based personas grounded in research, used to recruit participants and to evaluate designs","20 personas with favourite colours and pet names","Proto-personas presented as validated research","One persona representing 'everyone'"],a:0,x:"Personas are decision tools: few, evidence-based, behaviour-focused, and actively used."},
  {q:"The team wants to test whether users understand the new navigation labels next week. What fidelity is enough?",opts:["A clickable low-fidelity wireframe or a tree test: visual polish isn't needed to test labels and structure","A pixel-perfect coded prototype","A brand mood board","A full production build"],a:0,x:"Match fidelity to the question. Higher fidelity adds cost and distracts from structural feedback."},
  {q:"Which microinteraction breakdown is correct (Dan Saffer)?",opts:["Trigger → rules → feedback → loops & modes","Hover → click → toast → done","Idea → sketch → prototype → test","Discover → define → develop → deliver"],a:0,x:"Microinteractions have a trigger, rules for what happens, feedback, and loops/modes for how they change over time."},
  {q:"Best error message for an invalid phone number?",opts:["'Enter a 10-digit mobile number, like 98765 43210.' shown next to the field, with the input kept","'Error 422: invalid input'","'Oops! Something went wrong 😅'","'You entered it wrong.'"],a:0,x:"Say what's wrong and how to fix it, near the field, in plain language, without blame or codes."},
  {q:"Which form decision is best practice?",opts:["Visible labels above single-column fields, with autocomplete attributes and inline validation after the field loses focus","Placeholder text as labels to save space","Validate on every keystroke from the first character","Split the phone number into 3 boxes"],a:0,x:"Persistent labels, single column, autofill-friendly fields and well-timed validation reduce errors and effort."},
  {q:"A checkout pre-checks 'Add insurance ₹299' and labels the opt-out 'No thanks, I'll risk my trip'. Which patterns are these?",opts:["Sneak into basket and confirmshaming, both deceptive patterns (and potentially unlawful)","Good upselling practice","Progressive disclosure","Hick's law"],a:0,x:"Use unchecked, neutral, symmetric choices instead."},
  {q:"In Google's HEART framework, what does the 'T' stand for, and how is it measured?",opts:["Task success: completion rate, time on task, error rate","Traffic: page views","Trust: NPS only","Time on site: more is always better"],a:0,x:"HEART = Happiness, Engagement, Adoption, Retention, Task success, each mapped through goals → signals → metrics."},
  {q:"Two ideas come out about even on RICE, but idea B needs a quarter of the effort. What's a sensible next step?",opts:["Test the cheaper idea B first, then revisit A with what you learn","Always pick the idea with the bigger reach","Build both at once","Ignore effort; only impact matters"],a:0,x:"RICE weighs reach, impact and confidence against effort. When ideas are close, cheaper experiments come first."},
  {q:"How does UX research best fit into an agile delivery team?",opts:["Dual-track: continuous discovery runs ahead of delivery, with a regular testing cadence feeding the backlog","Only at the start of the project (big design up front)","Only after launch","Research happens only when there's spare time"],a:0,x:"Dual-track agile keeps evidence flowing into each sprint without blocking delivery."}
 ]};

/* ---------------- MISSIONS, CHAPTER, SKILL, BADGES, EXAM ---------------- */
(function wireUX(){
  // New chapter "UX Design Process" after Figma Essentials (index 3)
  CHAPTERS.splice(3,0,{n:"UX Design Process",c:"#ea580c",d:"End to end: framing, journeys, IA, flows, fidelity, content, ethics, measurement"});
  MISSIONS.forEach(m=>{ if(m.ch>=3) m.ch++; });
  const afterFig=MISSIONS.findIndex(m=>m.id==="figma:0")+1;
  MISSIONS.splice(afterFig,0,
   {id:"uxproc",kind:"quiz",mod:"uxproc",ch:3,skill:"uxp",mins:7,learn:["Double Diamond, HMW, personas, journeys and blueprints","IA, flows, fidelity, microinteractions, content and forms","Dark patterns, RICE prioritisation, HEART metrics, dual-track agile"]},
   {id:"ethics:0",kind:"hunt",mod:"ethics",li:0,ch:3,skill:"uxp",mins:6,learn:["Spot deceptive patterns before launch","Content and form problems: labels, errors, drip pricing"]});
  // Research Methods Lab opens the Study Design chapter (now index 4)
  const sd=MISSIONS.findIndex(m=>m.ch===4);
  MISSIONS.splice(sd,0,{id:"methods",kind:"quiz",mod:"methods",ch:4,skill:"design",mins:7,learn:["Choose the right method for the question","Interviews, diaries, card sorts, tree tests, surveys, analytics","Synthesis, triangulation and ResearchOps"]});
  const s=Object.assign({},SKILLS); for(const k in SKILLS) delete SKILLS[k];
  Object.assign(SKILLS,{heur:s.heur,ui:s.ui,figma:s.figma,uxp:"UX process"},s);
  BADGES.splice(BADGES.findIndex(b=>b.id==="figma")+1,0,
   {id:"uxproc",e:"🧩",n:"End-to-End Designer",d:"Clear the Ethics & Content Audit and 80%+ in End-to-End UX"},
   {id:"methods",e:"🔬",n:"Method Master",d:"80%+ in the Research Methods Lab"});
  TIPS.push("Match the method to the question: analytics for where, usability tests for why, surveys for how many.",
            "Solution-shaped brief? Ask 'What problem does this solve, and how do we know?'. That's the first diamond.");
  EXAM_RECIPE.push(["quiz","methods",1],["quiz","uxproc",1],["hunt","ethics",1]);
  EXAM_N=EXAM_RECIPE.reduce((a,r)=>a+r[2],0);
  MISSIONS.find(m=>m.id==="exam").learn[0]=`${EXAM_N} mixed questions across every chapter`;
})();
