/* =====================================================================
   UI DESIGN CONCEPTS: a chapter of critiques, design duels and the
   laws of UX, plus the Handbook reference. Loaded after content-pro.js.
   ===================================================================== */

/* Concept catalogue: n = name, d = definition, t = how to test/critique it */
const UIC = {
  U1:{n:"Visual hierarchy",d:"Size, weight, colour, contrast and position tell users what matters most and where to start.",t:"Squint test or 5-second test: can people name the primary action? Ask what they'd click first."},
  U2:{n:"Gestalt: proximity",d:"Elements placed close together are perceived as related. Spacing, not lines, should create groups.",t:"Check that internal spacing within a group is clearly smaller than the spacing between groups."},
  U3:{n:"Gestalt: similarity",d:"Elements that look alike are assumed to behave alike. Different behaviours need different appearances.",t:"Inventory everything that looks clickable vs everything that is. Mismatches cause misclicks."},
  U4:{n:"Alignment & grid",d:"A consistent grid and shared alignment edges create order and make scanning effortless.",t:"Overlay a column grid; count distinct left edges. Fewer edges usually means calmer, faster scanning."},
  U5:{n:"Typography & readability",d:"Size (≥16px body), line length (45–75 characters), line height (~1.5), case and weight determine readability.",t:"Measure line length and body size; check that ALL-CAPS isn't used for long text; test at 200% zoom."},
  U6:{n:"Colour semantics",d:"Colours carry meaning (red = error/danger, green = success). Use them consistently and never as the only cue.",t:"List every use of each colour. One colour should map to one meaning across the product."},
  U7:{n:"Whitespace & density",d:"Whitespace separates, groups and gives emphasis. Density should match the task (expert dashboards ≠ cramped).",t:"Ask users to find a specific value; slow search on dense screens signals density problems."},
  U8:{n:"Affordances & signifiers",d:"An affordance is what an element lets you do; a signifier tells you that you can (underline, button shape, cursor).",t:"Watch for hesitation and 'is this clickable?' hovering. First-click tests reveal weak signifiers."},
  U9:{n:"Fitts's law",d:"Time to hit a target depends on its distance and size. Make frequent and important targets big and close; keep destructive ones apart.",t:"Measure target sizes (≥44×44pt iOS / 48dp Android); look for tiny targets beside dangerous ones."},
  U10:{n:"Hick's law",d:"Decision time grows with the number and complexity of choices. Reduce, group, recommend or progressively disclose.",t:"Time-to-first-action and hesitation on choice-heavy screens; compare with a reduced-option variant."},
  U11:{n:"Jakob's law",d:"Users spend most of their time on other products and expect yours to work the same way. Follow conventions.",t:"Ask where they'd expect the menu/search/cart to be before showing the UI (expectation test)."},
  U12:{n:"Component states",d:"Every component needs clear states: default, hover, focus, active, disabled, loading, empty, error, success.",t:"Run a state checklist per component; test with slow networks and empty or erroring data."},
  U13:{n:"Consistency & design system",d:"Shared tokens and components make the same action look and behave the same everywhere.",t:"Audit for drift: count button variants, radii, shadows and colours used for the same purpose."},
  U14:{n:"Von Restorff (isolation) effect",d:"The item that differs is the one remembered. Use distinctiveness for the key item, and sparingly.",t:"If everything is highlighted, nothing is. Check that only one thing per view competes for attention."},
  U15:{n:"Cognitive load & chunking",d:"Working memory is limited. Chunk long strings and info into groups; don't make users hold data in their heads.",t:"Have participants read back or transcribe IDs/codes; errors reveal missing chunking."},
  U16:{n:"Responsive & touch ergonomics",d:"Layouts adapt across breakpoints; key actions sit in the thumb zone with touch-sized targets.",t:"Test on real devices one-handed; check 320px width, landscape and large text settings."}
};
Object.assign(HICON,{U1:"🏔️",U2:"🧲",U3:"👯",U4:"📏",U5:"🔤",U6:"🎨",U7:"🫧",U8:"🖲️",U9:"🎯",U10:"🔀",U11:"🧭",U12:"🔄",U13:"🧩",U14:"⭐",U15:"🧠",U16:"📱"});

