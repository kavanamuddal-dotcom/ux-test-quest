/* =====================================================================
   FIGMA ESSENTIALS: a chapter teaching Figma basics for UX testers:
   file audit (hunt), fundamentals challenge, handbook reference.
   Loaded after content-platform.js. Also wires all extra missions.
   ===================================================================== */

const FIG = {
  F1:{n:"Layer naming & structure",d:"Meaningful layer and frame names, tidy hierarchy, pages and sections make files navigable and handoff-ready.",t:"Open the Layers panel: 'Frame 427' and 'Rectangle 88 copy' are red flags for maintainability."},
  F2:{n:"Auto Layout",d:"Frames that stack children with direction, gap, padding and alignment, and resize as content changes, like CSS flexbox.",t:"Change a text string to something much longer: does the container grow, or does text overflow?"},
  F3:{n:"Resizing & constraints",d:"Hug contents / Fill container / Fixed sizing inside Auto Layout; constraints (left/right/center/scale) for absolutely positioned layers.",t:"Resize the parent frame to phone and desktop widths and watch which layers stretch, pin or break."},
  F4:{n:"Components & instances",d:"Main components define a pattern; instances inherit updates. Detaching breaks the link and causes drift.",t:"Select a button: a diamond icon means it's an instance. 'Detached' layers won't get design-system fixes."},
  F5:{n:"Variants & component properties",d:"Component sets group variants (size, state) and expose properties (boolean, text, instance swap) instead of dozens of separate components.",t:"Look in Assets: duplicated, inconsistently named components (Primary Hover, btn-primary-DISABLED) signal missing variants."},
  F6:{n:"Styles & variables",d:"Colour, type and effect styles, plus variables (with modes such as light/dark) are the design tokens that keep values consistent.",t:"Inspect a fill: a raw hex instead of a variable or style name means it won't update with the theme."},
  F7:{n:"Prototyping & flows",d:"Connections, triggers (on click, while hovering, after delay), actions, overlays, Smart Animate, flow starting points.",t:"Play the prototype from its starting point and try every task path; dead ends invalidate usability tests."},
  F8:{n:"Dev Mode & handoff",d:"Dev Mode shows specs, variables and code snippets; 'Ready for dev' status and annotations tell engineers what's final.",t:"Check whether frames are marked ready for dev and annotated with behaviours and edge cases."},
  F9:{n:"Layout grids & spacing",d:"Column, row and baseline grids plus spacing tokens keep layouts aligned across breakpoints.",t:"Toggle layout grids (Ctrl+G / ⌃G) and look for elements that ignore the columns or spacing scale."},
  F10:{n:"Libraries & versioning",d:"Publish shared components and styles as team libraries; use version history and branching for safe changes.",t:"Check whether components come from the published library or are local copies that have drifted."}
};
Object.assign(HICON,{F1:"🗂️",F2:"🧱",F3:"↕️",F4:"💠",F5:"🎛️",F6:"🎨",F7:"▶️",F8:"🧑‍💻",F9:"#️⃣",F10:"📚"});

