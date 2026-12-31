/* =====================================================================
   GLOSSARY: abbreviations and jargon, auto-linked in the Handbook.
   t term · f full form (optional) · d meaning · c category · s section id
   al aliases · cs case-sensitive match (for short abbreviations)
   ===================================================================== */
const GLOSSARY=[
/* ---- Research & testing ---- */
{t:"UX",f:"User Experience",c:"Research",cs:1,d:"Everything a person experiences when using a product or service: usefulness, usability, accessibility, desirability, trust and support, before, during and after use.",s:"fd-what"},
{t:"UI",f:"User Interface",c:"UI",cs:1,d:"The visual and interactive layer people use to operate a product: screens, controls, text, icons and feedback.",s:"ui-hier"},
{t:"Usability",c:"Research",d:"How effectively, efficiently and satisfyingly specific users can achieve specific goals in a specific context (ISO 9241-11).",s:"fd-what"},
{t:"Usability testing",c:"Research",d:"Watching representative users attempt realistic tasks with a product to find where and why it fails them.",s:"fd-what"},
{t:"Heuristic evaluation",c:"Research",al:["expert review"],d:"An inspection method where 3–5 evaluators independently check an interface against recognised principles (heuristics), such as Nielsen's 10.",s:"he-method"},
{t:"Heuristic",c:"Research",d:"A rule of thumb used to judge an interface, e.g. 'Visibility of system status'. Not a strict rule, but a reliable guide.",s:"he-1-3"},
{t:"Cognitive walkthrough",c:"Research",d:"An expert method that steps through a task asking: will users know what to do, see how to do it, and understand the feedback?",s:"he-method"},
{t:"Think-aloud",c:"Research",al:["think aloud"],d:"Participants say what they are thinking while they work (concurrent), or while reviewing a recording afterwards (retrospective).",s:"se-think"},
{t:"Moderated",c:"Research",d:"A study where a facilitator is present (in person or remote) and can probe and clarify in real time.",s:"rm-usab"},
{t:"Unmoderated",c:"Research",d:"A self-guided study run through a tool with no facilitator. Fast and scalable, but nobody can probe or clarify.",s:"sd-unmod"},
{t:"Formative",c:"Research",d:"Research to find and fix problems while a design is being shaped: small samples, qualitative, iterative.",s:"fd-types"},
{t:"Summative",c:"Research",d:"Research to measure or benchmark a finished design: larger samples, predefined metrics, statistics.",s:"fd-types"},
{t:"Generative research",c:"Research",al:["generative"],d:"Research that discovers needs, behaviours and opportunities before solutions exist (e.g. interviews, field studies).",s:"fd-types"},
{t:"Evaluative research",c:"Research",al:["evaluative"],d:"Research that assesses how well a design works (e.g. usability tests, tree tests).",s:"fd-types"},
{t:"Attitudinal",c:"Research",d:"About what people say: opinions, beliefs, stated preferences (surveys, interviews).",s:"fd-types"},
{t:"Behavioural",c:"Research",al:["behavioral"],d:"About what people actually do (usability tests, analytics, field observation).",s:"fd-types"},
{t:"Qualitative",c:"Research",d:"Non-numeric data (observations, quotes) that explains why and how. Usually small samples.",s:"fd-types"},
{t:"Quantitative",c:"Research",d:"Numeric data that measures how many or how much. Needs larger samples and statistics.",s:"fd-types"},
{t:"Triangulation",c:"Research",al:["triangulate"],d:"Combining several methods or data sources to answer one question, so the weaknesses of each are covered.",s:"fd-types"},
{t:"Screener",c:"Research",d:"A short questionnaire that qualifies (or excludes) potential participants based on behaviours and criteria.",s:"sd-recruit"},
{t:"Research question",c:"Research",d:"The specific thing a study must answer to inform a decision, e.g. 'Can first-time users set up a recurring payment unaided?'",s:"sd-rq"},
{t:"Test plan",c:"Research",d:"A document covering why, what, who and how: goals, research questions, method, participants, tasks, metrics, logistics.",s:"sd-rq"},
{t:"Pilot",c:"Research",d:"A dry run of a study (script, tasks, prototype, tools) before real sessions, to catch problems early.",s:"fd-process"},
{t:"Persona",c:"Process",d:"An evidence-based archetype of a user segment: goals, behaviours, context, pain points. Used to make decisions and recruit.",s:"ux-persona"},
{t:"Proto-persona",c:"Process",d:"An assumption-based persona created before research. It must be labelled as such and validated.",s:"ux-persona"},
{t:"JTBD",f:"Jobs to be done",c:"Process",cs:1,al:["jobs to be done"],d:"A framing that focuses on the progress people want to make: 'When [situation], I want to [motivation], so I can [outcome].'",s:"ux-persona"},
{t:"Empathy map",c:"Process",d:"A canvas summarising what a user says, thinks, does and feels.",s:"ux-persona"},
{t:"Journey map",c:"Process",al:["journey mapping"],d:"A visual of one persona's experience across stages: actions, touchpoints, emotions, pain points and opportunities.",s:"ux-journey"},
{t:"Service blueprint",c:"Process",d:"A journey map extended with frontstage, backstage and support processes, showing how the organisation delivers each step.",s:"ux-journey"},
{t:"Touchpoint",c:"Process",d:"Any point where a person interacts with a product or service: app screen, email, call centre, store.",s:"ux-journey"},
{t:"Backstage",c:"Process",al:["frontstage"],d:"In a service blueprint: frontstage = what the customer sees; backstage = staff and system actions they don't see.",s:"ux-journey"},
{t:"Affinity mapping",c:"Research",al:["affinity diagram","affinity diagramming"],d:"Clustering individual observations (one per note) bottom-up into themes during synthesis.",s:"rm-synth"},
{t:"Thematic analysis",c:"Research",d:"Systematically coding qualitative data and grouping the codes into themes.",s:"rm-synth"},
{t:"Insight",c:"Research",d:"A true, non-obvious statement about people that leads to action: observation + why it happens + implication.",s:"rm-synth"},
{t:"Synthesis",c:"Research",d:"Turning raw research data into findings and insights (affinity mapping, themes, frequency, severity).",s:"se-synth"},
{t:"Card sorting",c:"Research",al:["card sort"],d:"Participants group content cards into categories. Open = they name groups; closed = groups are given. Reveals mental models for IA.",s:"rm-cardsort"},
{t:"Tree testing",c:"Research",al:["tree test"],d:"Participants find items in a text-only hierarchy, testing IA and labels without visual design.",s:"rm-tree"},
{t:"Directness",c:"Metrics",d:"In tree testing: the share of participants who reached the answer without backtracking.",s:"rm-tree"},
{t:"First-click test",c:"Research",d:"Asks where people would click first to complete a task. Correct first clicks strongly predict task success.",s:"rm-quick"},
{t:"5-second test",c:"Research",al:["five-second test"],d:"Shows a design for 5 seconds, then asks what people remember or understood. Tests clarity and first impressions.",s:"rm-quick"},
{t:"Preference test",c:"Research",d:"Participants choose between design options and explain why. Preference is not the same as performance.",s:"rm-quick"},
{t:"Diary study",c:"Research",d:"Participants log experiences over days or weeks in their real context.",s:"rm-diary"},
{t:"Contextual inquiry",c:"Research",d:"Observing and interviewing people in their real environment while they do real work.",s:"rm-context"},
{t:"Ethnography",c:"Research",d:"Immersive observation of people in their natural setting to understand culture and behaviour.",s:"rm-context"},
{t:"Focus group",c:"Research",d:"A moderated group discussion. Useful for attitudes and language, poor for usability (groupthink, no behaviour).",s:"fd-types"},
{t:"A/B test",c:"Metrics",al:["A/B testing","split test"],d:"A live experiment that randomly shows variants to users and compares a predefined metric.",s:"st-ab"},
{t:"Funnel",c:"Metrics",d:"The sequence of steps toward a goal (e.g. cart → address → payment) with drop-off at each step.",s:"rm-analytics"},
{t:"Cohort",c:"Metrics",d:"A group of users who share a characteristic or start date, tracked over time (e.g. retention).",s:"rm-analytics"},
{t:"Heatmap",c:"Metrics",d:"A visual of where users click, move or scroll, aggregated across sessions.",s:"rm-analytics"},
{t:"Session replay",c:"Metrics",al:["session replays"],d:"A recording of a real user's session on the live product. Mask personal data.",s:"rm-analytics"},
{t:"RITE",f:"Rapid Iterative Testing and Evaluation",c:"Research",cs:1,d:"Usability testing where issues are fixed between sessions as soon as they're clear.",s:"rm-usab"},
{t:"Guerrilla testing",c:"Research",al:["guerrilla"],d:"Quick, informal tests with passers-by (cafés, hallways). Cheap but less representative.",s:"rm-usab"},
{t:"Counterbalancing",c:"Research",al:["counterbalance"],d:"Varying the order of conditions across participants (e.g. half see A first) to cancel out order and learning effects.",s:"sd-designs"},
{t:"Latin square",c:"Research",d:"An ordering scheme for 3+ conditions in which each appears in each position equally often.",s:"sd-designs"},
{t:"Within-subjects",c:"Research",d:"Each participant experiences all versions. Needs fewer people, but requires counterbalancing.",s:"sd-designs"},
{t:"Between-subjects",c:"Research",d:"Each participant experiences only one version. No carry-over effects, but needs more people.",s:"sd-designs"},
{t:"Hawthorne effect",c:"Research",d:"People change their behaviour because they know they're being observed.",s:"sd-bias"},
{t:"Confirmation bias",c:"Research",d:"Noticing and favouring evidence that supports what you already believe.",s:"sd-bias"},
{t:"Social desirability",c:"Research",d:"Participants answer in ways that make them look good, or that they think you want to hear.",s:"sd-bias"},
{t:"Leading question",c:"Research",d:"A question whose wording suggests the answer, e.g. 'Wasn't that easy?'",s:"sd-bias"},
{t:"Double-barrelled",c:"Research",al:["double-barreled"],d:"A question that asks two things at once ('fast and easy'), so the answer is ambiguous.",s:"rm-survey"},
{t:"Hypothetical bias",c:"Research",d:"The gap between what people say they would do ('I'd pay ₹499') and what they actually do.",s:"sd-bias"},
{t:"Saturation",c:"Research",d:"The point in qualitative research where new sessions stop revealing new themes.",s:"rm-interview"},
{t:"ResearchOps",f:"Research Operations",c:"Research",d:"The people, processes and tools that make research repeatable and scalable: recruiting, consent, repository, tooling.",s:"rm-ops"},
{t:"Research repository",c:"Research",d:"A searchable store of research insights and evidence, tagged so teams can reuse past learning.",s:"rm-ops"},
{t:"Continuous discovery",c:"Research",d:"Weekly, ongoing contact with customers by the product trio to inform decisions (Teresa Torres).",s:"rm-ops"},
{t:"Opportunity solution tree",c:"Research",d:"Visual map from a desired outcome → opportunities (needs) → solutions → experiments.",s:"rm-synth"},
{t:"Democratisation",c:"Research",al:["democratise","democratising"],d:"Enabling non-researchers to run simple studies safely, with training, templates and review.",s:"rm-ops"},
{t:"PII",f:"Personally Identifiable Information",c:"Research",cs:1,d:"Data that can identify a person (name, phone, email, face, account numbers). Minimise it, protect it, redact it.",s:"fd-ethics"},
{t:"GDPR",f:"General Data Protection Regulation",c:"Research",cs:1,d:"The EU's data-protection law: lawful basis, consent, minimisation, rights to access and deletion.",s:"fd-ethics"},
{t:"DPDP Act",f:"Digital Personal Data Protection Act, 2023",c:"Research",cs:1,d:"India's data-protection law, governing consent and the processing of digital personal data.",s:"fd-ethics"},
{t:"Informed consent",c:"Research",al:["consent"],d:"Agreement given after participants understand the purpose, recording, data use, retention and their right to withdraw.",s:"fd-ethics"},
{t:"Stakeholder",c:"Process",d:"Anyone with an interest in the product decision: PMs, engineers, executives, legal, support.",s:"fd-process"},
{t:"Benchmark",c:"Metrics",al:["benchmarking"],d:"A standard measurement of key tasks (success, time, satisfaction) used to compare versions over time or against competitors.",s:"rm-usab"},
{t:"Severity",c:"Metrics",al:["severity rating"],d:"A rating of a problem's priority. Nielsen's scale: 0 not a problem · 1 cosmetic · 2 minor · 3 major · 4 catastrophe.",s:"st-sev"},
{t:"HiPPO",f:"Highest-Paid Person's Opinion",c:"Process",cs:1,d:"Decisions made by seniority rather than evidence.",s:"ux-ideate"},
/* ---- Metrics & stats ---- */
{t:"SUS",f:"System Usability Scale",c:"Metrics",cs:1,d:"A 10-item questionnaire scored 0–100 for perceived usability. 68 is about average; 80.3 is about the 90th percentile.",s:"st-sus"},
{t:"SEQ",f:"Single Ease Question",c:"Metrics",cs:1,d:"After each task: 'Overall, how difficult or easy was this task?' on a 1–7 scale. The average is about 5.5.",s:"st-metrics"},
{t:"UMUX-Lite",f:"Usability Metric for User Experience (Lite)",c:"Metrics",d:"A 2-item questionnaire that maps onto the SUS scale. Good for in-product surveys.",s:"st-sus"},
{t:"NPS",f:"Net Promoter Score",c:"Metrics",cs:1,d:"% promoters (9–10) minus % detractors (0–6) on 'How likely are you to recommend…'. A loyalty metric, not a usability metric.",s:"st-metrics"},
{t:"CSAT",f:"Customer Satisfaction Score",c:"Metrics",cs:1,d:"A satisfaction rating (often 1–5) for an interaction or product.",s:"rm-survey"},
{t:"CES",f:"Customer Effort Score",c:"Metrics",cs:1,d:"How much effort a customer had to put in to get something done.",s:"rm-survey"},
{t:"HEART",f:"Happiness, Engagement, Adoption, Retention, Task success",c:"Metrics",cs:1,d:"Google's UX metrics framework, used with Goals → Signals → Metrics.",s:"ux-measure"},
{t:"KPI",f:"Key Performance Indicator",c:"Metrics",cs:1,d:"A metric that shows progress toward an important business or product goal.",s:"ux-measure"},
{t:"North star metric",c:"Metrics",al:["north-star metric","north star"],d:"The single metric that best captures the value a product delivers to customers.",s:"ux-measure"},
{t:"Guardrail metric",c:"Metrics",al:["guardrail"],d:"A metric that must not get worse while you optimise another (e.g. refunds while raising conversion).",s:"ux-measure"},
{t:"Task success",c:"Metrics",al:["completion rate","success rate"],d:"Share of participants who reached the predefined end state without help.",s:"st-metrics"},
{t:"Time on task",c:"Metrics",d:"How long a task takes. Times are uneven, so report the median (typical) time.",s:"st-metrics"},
{t:"Lostness",c:"Metrics",d:"A navigation metric comparing the pages visited with the optimal path. Higher means more lost.",s:"st-metrics"},
{t:"Confidence interval",f:"CI",c:"Metrics",al:["CI","CIs"],d:"A range likely to contain the true value (e.g. 95% CI 48–95%). It communicates uncertainty from small samples.",s:"st-ci"},
{t:"Adjusted Wald",c:"Metrics",d:"A method statistics tools use to estimate the likely range of a completion rate from a small sample.",s:"st-ci"},
{t:"Margin of error",c:"Metrics",d:"Half the width of a confidence interval, e.g. ±5%.",s:"st-ci"},
{t:"Geometric mean",c:"Metrics",d:"A kind of average that is less distorted by a few very large values, such as very slow task times. Tools calculate it for you.",s:"st-ci"},
{t:"p-value",c:"Metrics",d:"The probability of seeing data at least this extreme if there were truly no difference. Below 0.05 is conventionally 'significant'.",s:"st-ab"},
{t:"MDE",f:"Minimum Detectable Effect",c:"Metrics",cs:1,d:"The smallest change an A/B test is powered to detect. It drives the required sample size.",s:"st-ab"},
{t:"SRM",f:"Sample Ratio Mismatch",c:"Metrics",cs:1,d:"When the observed traffic split differs from the planned split (e.g. 50/50). It signals a broken experiment.",s:"st-ab"},
{t:"Peeking",c:"Metrics",d:"Checking A/B results repeatedly and stopping when they look significant, which inflates false positives.",s:"st-ab"},
{t:"RICE",f:"Reach, Impact, Confidence, Effort",c:"Process",cs:1,d:"A prioritisation score for comparing ideas.",s:"ux-ideate"},
{t:"MoSCoW",f:"Must, Should, Could, Won't",c:"Process",cs:1,d:"A prioritisation method that sorts requirements into four buckets.",s:"ux-ideate"},
{t:"Kano model",c:"Process",d:"Classifies features as basic expectations, performance features or delighters by how they affect satisfaction.",s:"ux-ideate"},
{t:"Impact/effort matrix",c:"Process",al:["impact-effort matrix"],d:"A 2×2 for prioritising: quick wins (high impact, low effort) first.",s:"ux-ideate"},
/* ---- UX process ---- */
{t:"Double Diamond",c:"Process",d:"The Design Council's model: Discover → Define (right problem), Develop → Deliver (right solution), with diverge/converge in each.",s:"ux-dd"},
{t:"Design thinking",c:"Process",d:"A human-centred approach: empathise → define → ideate → prototype → test, iteratively.",s:"ux-dd"},
{t:"Diverge",c:"Process",al:["divergent"],d:"Opening up: generating many options or exploring widely before deciding.",s:"ux-dd"},
{t:"Converge",c:"Process",al:["convergent"],d:"Narrowing down: selecting and refining the best options using criteria.",s:"ux-dd"},
{t:"HMW",f:"How Might We",c:"Process",cs:1,al:["How Might We"],d:"An opportunity question built from an insight, e.g. 'How might we help renters see the true monthly cost?'",s:"ux-frame"},
{t:"Problem statement",c:"Process",d:"A concise framing: [user] needs [need] because [insight]; success means [metric].",s:"ux-frame"},
{t:"Assumption mapping",c:"Process",d:"Listing assumptions and plotting importance vs evidence to choose what to test first.",s:"ux-frame"},
{t:"Hypothesis",c:"Process",d:"A testable belief: 'We believe [change] will cause [outcome] for [users]; we'll know when [metric].'",s:"ux-ideate"},
{t:"IA",f:"Information Architecture",c:"Process",cs:1,al:["information architecture"],d:"How content is organised, labelled, navigated and searched.",s:"ux-ia"},
{t:"Taxonomy",c:"Process",d:"A structured classification of content into categories and labels.",s:"ux-ia"},
{t:"Breadcrumb",c:"UI",d:"A trail of links showing where you are in a hierarchy, e.g. Home › Shoes › Running.",s:"ux-ia"},
{t:"Mega menu",c:"UI",d:"A large dropdown panel showing many navigation options in grouped columns.",s:"ux-patterns"},
{t:"User flow",c:"Process",d:"A diagram of the steps and decisions a user takes to reach a goal, including entry points and alternative paths.",s:"ux-flows"},
{t:"Task flow",c:"Process",d:"A single linear path for completing one task.",s:"ux-flows"},
{t:"Wireflow",c:"Process",d:"A flow diagram built from low-fidelity screens instead of boxes.",s:"ux-flows"},
{t:"Happy path",c:"Process",d:"The ideal route through a flow with no errors or detours.",s:"ux-flows"},
{t:"Edge case",c:"Process",d:"An unusual but possible situation (empty data, very long names, timeouts) that designs must handle.",s:"ux-flows"},
{t:"Crazy 8s",c:"Process",d:"A sketching exercise: 8 ideas in 8 minutes, to push past obvious solutions.",s:"ux-ideate"},
{t:"Design studio",c:"Process",d:"A workshop cycle: sketch → present → critique → iterate.",s:"ux-ideate"},
{t:"Wireframe",c:"Process",d:"A low-fidelity layout (grey boxes) focused on structure, content priority and flow, not visuals.",s:"ux-fidelity"},
{t:"Mockup",c:"Process",d:"A high-fidelity static design with visuals, real content and branding.",s:"ux-fidelity"},
{t:"Prototype",c:"Process",d:"An interactive model of a design, from clickable wireframes to coded prototypes, used to test flows.",s:"ux-fidelity"},
{t:"Fidelity",c:"Process",al:["low-fi","high-fi","low-fidelity","high-fidelity"],d:"How close a design artefact is to the final product in detail and interactivity.",s:"ux-fidelity"},
{t:"Lorem ipsum",c:"Process",d:"Placeholder Latin text. It hides real content problems, so use real content early.",s:"ux-fidelity"},
{t:"Microinteraction",c:"Process",d:"A small, single-purpose interaction (like, toggle, pull-to-refresh): trigger → rules → feedback → loops & modes.",s:"ux-ixd"},
{t:"Progressive disclosure",c:"Process",d:"Showing only what's needed now and revealing advanced options on demand.",s:"ui-laws"},
{t:"Empty state",c:"UI",d:"What a screen shows when there's no data yet, no results, or after clearing. Guide the next action.",s:"ux-patterns"},
{t:"Skeleton screen",c:"UI",al:["skeleton"],d:"A placeholder layout shown while content loads, giving a sense of structure and progress.",s:"ux-patterns"},
{t:"Toast",c:"UI",d:"A brief, auto-dismissing message about a completed action.",s:"ux-patterns"},
{t:"Modal",c:"UI",al:["modal dialog"],d:"A window that blocks the page until dismissed. Use sparingly for critical decisions.",s:"ux-patterns"},
{t:"CTA",f:"Call to Action",c:"UI",cs:1,d:"The button or link that prompts the key action (e.g. 'Start free trial').",s:"ui-hier"},
{t:"Dark pattern",c:"Process",al:["deceptive pattern"],d:"A design that tricks or pressures users into choices they wouldn't otherwise make. Many are now unlawful.",s:"ux-ethics"},
{t:"Confirmshaming",c:"Process",d:"Guilt-tripping wording on the decline option, e.g. 'No thanks, I don't like saving money'.",s:"ux-ethics"},
{t:"Drip pricing",c:"Process",al:["hidden costs"],d:"Revealing mandatory fees late in checkout instead of in the headline price.",s:"ux-ethics"},
{t:"Roach motel",c:"Process",d:"Easy to get into (sign up), deliberately hard to get out of (cancel).",s:"ux-ethics"},
{t:"Sneak into basket",c:"Process",d:"Adding items or paid options to a cart by pre-selecting them.",s:"ux-ethics"},
{t:"False urgency",c:"Process",al:["fake urgency","scarcity"],d:"Fake timers or invented demand to pressure quick decisions.",s:"ux-ethics"},
{t:"MVP",f:"Minimum Viable Product",c:"Process",cs:1,d:"The smallest version of a product that lets you learn whether a hypothesis is true.",s:"ux-agile"},
{t:"Lean UX",c:"Process",d:"An approach that favours outcomes, hypotheses, experiments and collaboration over heavy deliverables.",s:"ux-agile"},
{t:"Dual-track agile",c:"Process",al:["dual-track"],d:"Discovery (research and validation) runs continuously alongside and slightly ahead of delivery (building).",s:"ux-agile"},
{t:"Definition of Done",c:"Process",d:"The checklist a story must meet to be complete, ideally including design QA and accessibility.",s:"ux-agile"},
{t:"Acceptance criteria",c:"Process",d:"Testable conditions a feature must satisfy, including UX and accessibility behaviour.",s:"ux-handoff"},
{t:"Design QA",c:"Process",d:"Checking the built product against the design: spacing, tokens, states, responsiveness, content, accessibility.",s:"fg-dev"},
{t:"Handoff",c:"Process",d:"Transferring designs, specs and intent to engineering. Best done as an ongoing collaboration.",s:"ux-handoff"},
{t:"Feature flag",c:"Process",d:"A switch that turns a feature on or off for some users without redeploying. Enables staged rollouts.",s:"ux-handoff"},
{t:"Microcopy",c:"Process",al:["UX writing"],d:"Small pieces of interface text: buttons, labels, hints, errors, empty states.",s:"ux-content"},
{t:"Voice and tone",c:"Process",d:"Voice = consistent brand personality in writing; tone = how it adapts to the situation.",s:"ux-content"},
{t:"Content design",c:"Process",d:"Designing what content is needed, in what form and words, to meet user needs.",s:"ux-content"},
/* ---- UI design ---- */
{t:"Visual hierarchy",c:"UI",d:"The order in which people notice elements, controlled by size, weight, colour, contrast, position and space.",s:"ui-hier"},
{t:"Gestalt",c:"UI",d:"Principles of how people perceive grouping: proximity, similarity, common region, continuity, closure, figure–ground.",s:"ui-gestalt"},
{t:"Proximity",c:"UI",d:"Gestalt principle: things close together are seen as a group.",s:"ui-gestalt"},
{t:"Similarity",c:"UI",d:"Gestalt principle: things that look alike are assumed to be related or to work alike.",s:"ui-gestalt"},
{t:"Common region",c:"UI",d:"Gestalt principle: items inside a shared boundary or background are seen as a group.",s:"ui-gestalt"},
{t:"Figure–ground",c:"UI",al:["figure-ground"],d:"Perceiving an object (figure) against its background (ground), as with modals over dimmed pages.",s:"ui-gestalt"},
{t:"F-pattern",c:"UI",d:"How people scan text-heavy pages: across the top, then a shorter line, then down the left side.",s:"ui-hier"},
{t:"Z-pattern",c:"UI",d:"Eye path on sparse pages: top-left → top-right → diagonal → bottom-left → bottom-right.",s:"ui-hier"},
{t:"Squint test",c:"UI",d:"Blur your eyes at a design. Whatever still stands out is your real visual hierarchy.",s:"ui-hier"},
{t:"Affordance",c:"UI",d:"What an element lets you do (a button affords pressing).",s:"ui-afford"},
{t:"Signifier",c:"UI",d:"A cue that communicates an affordance: underline for links, button shape, drag handles.",s:"ui-afford"},
{t:"Type scale",c:"UI",d:"A limited, consistent set of font sizes with clear steps.",s:"ui-type"},
{t:"Line length",c:"UI",d:"Characters per line. 45–75 is comfortable for body text.",s:"ui-type"},
{t:"Contrast ratio",c:"Accessibility",d:"The luminance difference between text and background. WCAG AA: 4.5:1 for normal text, 3:1 for large text and UI components.",s:"ui-colour"},
{t:"60-30-10",c:"UI",d:"A colour-balance starting point: 60% neutral, 30% secondary, 10% accent.",s:"ui-colour"},
{t:"Design system",c:"UI",d:"Shared tokens, components, patterns, guidelines and governance that keep a product consistent.",s:"ui-ds"},
{t:"Design token",c:"UI",al:["tokens","token"],d:"A named design value (colour, spacing, type) such as action/primary, used by both design and code.",s:"fg-var"},
{t:"Fitts's law",c:"UI",al:["Fitts' law","Fitts"],d:"Time to hit a target depends on its distance and size: bigger and closer is faster.",s:"ui-laws"},
{t:"Hick's law",c:"UI",d:"Decision time increases with the number and complexity of choices.",s:"ui-laws"},
{t:"Jakob's law",c:"UI",d:"Users spend most of their time on other products, so they expect yours to work the same way.",s:"ui-laws"},
{t:"Miller's law",c:"UI",d:"Working memory holds a limited number of chunks (about 4–7). It is not a rule that menus need 7 items.",s:"ui-laws"},
{t:"Tesler's law",c:"UI",d:"Complexity can't be removed, only moved. Let the system absorb it rather than the user.",s:"ui-laws"},
{t:"Doherty threshold",c:"UI",d:"Productivity soars when the system responds in under about 400 ms.",s:"ui-laws"},
{t:"Postel's law",c:"UI",d:"Be liberal in what you accept (input formats), conservative in what you send.",s:"ui-laws"},
{t:"Von Restorff effect",c:"UI",al:["Von Restorff","isolation effect"],d:"The item that differs from the rest is the one most likely to be remembered.",s:"ui-laws"},
{t:"Serial position effect",c:"UI",al:["serial position"],d:"People best remember the first and last items in a series.",s:"ui-laws"},
{t:"Peak-end rule",c:"UI",d:"Experiences are judged mostly by their most intense point and their end.",s:"ui-laws"},
{t:"Aesthetic-usability effect",c:"UI",d:"Attractive designs are perceived as easier to use, which can mask problems in tests.",s:"ui-laws"},
{t:"Goal-gradient effect",c:"UI",al:["goal-gradient"],d:"Motivation increases as people get closer to a goal, so show progress.",s:"ui-laws"},
{t:"Zeigarnik effect",c:"UI",al:["Zeigarnik"],d:"People remember unfinished tasks better than finished ones.",s:"ui-laws"},
{t:"Cognitive load",c:"UI",d:"The mental effort needed to use an interface. Reduce it with chunking, defaults and recognition over recall.",s:"ui-laws"},
{t:"Mental model",c:"UI",d:"A user's internal belief about how something works, which shapes their expectations.",s:"rm-cardsort"},
{t:"Chunking",c:"UI",d:"Grouping information into meaningful units (e.g. 98765 43210) to ease memory.",s:"ui-laws"},
/* ---- Platforms & responsive ---- */
{t:"Material Design",c:"Platforms",al:["Material 3","M3","Material You"],d:"Google's design system for Android and the web. Material 3 adds dynamic colour, tonal elevation and adaptive layouts.",s:"pl-m3"},
{t:"HIG",f:"Human Interface Guidelines",c:"Platforms",cs:1,d:"Apple's design guidance for iOS, iPadOS, macOS, watchOS and visionOS.",s:"pl-hig"},
{t:"dp",f:"density-independent pixel",c:"Platforms",cs:1,d:"Android's unit that looks the same physical size across screen densities (≈1/160 inch).",s:"pl-m3"},
{t:"pt",f:"point",c:"Platforms",cs:1,d:"Apple's density-independent unit. Minimum hit target is 44×44 pt.",s:"pl-hig"},
{t:"px",f:"CSS pixel",c:"Platforms",cs:1,d:"The web's reference pixel. WCAG target size minimum is 24×24 CSS px.",s:"pl-resp"},
{t:"rem",f:"root em",c:"Platforms",cs:1,d:"A CSS unit relative to the root font size, so it respects the user's text-size setting.",s:"pl-resp"},
{t:"Breakpoint",c:"Platforms",d:"A width at which a layout changes. Set it where the content breaks, not at device sizes.",s:"pl-resp"},
{t:"Viewport",c:"Platforms",d:"The visible area of a web page in the browser window.",s:"pl-resp"},
{t:"Responsive design",c:"Platforms",al:["responsive"],d:"One fluid layout that adapts continuously to any screen size using flexible grids, media and queries.",s:"pl-resp"},
{t:"Adaptive design",c:"Platforms",al:["adaptive"],d:"Serving a few distinct layouts for detected size ranges.",s:"pl-resp"},
{t:"Mobile-first",c:"Platforms",d:"Design and CSS start from small screens and enhance for larger ones.",s:"pl-resp"},
{t:"Container query",c:"Platforms",al:["container queries"],d:"CSS that styles a component based on its container's size, not the viewport.",s:"pl-resp"},
{t:"clamp()",c:"Platforms",d:"A CSS function that sets a value between a minimum and maximum, e.g. fluid font sizes.",s:"pl-resp"},
{t:"srcset",c:"Platforms",d:"An HTML attribute that offers multiple image sizes so the browser picks the right one.",s:"pl-resp"},
{t:"Safe area",c:"Platforms",al:["safe areas"],d:"The screen region not covered by the notch, Dynamic Island, rounded corners or home indicator.",s:"pl-hig"},
{t:"Window size class",c:"Platforms",al:["window size classes","size class","size classes"],d:"Material 3 widths: compact <600dp, medium 600–839, expanded 840–1199, large 1200–1599, extra-large ≥1600.",s:"pl-m3"},
{t:"FAB",f:"Floating Action Button",c:"Platforms",cs:1,d:"Material's prominent button for a screen's single primary action.",s:"pl-m3"},
{t:"Navigation rail",c:"Platforms",d:"A vertical strip of navigation destinations on medium and expanded screens (Material).",s:"pl-m3"},
{t:"Navigation drawer",c:"Platforms",al:["drawer"],d:"A side panel listing navigation destinations: permanent on large screens, modal on small ones.",s:"pl-m3"},
{t:"Tab bar",c:"Platforms",d:"iOS bottom bar for switching between top-level sections (up to 5 on iPhone).",s:"pl-hig"},
{t:"Dynamic Type",c:"Platforms",d:"iOS feature that scales text to the user's preferred size, including large accessibility sizes.",s:"pl-hig"},
{t:"SF Symbols",c:"Platforms",d:"Apple's icon library that aligns with San Francisco text and scales with Dynamic Type.",s:"pl-hig"},
{t:"Dynamic colour",c:"Platforms",al:["dynamic color"],d:"Material 3 feature that generates the app's colour scheme from the user's wallpaper.",s:"pl-m3"},
{t:"Elevation",c:"Platforms",d:"Perceived depth of a surface. Material 3 mainly expresses it with tonal colour rather than shadows.",s:"pl-m3"},
{t:"Snackbar",c:"Platforms",d:"A brief message at the bottom of the screen, with at most one action (Material).",s:"pl-m3"},
{t:"Liquid Glass",c:"Platforms",d:"Apple's translucent design language introduced with iOS 26 for controls and navigation.",s:"pl-hig"},
/* ---- Figma ---- */
{t:"Auto Layout",c:"Figma",d:"Figma frames that stack children with direction, gap, padding and alignment, like CSS flexbox.",s:"fg-al"},
{t:"Hug contents",c:"Figma",al:["Hug"],cs:1,d:"Sizing that fits the element exactly around its content.",s:"fg-al"},
{t:"Fill container",c:"Figma",d:"Sizing that stretches an element to take the available space in its Auto Layout parent.",s:"fg-al"},
{t:"Constraints",c:"Figma",d:"Rules (left, right, centre, scale) for how a layer behaves when its parent frame resizes.",s:"fg-al"},
{t:"Main component",c:"Figma",d:"The source definition of a reusable element. Instances inherit its changes.",s:"fg-comp"},
{t:"Instance",c:"Figma",d:"A linked copy of a main component that updates when the main changes.",s:"fg-comp"},
{t:"Variant",c:"Figma",d:"One version within a component set (e.g. Size=Large, State=Hover).",s:"fg-comp"},
{t:"Component property",c:"Figma",al:["component properties"],d:"An exposed option on a component (boolean, text, instance swap, variant).",s:"fg-comp"},
{t:"Detach",c:"Figma",al:["detached","detaching"],d:"Breaking an instance's link to its main component. It stops receiving updates.",s:"fg-comp"},
{t:"Override",c:"Figma",al:["overrides"],d:"A change to an instance (text, visibility, swap) that keeps its link to the main component.",s:"fg-comp"},
{t:"Variables",c:"Figma",d:"Figma's reusable values (colour, number, string, boolean) in collections with modes. They're design tokens.",s:"fg-var"},
{t:"Modes",c:"Figma",d:"Alternative values for variables (Light/Dark, brands, density) that can be switched per frame.",s:"fg-var"},
{t:"Smart Animate",c:"Figma",d:"Prototype transition that animates matching layers (by name) between frames.",s:"fg-proto"},
{t:"Interactive components",c:"Figma",d:"Interactions defined between variants (e.g. hover) that work wherever the component is used.",s:"fg-comp"},
{t:"Hotspot hints",c:"Figma",d:"Figma prototype setting that flashes clickable areas after a misclick. Turn it off for usability tests.",s:"fg-proto"},
{t:"Dev Mode",c:"Figma",d:"Figma's handoff view: measurements, tokens, code snippets, annotations and 'Ready for dev' status.",s:"fg-dev"},
{t:"Branching",c:"Figma",d:"Making changes on a copy (branch) of a file, then reviewing and merging them.",s:"fg-lib"},
/* ---- Accessibility ---- */
{t:"a11y",f:"accessibility",c:"Accessibility",cs:1,d:"Numeronym: 'a' + 11 letters + 'y'.",s:"ax-wcag"},
{t:"WCAG",f:"Web Content Accessibility Guidelines",c:"Accessibility",cs:1,d:"W3C's accessibility standard: 4 principles, 13 guidelines, testable success criteria at levels A, AA, AAA. Current version: 2.2.",s:"ax-wcag"},
{t:"POUR",f:"Perceivable, Operable, Understandable, Robust",c:"Accessibility",cs:1,d:"The four WCAG principles.",s:"ax-wcag"},
{t:"AA",f:"Level AA",c:"Accessibility",cs:1,d:"WCAG's middle conformance level, the one most laws and policies require (meeting all A + AA criteria).",s:"ax-wcag"},
{t:"AAA",f:"Level AAA",c:"Accessibility",cs:1,d:"WCAG's highest conformance level. Not required as a whole.",s:"ax-wcag"},
{t:"Success criterion",f:"SC",c:"Accessibility",al:["success criteria","SC"],d:"A testable WCAG requirement such as 1.4.3 Contrast (Minimum).",s:"ax-wcag"},
{t:"ARIA",f:"Accessible Rich Internet Applications",c:"Accessibility",cs:1,d:"HTML attributes that add roles, names and states for assistive tech. First rule: prefer native HTML.",s:"ax-common"},
{t:"Screen reader",c:"Accessibility",d:"Software that reads the interface aloud or in braille (VoiceOver, NVDA, JAWS, TalkBack).",s:"ax-at"},
{t:"VoiceOver",c:"Accessibility",d:"Apple's built-in screen reader on macOS and iOS.",s:"ax-at"},
{t:"NVDA",f:"NonVisual Desktop Access",c:"Accessibility",cs:1,d:"A free, open-source screen reader for Windows.",s:"ax-at"},
{t:"JAWS",f:"Job Access With Speech",c:"Accessibility",cs:1,d:"A commercial Windows screen reader, widely used in workplaces.",s:"ax-at"},
{t:"TalkBack",c:"Accessibility",d:"Android's built-in screen reader.",s:"ax-at"},
{t:"Assistive technology",f:"AT",c:"Accessibility",al:["assistive technologies"],d:"Tools that help disabled people use technology: screen readers, magnifiers, switches, voice control.",s:"ax-at"},
{t:"Alt text",c:"Accessibility",al:["alternative text"],d:"A text alternative for images, read by screen readers (WCAG 1.1.1).",s:"ax-common"},
{t:"Focus indicator",c:"Accessibility",al:["visible focus","focus ring"],d:"The visible outline showing which element has keyboard focus (WCAG 2.4.7).",s:"ax-common"},
{t:"Keyboard trap",c:"Accessibility",d:"When keyboard focus can enter a component but not leave it (WCAG 2.1.2 failure).",s:"ax-common"},
{t:"Reflow",c:"Accessibility",d:"WCAG 1.4.10: content works at 320 CSS px wide (400% zoom) without two-dimensional scrolling.",s:"pl-resp"},
{t:"Target size",c:"Accessibility",d:"WCAG 2.5.8 (AA): interactive targets at least 24×24 CSS px, or with enough spacing.",s:"ax-22"},
{t:"Accessible name",c:"Accessibility",d:"The name assistive tech announces for an element (from its label, text content or aria-label).",s:"ax-common"},
{t:"Accessible authentication",c:"Accessibility",d:"WCAG 3.3.8: login must not require a cognitive test (like remembering a password) unless an alternative exists, such as paste or a password manager.",s:"ax-22"},
{t:"EAA",f:"European Accessibility Act",c:"Accessibility",cs:1,d:"EU law requiring many products and services (e-commerce, banking and more) to be accessible from June 2025.",s:"ax-wcag"},
{t:"ADA",f:"Americans with Disabilities Act",c:"Accessibility",cs:1,d:"US civil-rights law, widely applied to websites and apps through case law.",s:"ax-wcag"},
{t:"Section 508",c:"Accessibility",d:"US law requiring federal agencies' technology to be accessible.",s:"ax-wcag"},
{t:"EN 301 549",c:"Accessibility",d:"European accessibility standard for ICT, which references WCAG.",s:"ax-wcag"},
{t:"RPwD Act",f:"Rights of Persons with Disabilities Act, 2016",c:"Accessibility",cs:1,d:"India's disability-rights law, including accessibility of ICT.",s:"ax-wcag"},
{t:"GIGW",f:"Guidelines for Indian Government Websites",c:"Accessibility",cs:1,d:"Standards for Indian government websites, including accessibility based on WCAG.",s:"ax-wcag"}
];
const GLOSS_CATS={Research:"🔬",Metrics:"📊",Process:"🧩",UI:"🎨",Platforms:"📐",Figma:"🖌️",Accessibility:"♿"};
GLOSSARY.forEach((g,i)=>g.id=i);