HUNTS.ui = {
  title:"Design Critique", icon:"🎨", cats:UIC, catLabel:"Which UI design principle is broken?",
  blurb:"Critique visual and interaction design: hierarchy, Gestalt, typography, Fitts and Hick, component states.",
  levels:[
   {name:"PulseFit Landing Page",
    brief:"A fitness startup's landing page converts poorly. Before testing it with users, do a design critique. Find all 6 UI design problems.",
    html:`<div class="mk" style="max-width:540px"><div class="mk-top" style="background:#fff;color:#111;border-bottom:1px solid #eee"><b style="font-size:17px">⚡ PulseFit</b><span data-hs="nav" style="font-size:22px;color:#555;line-height:1">⋰</span></div>
<div class="mk-body" style="gap:12px">
 <div style="font-size:24px;font-weight:800;color:#111;text-align:center;line-height:1.2">Train smarter, not harder</div>
 <div data-hs="type" style="font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#a3a3a3;line-height:1.25;text-align:center">PulseFit uses adaptive AI coaching to build personalised plans around your sleep, stress and recovery data so every session moves you forward without burnout, whether you are a complete beginner or training for your next marathon.</div>
 <div data-hs="cta" style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
  <span class="mk-btn" style="background:#7c3aed">Start free trial</span><span class="mk-btn" style="background:#7c3aed">Book a demo</span>
  <span class="mk-btn" style="background:#7c3aed">Watch video</span><span class="mk-btn" style="background:#7c3aed">Download app</span></div>
 <div data-hs="prox" style="display:grid;grid-template-columns:repeat(3,1fr);column-gap:4px;font-size:12px;text-align:center">
  <b>Basic</b><b>Pro</b><b>Teams</b>
  <span style="color:#666">Core workouts</span><span style="color:#666">AI coach + sleep</span><span style="color:#666">Up to 20 seats</span>
  <span style="font-size:18px;font-weight:800;margin-top:26px">₹0</span><span style="font-size:18px;font-weight:800;margin-top:26px">₹499</span><span style="font-size:18px;font-weight:800;margin-top:26px">₹2,999</span></div>
 <div data-hs="link" style="font-size:13px;color:#333;text-align:center">Already a member? <b>Log in</b> · Read our <b>success stories</b> · <b>Compare plans</b></div>
 <div data-hs="col" style="text-align:center"><span class="mk-chip" style="background:#dc2626;color:#fff">✓ YOU SAVE 20% WITH ANNUAL</span><div class="mk-small" style="margin-top:4px">Form errors on this site use the same red.</div></div>
</div></div>`,
    issues:{
     nav:{a:"U11",t:"Unconventional navigation icon",x:"A custom '⋰' glyph in place of a recognisable menu or visible nav breaks the conventions users bring from other sites. Fix: visible top navigation on desktop and a standard menu icon with a 'Menu' label on mobile."},
     type:{a:"U5",t:"Unreadable body copy",x:"10px, light grey, ALL-CAPS, centred, long lines: every readability guideline broken at once (and low contrast). Fix: 16–18px sentence case, left-aligned, 60–75 characters per line, AA contrast."},
     cta:{a:"U1",alt:["U14"],t:"Four equal-weight calls to action",x:"Four identical purple buttons compete, so there's no primary action and decision time rises. Fix: one primary CTA ('Start free trial'), one secondary, and demote the rest to links."},
     prox:{a:"U2",t:"Pricing columns blur together",x:"Columns are 4px apart while each price is 26px below its plan, so prices group with each other rather than with their plan. Fix: card containers or generous column gutters, with tighter spacing inside each plan."},
     link:{a:"U8",alt:["U3"],t:"Links look like bold text",x:"Bold black text is used both for emphasis and for links, so nothing signals clickability. Fix: link colour plus underline, a hover state, and no bold-for-emphasis next to links."},
     col:{a:"U6",t:"Error-red used for a positive message",x:"Red means 'error/danger' elsewhere on the site; using it for a saving sends mixed signals and dilutes the error colour. Fix: a success/positive token (e.g. green) for savings badges."}
    }},
   {name:"TeamPulse Analytics Dashboard", pro:true,
    brief:"B2B analytics used daily by ops managers. Critique the interaction design: Fitts and Hick, component states, density, consistency. Find all 6 problems. Some fit two principles.",
    html:`<div class="mk" style="max-width:560px"><div class="mk-top" style="background:#0f172a;color:#fff"><b>TeamPulse</b><span style="font-size:12px">Q4 overview</span></div>
<div class="mk-body" style="gap:9px">
 <div style="display:flex;gap:8px;align-items:center;font-size:12px;flex-wrap:wrap">
  <span data-hs="hick" class="mk-in" style="min-height:0;padding:6px 9px;color:#222">Chart type: choose 1 of 24 (unsorted) ▾</span>
  <span data-hs="state" style="display:inline-flex;gap:6px;align-items:center"><span style="background:#e5e7eb;color:#a1a1aa;padding:6px 12px;border-radius:6px;font-weight:700">Export</span><span class="mk-small">← enabled, primary action</span></span>
 </div>
 <div data-hs="dense" style="display:grid;grid-template-columns:repeat(6,1fr);gap:1px;background:#d4d4d8;font-size:9px;line-height:1.15">
  ${["MRR 4.2M","ARR 50.4M","Churn 2.1%","NRR 112%","CAC 8.1k","LTV 96k","DAU 18k","WAU 41k","MAU 77k","NPS 41","CSAT 4.3","Tickets 912"].map(k=>`<div style="background:#fff;padding:3px 2px"><b>${k.split(" ")[1]}</b><br><span style="color:#888">${k.split(" ")[0]}</span></div>`).join("")}</div>
 <div style="border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;position:relative">
  <b style="font-size:12px">Revenue by region</b>
  <div style="display:flex;align-items:flex-end;gap:8px;height:58px;margin-top:6px">${[40,65,30,80,55].map(h=>`<div style="flex:1;height:${h}%;background:#6366f1;border-radius:3px 3px 0 0"></div>`).join("")}</div>
  <span data-hs="fitts" style="position:absolute;top:7px;right:8px;font-size:9px;display:flex;gap:1px;color:#666"><span>✎</span><span style="color:#dc2626">✕</span></span>
 </div>
 <div data-hs="cons" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
  <span style="background:#2563eb;color:#fff;border-radius:4px;padding:5px 9px;font-size:11px">Save view</span>
  <span style="border:1px solid #16a34a;color:#16a34a;border-radius:99px;padding:5px 9px;font-size:11px">Save filter</span>
  <span style="background:#7c3aed;color:#fff;padding:5px 9px;font-size:10px;text-transform:uppercase;letter-spacing:.06em">save layout</span></div>
 <div data-hs="chunk" style="font-size:12px;color:#333">Workspace ID (read to support): <span style="font-family:monospace">4728193047561029</span></div>
</div></div>`,
    issues:{
     hick:{a:"U10",alt:["U15"],t:"24 unsorted chart types in one dropdown",x:"A long, unordered list slows every decision. Fix: recommend charts based on the data, group the types (comparison, trend, distribution), and show the 4–5 most used first."},
     state:{a:"U12",t:"Primary action looks disabled",x:"'Export' is enabled but styled like a disabled button, so users assume they can't export. Fix: distinct visual states (disabled = reduced contrast + not-allowed cursor + tooltip explaining why) and a clearly enabled primary style."},
     dense:{a:"U7",alt:["U1"],t:"12 KPIs crammed at equal weight",x:"Tiny type, no whitespace, no grouping, and nothing signals which metric matters. Fix: 3–4 headline KPIs with trend context; group the rest (revenue, engagement, support) behind tabs or drill-downs."},
     fitts:{a:"U9",alt:["U16"],t:"Tiny delete icon beside edit",x:"9px targets next to each other make delete easy to hit by accident and hard to hit on purpose. Fix: ≥24px (ideally 44px) targets, delete moved into an overflow menu with confirmation or undo."},
     cons:{a:"U13",t:"Three styles for the same 'Save' action",x:"Different colours, radii and casing for equivalent actions signal design-system drift and make users wonder whether they behave differently. Fix: one button component and token set; one 'Save' pattern."},
     chunk:{a:"U15",t:"16-digit ID shown as one string",x:"Reading or transcribing 16 unbroken digits overloads working memory and invites errors. Fix: chunk it (4728 1930 4756 1029), add a copy button, and give support a shorter lookup."}
    }}
  ]
};