HUNTS.figma = {
  title:"Figma File Audit", icon:"🖌️", cats:FIG, catLabel:"Which Figma concept is being misused?",
  type:"Figma file audit", mi:"🖌️", noun:"concept", cheat:"Figma",
  coach:"Figma file audit. Before you prototype-test or do design QA, check the file is sound. Inspect the <b>Layers</b> and <b>Assets</b> panels, the canvas and the <b>Design</b> panel, then click each problem and name the Figma concept being misused.",
  blurb:"Audit a messy Figma file before handoff and usability testing.",
  levels:[
   {name:"Checkout v3 (Figma file)",
    brief:"The team wants to run a usability test on this Figma prototype tomorrow and hand it to developers next week. Audit the file and find all 7 problems.",
    html:`<div class="mk" style="max-width:640px;background:#1e1e1e;color:#e5e5e5;font:11px/1.45 Inter,system-ui,sans-serif;border-radius:10px;overflow:hidden">
 <div style="display:flex;justify-content:space-between;align-items:center;background:#2c2c2c;padding:7px 10px;border-bottom:1px solid #3a3a3a">
  <span><b style="color:#fff">Checkout v3</b> <span style="color:#999">/ Mobile</span></span>
  <span data-hs="dev" style="display:flex;gap:6px;align-items:center"><span style="background:#3a3a3a;border-radius:5px;padding:2px 7px">Design</span><span style="color:#999">Dev Mode · 0 frames ready for dev · 0 annotations</span></span>
 </div>
 <div style="display:grid;grid-template-columns:150px 1fr 160px;min-height:330px">
  <div style="background:#2c2c2c;padding:8px;border-right:1px solid #3a3a3a">
   <div style="color:#999;font-weight:600;margin-bottom:4px">Layers</div>
   <div data-hs="names" style="line-height:1.7"># Frame 427<br>&nbsp;&nbsp;▢ Group 12<br>&nbsp;&nbsp;&nbsp;&nbsp;▭ Rectangle 88 copy<br>&nbsp;&nbsp;&nbsp;&nbsp;T Text<br>&nbsp;&nbsp;&nbsp;&nbsp;T Text copy 2</div>
   <div data-hs="det" style="margin-top:4px"># Button <span style="color:#f59e0b">(detached)</span></div>
   <div style="color:#999;font-weight:600;margin:12px 0 4px">Assets · local</div>
   <div data-hs="var" style="line-height:1.7;color:#c4b5fd">◇ Button/Primary<br>◇ Button/Primary Hover<br>◇ btn-primary-DISABLED<br>◇ Button Primary (old)<br>◇ Button/Primary/Loading</div>
  </div>
  <div style="background:#e5e5e5;position:relative;display:grid;place-items:center;padding:20px">
   <div style="position:absolute;top:8px;left:10px;color:#666;font-size:10px">Frame 427 · 375 × 812</div>
   <div data-hs="al" style="width:190px;height:150px;background:#fff;border-radius:12px;position:relative;color:#111;box-shadow:0 2px 8px rgba(0,0,0,.12)">
    <div style="position:absolute;left:14px;top:12px;font-weight:700;font-size:13px;white-space:nowrap">Wireless Headphones Pro Max Edition</div>
    <div style="position:absolute;left:14px;top:34px;color:#666">Qty 1 · Colour Midnight</div>
    <div style="position:absolute;left:14px;top:56px;font-weight:700">₹24,999</div>
    <div style="position:absolute;left:14px;bottom:12px;right:14px;background:#4f46e5;color:#fff;border-radius:8px;padding:8px;text-align:center;font-weight:700">Pay now</div>
    <div style="position:absolute;left:0;bottom:-22px;color:#db2777;font-size:9px;white-space:nowrap">⌖ children at X 14 · Y 12 (absolute)</div>
   </div>
   <div data-hs="proto" style="position:absolute;left:10px;bottom:8px;right:10px;background:#111;color:#fca5a5;border-radius:6px;padding:5px 8px;font-size:10px">▶ Prototype: no flow starting point · "Pay now" has no interaction</div>
  </div>
  <div style="background:#2c2c2c;padding:8px;border-left:1px solid #3a3a3a;display:flex;flex-direction:column;gap:7px">
   <div style="color:#999;font-weight:600">Design</div>
   <div>Auto layout <span style="float:right;color:#999">＋</span></div>
   <div style="color:#bbb">W 190 <span style="color:#777">Fixed</span> · H 150 <span style="color:#777">Fixed</span></div>
   <div style="color:#999;font-weight:600;margin-top:4px">Fill</div>
   <div><span style="display:inline-block;width:10px;height:10px;background:#fff;border:1px solid #555;vertical-align:middle"></span> ◉ surface/default</div>
   <div data-hs="tok"><span style="display:inline-block;width:10px;height:10px;background:#4f46e5;vertical-align:middle"></span> #4F46E5 · 100%</div>
   <div><span style="display:inline-block;width:10px;height:10px;background:#111;vertical-align:middle"></span> ◉ text/primary</div>
  </div>
 </div></div>`,
    issues:{
     names:{a:"F1",t:"Unnamed layers and an anonymous group",x:"'Frame 427', 'Group 12' and 'Text copy 2' make the file hard to navigate, test and hand off (devs and test scripts rely on names). Fix: semantic names (CartItemCard, Title, Price) and frames instead of groups for layout containers."},
     det:{a:"F4",t:"Detached button instance",x:"A detached instance no longer receives updates from the main component, so design-system fixes (e.g. focus state, radius) won't reach this screen. Fix: swap back to a library instance and use component properties for the needed variation."},
     var:{a:"F5",alt:["F10"],t:"Separate components instead of variants",x:"Five inconsistently named button components for what should be one component set (Type × State: default, hover, disabled, loading). Fix: combine as variants with properties and delete the 'old' copy; publish from the library."},
     al:{a:"F2",alt:["F3"],t:"Card built with absolute positioning",x:"No Auto Layout: children are placed at fixed X/Y, so the long product name overflows the card and nothing reflows for longer content or different widths. Fix: vertical Auto Layout (padding 16, gap 8), text set to Fill container with wrapping, and the card set to Hug height."},
     tok:{a:"F6",t:"Hard-coded hex instead of a variable",x:"#4F46E5 bypasses the colour variables used elsewhere, so dark mode or a brand change won't update it, and devs can't map it to a token. Fix: apply the variable (e.g. action/primary) and check Dev Mode shows the token name."},
     proto:{a:"F7",t:"Prototype isn't test-ready",x:"No flow starting point and a dead 'Pay now' button: participants will hit a dead end and the session data is invalidated. Fix: set the flow start, wire every task path (including errors and back), and run a pilot."},
     dev:{a:"F8",t:"Nothing marked ready for dev, no annotations",x:"Engineers can't tell which frames are final or how states behave, so expect guesswork and design-QA churn. Fix: mark sections Ready for dev, annotate behaviours (loading, errors, limits) and link the component documentation."}
    }}
  ]
};