/* ---------- matching ---------- */
const _gIndex=new Map();
let _gRe=null;
function glossKeys(g){ return [g.t,...(g.al||[])]; }
function glossBuild(){
  const pats=[];
  GLOSSARY.forEach(g=>glossKeys(g).forEach(k=>{ _gIndex.set(k.toLowerCase(),_gIndex.get(k.toLowerCase())||g); pats.push(k); }));
  pats.sort((a,b)=>b.length-a.length);
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  _gRe=new RegExp(`(?<![\\w-])(${pats.map(esc).join("|")})(?:s|es)?(?![\\w-])`,"gi");
}
function glossFind(word){
  if(!_gRe) glossBuild();
  const w=String(word).trim().replace(/[“”"'.,:;!?()]+$/g,"").replace(/^[“”"'(]+/,"");
  if(!w) return null;
  const lw=w.toLowerCase();
  return _gIndex.get(lw)||_gIndex.get(lw.replace(/(es|s)$/,""))||_gIndex.get(lw.replace(/s$/,""))||
    GLOSSARY.find(g=>g.f&&g.f.toLowerCase()===lw)||null;
}
/* Wrap glossary terms in text nodes inside root with clickable buttons. */
function glossLinkify(root){
  if(!root) return; if(!_gRe) glossBuild();
  const skip="button,a,textarea,input,code,pre,.dg,.term,summary,h2,label,.pill";
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>!n.nodeValue.trim()||n.parentElement.closest(skip)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  for(const node of nodes){
    const text=node.nodeValue; _gRe.lastIndex=0; let m, last=0, frag=null;
    while((m=_gRe.exec(text))){
      const g=_gIndex.get(m[1].toLowerCase()); if(!g) continue;
      if(g.cs&&!glossKeys(g).includes(m[1])) continue;           // case-sensitive abbreviations
      frag=frag||document.createDocumentFragment();
      frag.appendChild(document.createTextNode(text.slice(last,m.index)));
      const b=document.createElement("button"); b.type="button"; b.className="term"; b.dataset.g=g.id; b.textContent=m[0];
      b.setAttribute("aria-label",`${m[0]}: show meaning`); frag.appendChild(b); last=m.index+m[0].length;
    }
    if(frag){ frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag,node); }
  }
}

/* ---------- popover ---------- */
function glossClose(){ const p=document.getElementById("gpop"); if(p){ const back=p._from; p.remove(); back&&back.focus&&back.focus({preventScroll:true}); } }
function glossEntryHTML(g,compact){
  const sec=g.s&&typeof noteSections==="function"?noteSections().find(s=>s.id===g.s):null;
  return `<div class="gp-h"><span class="gp-cat">${GLOSS_CATS[g.c]||"📖"} ${g.c}</span><b class="gp-t">${esc(g.t)}</b>${g.f?`<span class="gp-f">${esc(g.f)}</span>`:""}</div>
   <p class="gp-d">${esc(g.d)}</p>${(()=>{const al=(g.al||[]).filter(x=>x.toLowerCase()!==(g.f||"").toLowerCase());return al.length&&!compact?`<p class="gp-al">Also: ${al.map(esc).join(", ")}</p>`:"";})()}
   ${sec?`<button class="gp-go" onclick="glossGo('${g.s}')">📘 Read more: ${esc(sec.t.replace(/<[^>]+>/g,""))} →</button>`:""}`;
}
function glossShow(g,anchor,query){
  glossClose();
  const p=document.createElement("div"); p.id="gpop"; p.className="gpop"; p.setAttribute("role","dialog"); p.setAttribute("aria-label","Meaning"); p._from=anchor;
  p.innerHTML=`<button class="gp-x" aria-label="Close" onclick="glossClose()">✕</button>`+(g?glossEntryHTML(g):`<div class="gp-h"><span class="gp-cat">🔎 Look up</span><b class="gp-t">“${esc(query)}”</b></div>
    <p class="gp-d">This isn't in the glossary yet. Search the Handbook notes for it instead:</p><button class="gp-go" onclick="glossSearch(${JSON.stringify(String(query)).replace(/"/g,"&quot;")})">🔎 Search notes for “${esc(query)}”</button>`);
  if(typeof aiAboutTerm==="function"){ const b=document.createElement("button"); b.className="gp-go gp-ai"; b.textContent="✨ Related notes in the mentor"; const term=g?g.t:String(query); b.onclick=()=>aiAboutTerm(term); p.appendChild(b); }
  document.body.appendChild(p);
  const r=anchor.getBoundingClientRect(), pw=p.offsetWidth, ph=p.offsetHeight, vw=innerWidth, vh=innerHeight;
  if(vw<640){ p.classList.add("sheet"); }
  else { let x=Math.min(Math.max(12,r.left+r.width/2-pw/2),vw-pw-12), y=r.bottom+10; if(y+ph>vh-12) y=Math.max(12,r.top-ph-10); p.style.left=x+"px"; p.style.top=y+"px"; }
  p.querySelector(".gp-go,.gp-x").focus({preventScroll:true});
}
function glossGo(id){
  glossClose(); const t=NOTE_ORDER.find(k=>NOTES[k].sections.some(s=>s.id===id));
  HB=t; HBMODE="notes"; HBQ=""; if(!document.querySelector(".hb-top")) go("handbook",t); else renderHB();
  const el=document.getElementById("n-"+id); if(el){ el.scrollIntoView({behavior:"smooth",block:"start"}); el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"),1600); }
}
function glossSearch(q){ glossClose(); HBQ=q; if(!document.querySelector(".hb-top")) go("handbook"); HBQ=q; renderHB(); }

/* clicks on terms (anywhere), Esc, outside click */
document.addEventListener("click",e=>{
  const t=e.target.closest(".term");
  if(t){ e.preventDefault(); glossShow(GLOSSARY[+t.dataset.g],t); return; }
  const lu=e.target.closest("#glookup");
  if(lu){ const q=lu.dataset.q; lu.remove(); glossShow(glossFind(q),lu._anchor||document.body,q); return; }
  if(!e.target.closest("#gpop")) glossClose();
  const l=document.getElementById("glookup"); if(l&&!e.target.closest("#glookup")) l.remove();
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&document.getElementById("gpop")) glossClose(); });
/* select / double-click any word in the Handbook → "Look up" chip */
document.addEventListener("mouseup",e=>{
  setTimeout(()=>{
    const sel=getSelection(); const txt=sel&&sel.toString().trim();
    const old=document.getElementById("glookup"); if(old&&!e.target.closest("#glookup")) old.remove();
    if(!txt||txt.length<2||txt.length>40||/\n/.test(txt)) return;
    const node=sel.anchorNode&&(sel.anchorNode.nodeType===1?sel.anchorNode:sel.anchorNode.parentElement);
    if(!node||!node.closest(".notes,.hb,.gloss")||node.closest("textarea,input,.dg")) return;
    const r=sel.getRangeAt(0).getBoundingClientRect(), hit=glossFind(txt);
    const c=document.createElement("button"); c.id="glookup"; c.className="glookup"; c.dataset.q=txt;
    c.innerHTML=hit?`📖 ${esc(hit.t)}: what's this?`:`🔎 Look up “${esc(txt.length>18?txt.slice(0,18)+"…":txt)}”`;
    c.style.left=Math.min(innerWidth-220,Math.max(8,r.left+r.width/2-80))+"px"; c.style.top=Math.max(8,r.top-44)+"px";
    c._anchor={getBoundingClientRect:()=>r,focus:()=>{}};
    document.body.appendChild(c);
  },10);
});

/* ---------- Glossary tab ---------- */
let GL_CAT="all", GL_Q="";
function glossaryHTML(){
  const q=GL_Q.trim().toLowerCase();
  const list=GLOSSARY.filter(g=>(GL_CAT==="all"||g.c===GL_CAT)&&(!q||[g.t,g.f||"",g.d,...(g.al||[])].join(" ").toLowerCase().includes(q))).sort((a,b)=>a.t.localeCompare(b.t,undefined,{sensitivity:"base"}));
  const letters=[...new Set(list.map(g=>g.t[0].toUpperCase().replace(/[^A-Z]/,"#")))];
  const byL=l=>list.filter(g=>g.t[0].toUpperCase().replace(/[^A-Z]/,"#")===l);
  return `<div class="gloss"><div class="card note-intro"><h2 style="margin:0 0 4px">📖 Glossary · ${GLOSSARY.length} terms</h2><p class="muted" style="margin:0">Every abbreviation and term used in the game. In the notes, <span class="term" style="pointer-events:none">underlined words</span> open their meaning when clicked. You can also <b>double-click or select any word</b> to look it up.</p></div>
   <div class="gl-tools"><input class="hbq" type="search" placeholder="Filter terms (e.g. SUS, HMW, affordance)…" value="${esc(GL_Q)}" oninput="GL_Q=this.value;glRender()" id="glq">
   <div class="gl-cats">${[["all","All"],...Object.entries(GLOSS_CATS).map(([k,v])=>[k,v+" "+k])].map(([k,v])=>`<button class="chip ${GL_CAT===k?"on":""}" onclick="GL_CAT='${k}';glRender()">${v}</button>`).join("")}</div>
   <div class="gl-az">${letters.map(l=>`<a href="#gl-${l}" onclick="event.preventDefault();document.getElementById('gl-${l}').scrollIntoView({behavior:'smooth'})">${l}</a>`).join("")}</div></div>
   ${list.length?letters.map(l=>`<h3 class="gl-l" id="gl-${l}">${l}</h3><div class="gl-grid">${byL(l).map(g=>`<div class="gl-item">${glossEntryHTML(g)}</div>`).join("")}</div>`).join(""):`<div class="card muted">No terms match.</div>`}</div>`;
}
function glRender(){ const h=document.getElementById("glhost"); if(!h) return; const had=document.activeElement&&document.activeElement.id==="glq"; h.innerHTML=glossaryHTML(); glossLinkifyDefs(h); if(had){const i=document.getElementById("glq");i.focus();i.setSelectionRange(i.value.length,i.value.length);} }
function glossLinkifyDefs(h){ h.querySelectorAll(".gp-d").forEach(p=>glossLinkify(p)); }