QUIZZES.duel = {title:"Design Duels",icon:"⚔️",blurb:"Two variants, one winner. Pick the better design and the principle behind it.",
  qs:[
   {q:"Destructive confirmation dialog: which is better, and why?",ctx:`<div class="duel"><div class="dv"><div class="dl">A</div><b>Delete account?</b><p>All projects and data will be removed.</p><div class="dr"><span class="db" style="background:#4f46e5">Cancel</span><span class="db" style="background:#4f46e5">Delete account</span></div></div><div class="dv"><div class="dl">B</div><b>Delete account?</b><p>All projects and data will be removed.</p><div class="dr"><span class="db" style="background:#fff;color:#333;border:1px solid #ccc">Cancel</span><span class="db" style="background:#dc2626">Delete account</span></div></div></div>`,
    opts:["B: clear hierarchy, with semantic red marking the destructive action and a quieter safe option","A: equal weight is more neutral and avoids nudging the user","A: consistency means every button should look identical","Neither: destructive actions should never have a button"],a:0,x:"Visual hierarchy plus colour semantics make consequences scannable. Use the specific verb ('Delete account', not 'OK'), and consider typing the name to confirm for irreversible actions."},
   {q:"Sign-up form label placement: which is better, and why?",ctx:`<div class="duel"><div class="dv"><div class="dl">A</div><div class="lb">Full name</div><div class="in"></div><div class="lb">Work email</div><div class="in"></div><div class="lb">Company</div><div class="in"></div></div><div class="dv"><div class="dl">B</div>${["Full name","Work email","Company"].map(l=>`<div style="display:flex;align-items:center;gap:6px;margin:6px 0"><span class="lb" style="width:42%;margin:0">${l}</span><div class="in" style="flex:1;margin:0"></div></div>`).join("")}</div></div>`,
    opts:["A: top-aligned labels sit right next to their field (proximity) and support a single vertical scan path","B: left labels save vertical space, so they're always faster","B: wider layouts feel more professional","No difference: label position doesn't affect completion"],a:0,x:"Eye-tracking studies (Penzo; Baymard) show that top-aligned labels give the fastest completion: one fixation captures label and field, and they work on mobile. Left labels suit long forms with unfamiliar data only when space is tight."},
   {q:"Article body text: which is better, and why?",ctx:`<div class="duel"><div class="dv"><div class="dl">A</div><p style="font-size:10px;line-height:1.2;margin:0">Usability testing is a technique used to evaluate a product by testing it with representative users. Participants attempt realistic tasks while observers watch, listen and take notes, identifying problems and collecting qualitative and quantitative data to improve the design in the next iteration of the product.</p></div><div class="dv"><div class="dl">B</div><p style="font-size:13px;line-height:1.55;margin:0;max-width:30ch">Usability testing evaluates a product with representative users. Participants attempt realistic tasks while observers watch and take notes.</p></div></div>`,
    opts:["B: larger body size, comfortable line height and a 45–75 character measure","A: more text per line means fewer eye movements","A: smaller text looks more refined","Both are equivalent if contrast passes"],a:0,x:"Readability depends on size (≥16px for body on web), line height (~1.4–1.6) and line length (45–75 characters). Long, tight lines cause 'doubling', where the eye loses its place on the return sweep."},
   {q:"Form validation errors: which is better, and why?",ctx:`<div class="duel"><div class="dv"><div class="dl">A</div><div class="lb">Email</div><div class="in" style="border-color:#dc2626"></div><div style="color:#dc2626;font-size:11px">⚠ Enter an email like name@company.com</div><div class="lb">Phone</div><div class="in"></div></div><div class="dv"><div class="dl">B</div><div style="background:#fee2e2;color:#991b1b;font-size:11px;padding:5px;border-radius:4px">There were errors in the form.</div><div class="lb">Email</div><div class="in"></div><div class="lb">Phone</div><div class="in"></div></div></div>`,
    opts:["A: inline, specific, next to the field, with an icon and text (not colour alone)","B: a single summary is less overwhelming","B: users read the top of the page first, so errors belong there","Equal: both indicate errors"],a:0,x:"Errors should be located (next to the field), specific (what's wrong and how to fix it) and perceivable (icon + text + colour). For long forms add a linked summary at the top as well (WCAG 3.3.1/3.3.3)."},
   {q:"Mobile toolbar: which is better, and why?",ctx:`<div class="duel"><div class="dv"><div class="dl">A</div><div class="dr" style="gap:2px;justify-content:flex-start">${["✎","⧉","⤴","🗑"].map(i=>`<span style="width:18px;height:18px;display:grid;place-items:center;border:1px solid #ddd;border-radius:3px;font-size:10px">${i}</span>`).join("")}</div></div><div class="dv"><div class="dl">B</div><div class="dr" style="justify-content:space-between">${[["✎","Edit"],["⧉","Copy"],["⤴","Share"]].map(([i,l])=>`<span style="width:44px;height:44px;display:grid;place-items:center;font-size:14px;line-height:1">${i}<small style="font-size:9px">${l}</small></span>`).join("")}<span style="width:44px;height:44px;display:grid;place-items:center;font-size:14px">⋯</span></div></div></div>`,
    opts:["B: 44pt touch targets with labels, and the destructive delete moved into the overflow","A: compact icons leave more room for content","A: icons without labels are a universal language","Equal: icon size is a visual preference"],a:0,x:"Fitts's law plus signifiers: bigger targets cut mis-taps, and labels remove guessing (icons alone are often ambiguous). Keeping 'Delete' away from frequent actions prevents slips."},
   {q:"Financial data table: which is better, and why?",ctx:`<div class="duel"><div class="dv"><div class="dl">A</div><table class="dt"><tr><th style="text-align:left">Region</th><th>Revenue</th></tr><tr><td style="text-align:left">North</td><td style="text-align:right;font-variant-numeric:tabular-nums">₹1,204,500</td></tr><tr><td style="text-align:left">South</td><td style="text-align:right;font-variant-numeric:tabular-nums">₹98,250</td></tr><tr><td style="text-align:left">West</td><td style="text-align:right;font-variant-numeric:tabular-nums">₹455,000</td></tr></table></div><div class="dv"><div class="dl">B</div><table class="dt"><tr><th>Region</th><th>Revenue</th></tr><tr><td>North</td><td>₹1,204,500</td></tr><tr><td>South</td><td>₹98,250</td></tr><tr><td>West</td><td>₹455,000</td></tr></table></div></div>`,
    opts:["A: right-aligned tabular numbers line up place values for instant comparison; text stays left-aligned","B: centred columns look balanced and tidy","B: consistent alignment for every column is better","Equal: alignment is a style choice"],a:0,x:"Align numbers right (with tabular figures) so magnitudes compare at a glance, and align text left. Centred numeric columns force digit-by-digit reading."}
  ]};