QUIZZES.figmaq = {title:"Figma Fundamentals",icon:"🖌️",blurb:"Frames, Auto Layout, components, variants, variables, prototyping and Dev Mode, from a tester's perspective.",
  qs:[
   {q:"A card's content should stack vertically with 12px gaps and grow when the product name gets longer. Which Figma feature?",opts:["Auto Layout (vertical, gap 12) with the card set to Hug contents","A Group with constraints set to Scale","A layout grid with 12px gutters","Absolute position each layer"],a:0,x:"Auto Layout behaves like flexbox: direction, gap, padding and alignment, resizing as content changes. Groups only wrap layers and have no layout behaviour."},
   {q:"Inside an Auto Layout card, the 'Pay' button should stretch to the full width of the card at any screen size. Which sizing?",opts:["Fill container (horizontal)","Hug contents","Fixed width 343","Scale constraint"],a:0,x:"Hug = size to content, Fill = take the available space in the parent, Fixed = exact size. Use Fill for full-width buttons and Hug for chips and tags."},
   {q:"Frame vs Group: you need clipping, padding, Auto Layout and constraints for children. Which?",opts:["Frame","Group","Section","Slice"],a:0,x:"Frames are containers with layout, clipping, fills and constraints. Groups are just a selection wrapper whose bounds follow their children. Sections organise the canvas and flows."},
   {q:"You fixed the radius on the main Button component, but one checkout screen still shows the old button. Most likely cause?",opts:["That button is a detached instance (or a local copy), so it no longer inherits from the main component","Figma caches updates for 24 hours","Radius can't be changed on components","The screen is in Dev Mode"],a:0,x:"Detached instances and local duplicates cause drift. In design QA, check the layer icon: an instance shows the component diamond."},
   {q:"Your button exists as 24 separate components (3 sizes × 4 states × with/without icon). Better structure?",opts:["One component set with variant properties (Size, State) plus a boolean 'Has icon' and an instance-swap property for the icon","Keep 24 components but sort them alphabetically","Use one component and detach it for each state","Create a page per state"],a:0,x:"Variants and component properties keep one source of truth, make testing states easy, and map neatly to code component props."},
   {q:"The product needs light and dark themes across 120 screens. Most maintainable Figma approach?",opts:["Colour variables in a collection with Light and Dark modes, applied to every fill; switch the mode on frames","Duplicate every screen and recolour by hand","Use a Dark Mode plugin each time","Apply a black layer at 80% opacity"],a:0,x:"Variables with modes are Figma's design tokens. They also power prototypes (switching theme per frame) and appear by name in Dev Mode."},
   {q:"In a usability-test prototype you want buttons to show a hover state without wiring every screen. How?",opts:["Interactive components: add a 'While hovering' (or 'On click') interaction between variants inside the component set","Duplicate every screen with the hover state","Use Smart Animate on every frame","It isn't possible in Figma"],a:0,x:"Interactions defined between variants work everywhere the component is used, so they're consistent and quick to maintain."},
   {q:"Smart Animate isn't animating between two frames; it just cuts. Most likely reason?",opts:["Corresponding layers don't have matching names and hierarchy across the frames","Smart Animate only works on mobile frames","The frames use Auto Layout","The animation duration is over 300ms"],a:0,x:"Smart Animate matches layers by name and hierarchy. Consistent naming (see layer hygiene) matters for prototyping too."},
   {q:"You're preparing a Figma prototype for a remote usability test. Which setup matters most?",opts:["Set the correct flow starting point, wire all task paths (including back and errors), turn off hotspot hints, pick the right device frame, and pilot it","Share the edit link so participants can explore layers","Leave hotspot hints on so participants can find things","Start the prototype on the final screen"],a:0,x:"Hotspot hints (flashing clickable areas after a misclick) lead participants and inflate success. Dead ends and missing paths invalidate tasks."},
   {q:"A developer asks for the exact spacing, colour token and typography for a card. Where should they look?",opts:["Dev Mode: inspect shows measurements, variables/styles by name, and code snippets for frames marked Ready for dev","A screenshot pasted in Slack","The prototype view","Version history"],a:0,x:"Dev Mode is built for handoff, with annotations, statuses, component documentation links and comparison of changes."},
   {q:"As a tester doing design QA, how do you quickly measure the distance between two elements in Figma?",opts:["Select one element and hold Option (Mac) / Alt (Windows) while hovering the other","Draw a rectangle between them","Export both to PNG","Use the prototype view"],a:0,x:"Option/Alt-hover shows red distance measurements, which is invaluable for comparing a build against the design."},
   {q:"Which shortcut adds Auto Layout to the selected layers?",opts:["Shift + A","⌥⌘K / Ctrl+Alt+K","⌥⌘B / Ctrl+Alt+B","⌘G / Ctrl+G"],a:0,x:"Shift+A = Auto Layout. ⌥⌘K = create component, ⌥⌘B = detach instance, ⌘G = group (⌥⌘G = frame selection)."},
   {q:"Your component library is used by 6 product teams. A big redesign of the Button is planned. Safest workflow?",opts:["Make the change on a branch (or a new version), review it, then publish the library update with release notes so consumers can review and accept it","Edit the main component directly on Friday evening","Ask each team to detach their buttons first","Duplicate the library file"],a:0,x:"Branching, review and published updates give consumers control. Library updates show what changed before teams accept them."}
  ]};