QUIZZES.laws = {title:"Laws of UX",icon:"⚖️",blurb:"Apply (and correctly scope) Fitts, Hick, Jakob, Tesler, Doherty, Postel, peak-end and more.",
  qs:[
   {q:"Analytics show frequent mis-taps on mobile checkout. The 'Place order' control is a 28px text link at the top-left of the screen. Which principle best explains this?",opts:["Fitts's law: small, distant targets are slow and error-prone; make it large and in the thumb zone","Hick's law: too many choices","Jakob's law: users expect checkout elsewhere","Miller's law: too many items in memory"],a:0,x:"Movement time depends on distance and target size. On mobile, put the primary action in the bottom thumb zone, full-width or at least 44×44pt."},
   {q:"Onboarding shows 18 plan configurations on one screen and median decision time is 70 seconds. Best response?",opts:["Hick's law: reduce and group the options, recommend a default, progressively disclose the rest","Fitts's law: make the cards bigger","Von Restorff: highlight all 18 in different colours","Add a 70-second timer to create urgency"],a:0,x:"Decision time rises with the number of choices. Curate (e.g. 3 tiers plus 'customise'), set a smart default and reveal details on demand."},
   {q:"A stakeholder says: \"Miller's law says the nav can't have more than 7 items.\" What's the expert response?",opts:["Miller's 7±2 is about working-memory span, not scanning a visible menu (recognition). Nav length should come from the IA, and be validated by tree testing","Agree: 7 is the hard limit for any list","Agree, but make it 9 to be safe","Miller's law only applies to colours"],a:0,x:"A visible menu is recognition, not recall. The real lesson of Miller is about chunking and not making people hold information in memory. Validate the nav with tree tests, not a magic number."},
   {q:"Engineering proposes removing the time-zone selector and assuming everyone uses IST. 18% of users are international. Which principle applies?",opts:["Tesler's law: complexity can't be removed, only moved. The system should absorb it (auto-detect the time zone, allow override)","Hick's law: one fewer choice is always better","Jakob's law: other apps use IST","Aesthetic-usability: the form looks cleaner"],a:0,x:"Tesler's law (conservation of complexity): someone has to deal with time zones. Better the system (detect from the browser and show the zone) than users missing meetings."},
   {q:"Search takes ~1.5s and shows nothing in the meantime; participants click Search repeatedly. Which principle applies, and what's the fix?",opts:["Doherty threshold: keep responses under ~400ms or show immediate feedback (skeletons, optimistic UI, a progress state)","Fitts's law: make the button bigger","Peak-end rule: improve the ending","Postel's law: accept more search syntax"],a:0,x:"People lose flow when the system responds slower than ~400ms without feedback. Acknowledge input immediately and show progress; double submissions are the tell-tale symptom."},
   {q:"The phone field rejects \"+91 98765-43210\" and accepts only 10 bare digits. Which principle is violated?",opts:["Postel's law: be liberal in what you accept (normalise spaces, dashes and country codes) and strict in what you send","Hick's law","Von Restorff effect","Serial position effect"],a:0,x:"Accept the many ways people naturally type data, then normalise it on your side. Reject only what is genuinely invalid, and explain why."},
   {q:"You want users to notice the recommended plan among three pricing cards. What's the principle and the pitfall?",opts:["Von Restorff: make one card distinct (badge, elevation, colour), but if you highlight several, none stands out","Hick's law: remove two plans","Jakob's law: copy a competitor exactly","Miller's law: show seven plans"],a:0,x:"The isolation effect only works when distinctiveness is scarce. One emphasised option per view."},
   {q:"A bottom tab bar has 5 items. Where should the two most important destinations go?",opts:["First and last positions: the serial position effect makes them the most memorable and easiest to find","Always in the middle","Order doesn't matter on mobile","Alphabetical order"],a:0,x:"Primacy and recency make the ends of a sequence the most memorable. Many apps put Home first and Profile/Account last for this reason, and it fits Jakob's law too."},
   {q:"Participants rate a polished hi-fi prototype 6.5/7 for ease of use, yet 4 of 6 failed the core task. What's going on?",opts:["Aesthetic-usability effect: attractive designs are perceived as easier and can mask problems; weigh behavioural metrics over ratings","The task was wrong; trust the ratings","SUS is broken","Participants were lying"],a:0,x:"Attractive UIs earn tolerance, which can hide usability issues in testing. Report performance alongside perception, and consider testing lower-fidelity versions early."},
   {q:"A 25-minute tax-filing flow has limited design budget. Where does the peak-end rule say to invest?",opts:["In the most stressful moment (the peak) and the ending: a clear, reassuring confirmation and next steps","Equally across every step","Only in the first screen","In the marketing page"],a:0,x:"People judge an experience largely by its most intense moment and its end. Smooth the hardest step and make completion feel unmistakably successful."},
   {q:"Billing and shipping fields run together in one long column; users put shipping data into billing. Best principle to apply?",opts:["Gestalt common region and proximity: group each set in its own titled section with clear separation","Hick's law: remove fields","Fitts's law: make the fields bigger","Von Restorff: colour every field differently"],a:0,x:"Enclosure (a card or fieldset with a heading) plus spacing between groups creates unmistakable groupings. Also offer 'Shipping same as billing' (WCAG 3.3.7)."},
   {q:"Users abandon a profile-setup checklist, but a version showing '3 of 5 steps complete' sees much higher completion. Which effect is at play?",opts:["The Zeigarnik / goal-gradient effect: visible incomplete progress motivates completion","Hick's law","Postel's law","Tesler's law"],a:0,x:"People remember unfinished tasks and accelerate as they near a goal. Progress indicators and pre-completed first steps both leverage this. Use it ethically."}
  ]};