const FIGMA_HANDBOOK = [
 {e:"🧭",t:"Figma interface basics",dl:[
  ["Toolbar","Move (V), Frame (F), Rectangle (R), Text (T), Pen (P), Comment (C)."],
  ["Left panel","Pages, Layers, Assets (components, styles, variables from libraries)."],
  ["Right panel","Design (properties), Prototype (interactions), and Dev Mode (inspect, code)."],
  ["Canvas","Frames are artboards; Sections organise flows; zoom with ⇧1 (fit all) / ⇧2 (fit selection)."]]},
 {e:"🧱",t:"Frames, groups & Auto Layout",dl:[
  ["Frame (F / ⌥⌘G)","Container with fills, clipping, constraints and layout."],["Group (⌘G)","A simple wrapper with no layout; avoid for UI containers."],
  ["Auto Layout (⇧A)","Direction, gap, padding, alignment, wrap. Children: Hug / Fill / Fixed; min/max width."],
  ["Absolute position","Take one child out of the flow (e.g. a badge pinned to a corner)."],
  ["Constraints","For non-auto-layout children: Left, Right, Left & right, Center, Scale."]]},
 {e:"💠",t:"Components & variants",dl:[
  ["Create (⌥⌘K)","Main component (purple diamond) → instances inherit changes."],["Overrides","Change text, instance swaps and visibility without detaching."],
  ["Detach (⌥⌘B)","Breaks the link. Avoid it, because it causes drift."],["Variants","A component set with properties (Size, State, Type)."],
  ["Component properties","Boolean (show icon), Text (label), Instance swap (icon), Variant."],["Slots/nesting","Build complex components from smaller ones (atomic design)."]]},
 {e:"🎨",t:"Styles & variables (tokens)",dl:[
  ["Styles","Colour, text, effect and grid styles, applied by name."],["Variables","Colour, number, string and boolean values, organised in collections."],
  ["Modes","Light/Dark, brands, density or locales, switchable per frame."],["Aliasing","Semantic tokens (action/primary) point to primitives (indigo/600)."],
  ["In Dev Mode","Developers see token names, not raw hex values."]]},
 {e:"▶️",t:"Prototyping",dl:[
  ["Connection","Trigger (On click, While hovering, After delay, Key/gamepad) → Action (Navigate, Open overlay, Swap, Back, Scroll to)."],
  ["Smart Animate","Animates matching layer names between frames."],["Interactive components","Interactions between variants reused everywhere."],
  ["Flows","Set starting points per task; share flow-specific links."],["Advanced","Variables, conditionals and expressions for realistic state (cart counts, form logic)."]]},
 {e:"🧪",t:"Figma for usability testing",dl:[
  ["Before the test","Wire every task path and error state, set the flow start, choose the device frame, turn off hotspot hints, and pilot."],
  ["Sharing","Prototype link with 'can view prototypes' only; hide comments and the Figma UI."],
  ["Limits","Prototypes can't take real text input and are largely invisible to screen readers. Use coded prototypes for accessibility testing."],
  ["Tools","Integrations such as Maze or Useberry add task metrics and heatmaps to Figma prototypes."],
  ["Afterwards","Log findings as comments pinned to frames and link clips; tag designers."]]},
 {e:"🔍",t:"Design QA checklist (build vs Figma)",dl:[
  ["Spacing","⌥-hover measurements vs the build (DevTools)."],["Tokens","Colours and type use variables/styles, and the build uses the same tokens."],
  ["States","Every variant (hover, focus, disabled, loading, error, empty) exists in the build."],
  ["Responsiveness","Resize frames and compare Auto Layout behaviour with the build at each breakpoint."],
  ["Content","Long strings, translations, missing images, zero and huge numbers."]]},
 {e:"⌨️",t:"Handy shortcuts (Mac · Windows)",dl:[
  ["Auto Layout","⇧A · Shift+A"],["Create component","⌥⌘K · Ctrl+Alt+K"],["Detach instance","⌥⌘B · Ctrl+Alt+B"],
  ["Frame selection","⌥⌘G · Ctrl+Alt+G"],["Measure","Hold ⌥ · Alt"],["Layout grids","⌃G · Ctrl+Shift+4"],["Show/hide UI","⌘\\ · Ctrl+\\"],["Quick actions","⌘/ · Ctrl+/"]]}
];

/* ---------- Wire up: missions, chapter, skills, badges, exam ---------- */
(function wireExtraContent(){
  // Hunt metadata for the earlier modules (used by engine/hunt/quiz generically)
  Object.assign(HUNTS.heur,{type:"Heuristic review",mi:"🔍",noun:"cause",cheat:"Heuristics",q:"Which heuristic is primarily violated?",
    coach:"Expert review mode. Move the 🔍 lens over the screen and <b>click whatever you'd log as a finding</b>. Then pick the heuristic. In advanced levels some issues fit two heuristics, and either defensible answer scores. Misclicks lower your accuracy, so be deliberate."});
  Object.assign(HUNTS.a11y,{type:"Accessibility audit",mi:"♿",noun:"criterion",cheat:"WCAG",q:"Which WCAG criterion fails?",
    coach:"Accessibility audit. Grey monospace notes are <b>DevTools hints</b> (what you'd see in the code). Click each barrier and map it to the WCAG success criterion it fails."});
  Object.assign(HUNTS.ui,{type:"Design critique",mi:"🎨",noun:"principle",cheat:"UI principles",q:"Which UI design principle is broken?",
    coach:"Design critique. Look at the screen like a design lead in a crit: hierarchy, grouping, type, colour, target sizes, states. <b>Click each design flaw</b> and name the principle it breaks. The cheat sheet lists all 16 principles."});
  HUNTS.resp.q="Which responsive design issue is this?"; HUNTS.figma.q="Which Figma concept is being misused?";

  // UI chapter gains platform + responsive missions (after Laws of UX)
  const at=MISSIONS.findIndex(m=>m.id==="laws")+1;
  MISSIONS.splice(at,0,
   {id:"platforms",kind:"quiz",mod:"platforms",ch:1,skill:"ui",mins:7,learn:["Material Design 3 rules: targets, nav by window size class, FAB, dialogs, colour roles","Apple HIG rules: tab bars, alerts, Dynamic Type, safe areas","When to follow platform conventions"]},
   {id:"resp:0",kind:"hunt",mod:"resp",li:0,ch:1,skill:"ui",mins:6,learn:["Audit a real page at phone width","Overflow, nav priority, images, tables, hover, safe areas, zoom"]},
   {id:"responsive",kind:"quiz",mod:"responsive",ch:1,skill:"ui",mins:6,learn:["Content-driven breakpoints and container queries","Fluid type, art direction, reflow (WCAG 1.4.10)","Testing responsive UIs on real devices"]});
  // New chapter: Figma Essentials (index 2)
  CHAPTERS.splice(2,0,{n:"Figma Essentials",c:"#a259ff",d:"Figma basics for testers: Auto Layout, components, prototypes, handoff"});
  MISSIONS.forEach(m=>{ if(m.ch>=2) m.ch++; });
  const at2=MISSIONS.findIndex(m=>m.id==="responsive")+1;
  MISSIONS.splice(at2,0,
   {id:"figmaq",kind:"quiz",mod:"figmaq",ch:2,skill:"figma",mins:7,learn:["Frames vs groups, Auto Layout sizing (Hug/Fill/Fixed)","Components, variants, variables and modes","Prototyping for usability tests, Dev Mode and design QA"]},
   {id:"figma:0",kind:"hunt",mod:"figma",li:0,ch:2,skill:"figma",mins:6,learn:["Audit a Figma file before testing and handoff","Spot detached instances, hard-coded values and dead-end prototypes"]});
  // Skills: insert Figma after UI design
  const s=Object.assign({},SKILLS); for(const k in SKILLS) delete SKILLS[k];
  Object.assign(SKILLS,{heur:s.heur,ui:s.ui,figma:"Figma"},s);
  // Badges
  BADGES.splice(BADGES.findIndex(b=>b.id==="laws")+1,0,
   {id:"platform",e:"📲",n:"Platform Native",d:"80%+ in Platform Guidelines"},
   {id:"resp",e:"📐",n:"Responsive Pro",d:"Clear the Responsive Audit and 80%+ in the Responsive Design Lab"},
   {id:"figma",e:"🖌️",n:"Figma Fluent",d:"Clear the Figma File Audit and 80%+ in Figma Fundamentals"});
  TIPS.push(
   "Before prototype testing in Figma: set the flow start, wire every path, turn off hotspot hints, and pilot.",
   "Material wants 48dp targets; Apple wants 44pt. WCAG 2.2's 24px is the floor, not the goal.",
   "Choose breakpoints where your content breaks, not at device widths. Test on real devices anyway.");
})();

/* Final exam recipe: [kind, module, count]. buildExam() in quiz.js reads this. */
const EXAM_RECIPE=[["hunt","heur",1],["hunt","a11y",1],["hunt","ui",1],["hunt","resp",1],["hunt","figma",1],
  ["quiz","laws",1],["quiz","platforms",1],["quiz","responsive",1],["quiz","figmaq",1],
  ["quiz","studio",2],["quiz","critique",1],["quiz","facil",2],["quiz","triage",1],["quiz","stats",2]];
const EXAM_N=EXAM_RECIPE.reduce((a,r)=>a+r[2],0);
MISSIONS.find(m=>m.id==="exam").learn=[`${EXAM_N} mixed questions across every chapter`,"70% to earn your certificate"];