/* ---------- Chapter + missions (inserted after Expert Review) ---------- */
CHAPTERS.splice(1,0,{n:"UI Design Concepts",c:"#0d9488",d:"Hierarchy, Gestalt, typography, laws of UX"});
MISSIONS.forEach(m=>{ if(m.ch>=1) m.ch++; });
MISSIONS.splice(MISSIONS.findIndex(m=>m.id==="heur:3")+1,0,
 {id:"ui:0",kind:"hunt",mod:"ui",li:0,ch:1,skill:"ui",mins:5,learn:["Visual hierarchy, proximity and signifiers","Typography and colour semantics on a real landing page"]},
 {id:"duel",kind:"quiz",mod:"duel",ch:1,skill:"ui",mins:5,learn:["Compare variants side by side","Justify design decisions with principles, not taste"]},
 {id:"ui:1",kind:"hunt",mod:"ui",li:1,ch:1,skill:"ui",mins:6,learn:["Fitts, Hick and cognitive load in dashboards","Component states and design-system drift"]},
 {id:"laws",kind:"quiz",mod:"laws",ch:1,skill:"ui",mins:7,learn:["Apply the laws of UX to real findings","Avoid common misreadings (Miller's 7±2)"]}
);
(()=>{const s=Object.assign({},SKILLS);for(const k in SKILLS)delete SKILLS[k];Object.assign(SKILLS,{heur:s.heur,ui:"UI design"},s);})();
MISSIONS.find(m=>m.id==="exam").learn=["16 mixed questions across every chapter","70% to earn your certificate"];
BADGES.splice(3,0,
 {id:"ui",e:"🎨",n:"Design Critic",d:"Clear both Design Critique missions"},
 {id:"duel",e:"⚔️",n:"Duel Champion",d:"80%+ in Design Duels"},
 {id:"laws",e:"⚖️",n:"Law Abiding",d:"80%+ in Laws of UX"});
TIPS.push(
 "Squint at the screen. Whatever still stands out is your real visual hierarchy, and it should match the primary action.",
 "Miller's 7±2 is about working memory, not menu length. Visible menus are recognition; validate them with tree testing.",
 "Every component has 8+ states: default, hover, focus, active, disabled, loading, empty, error. Test the unhappy ones.",
 "Right-align numbers with tabular figures; left-align text. Never centre numeric columns."
);

/* ---------- Handbook reference cards for UI design ---------- */
const UI_HANDBOOK = [
 {e:"⚖️",t:"Laws of UX: cheat sheet",dl:[
  ["Fitts's law","The farther and smaller a target, the longer it takes to hit. Big, close targets for frequent actions; edges and corners are 'infinite' on desktop."],
  ["Hick's law","Decision time grows with the number of choices. Curate, group, set defaults, disclose progressively."],
  ["Jakob's law","Users expect your product to work like the ones they already know. Innovate on value, not on conventions."],
  ["Miller's law","Working memory holds ~4–7 chunks. Chunk information; don't make people remember across screens."],
  ["Tesler's law","Complexity is conserved. Let the system absorb it rather than the user."],
  ["Doherty threshold","Respond within ~400ms or give immediate feedback to keep users in flow."],
  ["Postel's law","Accept varied input, normalise it, and output consistently."],
  ["Von Restorff effect","The distinct item is remembered. Highlight sparingly."],
  ["Serial position effect","First and last items are remembered best."],
  ["Peak-end rule","Experiences are judged by their peak and their end."],
  ["Aesthetic-usability effect","Beautiful UIs feel easier, which can mask problems in testing."],
  ["Zeigarnik / goal-gradient","Incomplete tasks stick in memory, and motivation rises near the goal."]]},
 {e:"👁️",t:"Gestalt principles",dl:[
  ["Proximity","Near = related. Use spacing to group."],["Similarity","Look-alike = act-alike."],["Common region","Enclosed items form a group (cards, fieldsets)."],
  ["Continuity","The eye follows lines and curves: align to guide scanning."],["Closure","We complete incomplete shapes (icons, progress rings)."],
  ["Figure–ground","Foreground vs background: modals, overlays, focus."],["Common fate","Things moving together belong together (animations)."]]},
 {e:"🏔️",t:"Visual hierarchy toolkit",dl:[
  ["Levers","Size, weight, colour, contrast, position, whitespace, motion."],["Reading patterns","F-pattern (text-heavy), Z-pattern (sparse landing pages), layer-cake (headings scanning)."],
  ["One primary action","Per view, exactly one visually dominant CTA."],["Test it","Squint test · 5-second test · first-click test."]]},
 {e:"🔤",t:"Typography essentials",dl:[
  ["Body size","≥16px on web; ~17pt iOS."],["Measure","45–75 characters per line."],["Line height","~1.4–1.6 for body; tighter for headings."],
  ["Type scale","Use a modular scale (e.g. 1.25) with 4–6 sizes max."],["Case","Avoid ALL-CAPS for long text; sentence case reads fastest."],["Numbers","Tabular figures in tables, right-aligned."]]},
 {e:"🎨",t:"Colour essentials",dl:[
  ["Semantic tokens","One meaning per colour: danger, warning, success, info, brand."],["60-30-10","Dominant neutral, secondary, accent."],
  ["Contrast","4.5:1 text, 3:1 large text and UI components (WCAG)."],["Never alone","Pair colour with icon, text or pattern."],["Dark mode","Re-tune, don't invert: lower saturation, elevated surfaces."]]},
 {e:"📏",t:"Layout, spacing & grids",dl:[
  ["8-point grid","Spacing in multiples of 4/8 for consistent rhythm."],["Internal ≤ external","Space inside a group < space between groups."],
  ["Columns","12-column web grid; 4-column mobile; consistent gutters."],["Alignment","Minimise distinct alignment edges."]]},
 {e:"🔄",t:"Component state checklist",dl:[
  ["Interactive","Default · hover · focus-visible · active/pressed · disabled (with reason)."],["Data","Loading/skeleton · empty (with next step) · partial · error (with recovery) · success."],
  ["Inputs","Placeholder vs value · valid · invalid · read-only."],["Test","Slow 3G, empty accounts, API errors, very long strings, RTL."]]},
 {e:"📱",t:"Responsive & touch",dl:[
  ["Targets","≥44×44pt (Apple), ≥48×48dp (Material), WCAG 2.2 minimum 24×24px."],["Thumb zone","Primary actions at the bottom on phones; destructive actions out of easy reach."],
  ["Breakpoints","Design content-first; test at 320, 768, 1024, 1440."],["Input modes","Hover isn't available on touch; don't hide essentials behind it."]]},
 {e:"🧩",t:"Design systems",dl:[
  ["Tokens","Named decisions (color.danger, space.4, radius.md) shared by design and code."],["Components","Built once with all states and accessibility baked in."],
  ["Documentation","Usage do's and don'ts, content guidelines, examples."],["Governance","Contribution model and versioning; audit for drift regularly."]]},
 {e:"🖲️",t:"Affordances & signifiers",dl:[
  ["Affordance","What an object lets you do (a button affords pressing)."],["Signifier","What tells you so (shape, shadow, underline, cursor, label)."],
  ["False affordance","Looks interactive but isn't (underlined non-links, card shadows on static content)."],["Flat design risk","Too-flat UIs remove signifiers, so test clickability with first-click tests."]]}
];
