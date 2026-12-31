/* =====================================================================
   LEVEL 1 · BEGINNER
   Two Handbook topics (UX basics; UI components & patterns), 8 sections,
   8 interactive diagrams, 2 quiz missions in a new first chapter,
   badges, glossary entries. Also defines CURRICULUM: the learning order
   of every Handbook topic, grouped by level (applyCurriculum()).
   Loaded after content-consistency.js. Guards keep it runnable in CI.
   ===================================================================== */

/* ---------------- CURRICULUM ORDER ---------------- */
const CURRICULUM=[
 ["beginner",   "🌱 Beginner",     ["basics","ui","patterns","foundations","heur","figma"]],
 ["intermediate","🌿 Intermediate",["process","research","design","session","testing","consistency","platforms","psych","interact","a11y"]],
 ["advanced",   "🌳 Advanced",     ["stats","inclusive","behaviour","trust","ai","futures","strategy"]]];
function applyCurriculum(){
  const want=CURRICULUM.flatMap(l=>l[2]).filter(k=>NOTES[k]);
  const rest=NOTE_ORDER.filter(k=>!want.includes(k));
  NOTE_ORDER.splice(0,NOTE_ORDER.length,...want,...rest);
}
function topicLevel(k){ const l=CURRICULUM.find(l=>l[2].includes(k)); return l?l[1]:""; }

/* ---------------- TOPIC: UX BASICS ---------------- */
NOTES.basics={icon:"🌱",title:"UX basics",intro:"Start here. What UX and UI actually mean, what makes something usable, and the design principles every other topic builds on.",sections:[
 {id:"bs-uxui",t:"UX vs UI vs CX vs product design",
  def:"<b>UX</b> (user experience) is how it feels to use a product from start to finish; <b>UI</b> (user interface) is the screens, controls and visuals you interact with.",
  o:"<p>People mix these terms up, so it helps to know where each one sits. Jesse James Garrett's <b>5 planes</b> show the layers of any digital product, from abstract to concrete: <b>Strategy → Scope → Structure → Skeleton → Surface</b>. UX spans all five; UI design lives mostly in the skeleton and surface.</p>",
  k:["<b>UX design</b>: research, flows, information architecture and usability; is the product useful and easy?","<b>UI design</b>: layout, components, typography, colour and states; is the interface clear and attractive?","<b>CX</b> (customer experience): every touchpoint with the company: ads, buying, delivery, support, billing, not just the app","<b>Product design</b>: UX + UI + business thinking; product designers often own an area end to end","<b>Service design</b>: the people, processes and systems behind the experience (staff, tools, policies)","Strategy (why) · Scope (what features) · Structure (how it's organised) · Skeleton (where things go) · Surface (how it looks)"],
  ex:"A food-delivery app has a beautiful UI, but orders arrive late and refunds take two weeks. The UI is good, the UX of ordering is OK, and the CX is poor, because delivery and support are part of the customer's experience.",
  m:["Saying 'UX/UI' as if it's one job","Thinking a nice-looking screen means good UX","Ignoring the offline parts of the experience (support, delivery)"],
  tip:"When you report a finding, say which plane it belongs to. 'The button is hard to see' is surface; 'users can't find refunds' is structure; 'refunds aren't offered online at all' is scope.",go:["basicsq"]},
 {id:"bs-usability",t:"Usability's 5 quality components",
  def:"<b>Usability</b> is how easily and pleasantly people can use a product to reach their goal.",
  o:"<p>ISO 9241-11 defines usability as <b>effectiveness, efficiency and satisfaction</b> for specified users and goals in a specified context. Jakob Nielsen breaks it into <b>5 quality components</b>, which tell you what to measure.</p>",
  k:["<b>Learnability</b>: how easy is it the first time? (first-use task success)","<b>Efficiency</b>: once learned, how fast can people do it? (time on task, clicks)","<b>Memorability</b>: after a break, can people still use it? (returning-user success)","<b>Errors</b>: how many mistakes, how serious, and how easy to recover?","<b>Satisfaction</b>: how pleasant is it? (SUS, SEQ, interviews)","Which matters most depends on the product: a kiosk needs learnability; a trading tool needs efficiency; a tax app used once a year needs memorability","<b>Utility</b> (does it do what users need?) + <b>usability</b> (is it easy?) = <b>usefulness</b>"],
  ex:"A railway ticket kiosk is used once by tourists, so learnability and error prevention matter most. The station staff's booking tool is used 200 times a day, so efficiency (keyboard shortcuts, saved routes) matters most.",
  m:["Measuring only satisfaction ('users liked it') and calling it usable","Optimising for experts when most users are first-timers, or the reverse"],
  tip:"Before a test, pick the 1–2 components that matter most for this product and choose metrics for them. It keeps your test plan focused.",go:["basicsq"]},
 {id:"bs-ucd",t:"User-centred design principles (Norman)",
  def:"<b>User-centred design</b> (UCD) means designing around real users' needs, abilities and context, and testing with them throughout.",
  o:"<p>UCD is an iterative cycle: <b>understand context → specify requirements → design → evaluate</b>, repeat (ISO 9241-210). Don Norman's principles explain what makes a design understandable at a glance.</p>",
  k:["<b>Visibility</b>: the important controls and the current state can be seen","<b>Feedback</b>: every action gets a quick, clear response","<b>Affordance</b> and <b>signifiers</b>: what an object lets you do, and the cues that show it","<b>Mapping</b>: the relationship between controls and their effects is natural (layout matches what it controls)","<b>Constraints</b>: limit what users can do so errors are impossible or unlikely (disabled dates, input masks)","<b>Consistency</b>: similar things look and work the same way","<b>Conceptual model</b>: the design helps users form a correct idea of how it works"],
  ex:"A stove with four burners in a square but four knobs in a row forces people to read labels or guess. Placing the knobs in the same square layout (natural mapping) removes the errors with no extra text.",
  m:["Designing for yourself ('I would use it like this')","Adding labels to fix a mapping problem instead of fixing the layout","Testing only at the end instead of throughout"],
  tip:"When users hesitate before acting, ask yourself which principle is missing: can they see it (visibility), tell what it does (signifier), predict its effect (mapping) or tell what happened (feedback)?",go:["basicsq"]}
]};

/* ---------------- TOPIC: UI COMPONENTS & PATTERNS ---------------- */
NOTES.patterns={icon:"🧱",title:"UI components & patterns",intro:"The building blocks you'll see in every product: controls, navigation, icons, feedback states and touch. Know when to use each one, and how to spot when the wrong one was chosen.",sections:[
 {id:"bp-components",t:"UI components 101: choosing the right control",
  def:"<b>UI components</b> are reusable interface parts (buttons, inputs, checkboxes, toggles, dropdowns) that each solve one kind of interaction.",
  o:"<p>Choosing the wrong control is one of the most common usability problems. The right choice depends on <b>how many options</b> there are, whether users pick <b>one or many</b>, and whether the change happens <b>immediately</b> or after saving.</p>",
  k:["<b>Button</b> = do an action ('Pay ₹499'); <b>link</b> = go somewhere ('View terms')","<b>Radio buttons</b>: choose exactly one from 2–6 visible options","<b>Dropdown (select)</b>: choose one from many (7+) options, or when space is tight; avoid for 2–3 options","<b>Checkboxes</b>: choose any number (0 to all); a single checkbox for agree or opt-in","<b>Toggle switch</b>: on/off that takes effect <b>immediately</b> (Wi-Fi); use a checkbox if it needs a Save button","<b>Segmented control</b>: switch between 2–5 views or modes","<b>Text input</b>: free entry; use the right keyboard type (numeric for OTP and phone)","Every component needs its states: default, hover, focus, pressed, disabled, error, loading"],
  ex:"A sign-up form uses a dropdown with just 'Male / Female / Other'. That's 3 taps to choose. Visible radio buttons need 1 tap and show all options at once.",
  m:["Using toggles in a form that only applies after 'Save'","Styling a link as a button (or a button as a link), which confuses keyboard and screen-reader users","Dropdowns for countries without type-ahead search"],
  tip:"In a heuristic review, list every control and ask: one or many? how many options? immediate or saved? You'll find mismatches in almost every product.",go:["patternsq"]},
 {id:"bp-nav",t:"Navigation patterns",
  def:"<b>Navigation patterns</b> are the standard ways users move around a product: tab bars, top navigation, side navigation, menus and breadcrumbs.",
  o:"<p>Good navigation answers three questions at every moment: <b>Where am I? Where can I go? How do I get back?</b> The right pattern depends on the platform, the number of top-level sections and how deep the content goes.</p>",
  k:["<b>Bottom tab bar</b> (mobile): 3–5 top-level destinations, always visible, one tap away","<b>Top navigation bar</b> (web): 4–8 main sections on wide screens","<b>Side navigation / navigation rail</b>: many sections or apps with deep hierarchies (dashboards, admin tools)","<b>Hamburger menu</b>: saves space but hides options, so discoverability and use drop; use it for secondary items","<b>Breadcrumbs</b>: show where you are in a deep hierarchy and let users jump up levels (e-commerce, docs)","<b>Pagination vs infinite scroll vs 'Load more'</b>: pagination for finding and comparing items; infinite scroll for casual browsing feeds","Highlight the current location, and keep navigation in the same place on every screen"],
  ex:"A banking app moved 'Payments' from the bottom tab bar into a hamburger menu to 'clean up' the home screen. Usage of bill payments dropped sharply, because out of sight is out of mind.",
  m:["Hiding primary destinations in a hamburger on mobile","More than 5 items in a bottom tab bar","No clear 'you are here' indicator"],
  tip:"Use tree testing to check your navigation labels before building, and first-click tests to see whether people find the right entry point.",go:["patternsq"]},
 {id:"bp-icons",t:"Iconography and imagery",
  def:"<b>Icons</b> are small symbols that represent actions, objects or states; <b>imagery</b> is the photos and illustrations that support content.",
  o:"<p>Very few icons are understood by everyone. Universal ones (home, search, close, play, print) work alone; most others are ambiguous and need a <b>text label</b>. Icons speed up recognition only once people know what they mean.</p>",
  k:["Label icons by default; icon-only works only for universally known symbols or very frequent actions","Ambiguous examples: ♡ (like? save? favourite?), ★ (rate? favourite?), ☰ (menu? list view?)","Use one icon style: same stroke, size, grid and corner style (outline vs filled used consistently, e.g. filled = selected)","Keep metaphors stable: one icon per concept everywhere","Touch target of an icon button ≥ 44×44 pt (iOS) / 48×48 dp (Android), even if the glyph is 24 px","Icon-only buttons need an accessible name (aria-label) for screen readers","Imagery: use real, relevant photos; avoid decorative stock images that push content down; add alt text that describes the purpose"],
  ex:"A travel app shows a ♡ on hotel cards. In testing, half the participants think it means 'like' (social) and half think it means 'save for later'. Adding the label 'Save' makes it clear.",
  m:["Icon-only toolbars with no tooltips or labels","Mixing outlined and filled icons at random","Using an icon from another context (a floppy disk for 'download')"],
  tip:"Run a quick icon test: show icons without labels and ask participants what each does. Anything below roughly 80% correct needs a label.",go:["patternsq"]},
 {id:"bp-feedback",t:"Feedback and loading states",
  def:"<b>Feedback states</b> tell users what the system is doing: loading, empty, error, success or partly done.",
  o:"<p>This is Nielsen's heuristic #1 (visibility of system status) in practice. Response-time research gives three limits: <b>0.1 s</b> feels instant, <b>1 s</b> keeps the flow of thought, <b>10 s</b> is the limit of attention. Choose the feedback to match the wait.</p>",
  k:["Under 0.1 s: just show the result, no indicator needed","0.1–1 s: no spinner (it would flash); a subtle change is enough","1–10 s: a spinner for actions, or a <b>skeleton screen</b> for loading content (shows the layout, feels faster)","Over 10 s: a <b>progress bar</b> with percentage or steps, time remaining, and a way to cancel or continue in the background","<b>Empty state</b>: explain why it's empty and give the next action ('No trips yet · Plan a trip')","<b>Error state</b>: what happened, why and how to fix it, keeping the user's input","<b>Success state</b>: confirm what happened ('Payment of ₹2,499 sent to Asha'), with the next step","Optimistic UI: show the result immediately and roll back if it fails (likes, messages)"],
  ex:"A payment screen shows only a spinner for 25 seconds. Users think it froze and press Pay again, causing double charges. A step-by-step status ('Contacting bank… 2 of 3') and disabling the button fixes both problems.",
  m:["Spinners with no end and no explanation","Blank screens instead of empty states","Clearing the form after an error"],
  tip:"Test every screen in all its states (empty, loading, partial, error, success, offline), not just the 'happy path' that's in the mock-up.",go:["patternsq"]},
 {id:"bp-touch",t:"Mobile and touch basics",
  def:"<b>Touch design</b> makes interfaces easy to use with fingers: big enough targets, reachable positions and familiar gestures.",
  o:"<p>Fingers are less precise than a mouse pointer, and most people use their phone with one hand, often with the thumb. Steven Hoober's research found about 49% of people hold the phone in one hand. That makes the <b>thumb zone</b> (bottom and centre of the screen) the easiest area to reach.</p>",
  k:["Minimum touch target: <b>44×44 pt</b> (Apple), <b>48×48 dp</b> (Material); WCAG 2.2 AA requires at least <b>24×24 CSS px</b> or enough spacing","Leave at least 8 dp between targets to avoid mis-taps","Put frequent and primary actions in the easy-reach zone (bottom); destructive actions away from it","Top corners are hard to reach one-handed, so avoid putting the main action there","Gestures (swipe, long-press, pinch) are hidden: always offer a visible alternative","No hover on touch: don't hide important information behind hover","Consider keyboards covering the screen, landscape mode and large text settings"],
  ex:"A shopping app puts 'Add to cart' in the top-right corner. One-handed users have to shift their grip, and some drop off. Moving it to a sticky bottom bar increases add-to-cart taps.",
  m:["Tiny close (×) buttons on pop-ups","Swipe-only actions with no visible button","Placing 'Delete' right next to 'Save'"],
  tip:"Test on real phones, one-handed, while standing or walking. Emulators on a desktop hide most touch problems.",go:["patternsq"]}
]};

/* ---------------- QUIZZES ---------------- */
QUIZZES.basicsq={title:"UX Basics Check",icon:"🌱",blurb:"UX vs UI vs CX, the 5 usability components and Norman's design principles.",
 qs:[
  {q:"A food-delivery app looks great, but orders arrive late and refunds take two weeks. Which statement is most accurate?",opts:["The UI is good, but the customer experience (CX) is poor, because delivery and support are part of the experience","The UX is excellent because the UI is beautiful","It's purely an engineering problem, not experience","CX and UI mean the same thing"],a:0,x:"CX covers every touchpoint with the company, including delivery and support, not just the screens."},
  {q:"In Garrett's 5 planes, which plane is about which features the product includes?",opts:["Scope","Surface","Skeleton","Structure"],a:0,x:"Strategy (why) → Scope (what features and content) → Structure (organisation) → Skeleton (layout) → Surface (visuals)."},
  {q:"'Users can't find where to get a refund because it's buried under Settings > Account > Other.' Which plane is this problem on?",opts:["Structure (information architecture)","Surface (visual design)","Strategy","None, it's a UI colour issue"],a:0,x:"Where things are organised is structure. Fixing colours wouldn't solve it."},
  {q:"A railway ticket kiosk is used mostly by first-time visitors. Which usability component matters most?",opts:["Learnability (and error prevention)","Efficiency for expert users","Memorability","Keyboard shortcuts"],a:0,x:"First-time users need it to be easy on the first try."},
  {q:"An income-tax filing app is used once a year. Which component deserves special attention?",opts:["Memorability: returning users must be able to use it again after a long break","Efficiency through shortcuts","Learnability only for experts","Satisfaction only"],a:0,x:"Infrequent use means people forget. Memorability measures how well they cope after a break."},
  {q:"Your team says 'Users said they liked it, so it's usable.' What's missing?",opts:["Satisfaction is only one component; you also need evidence on effectiveness (success), efficiency and errors","Nothing, liking means usable","A bigger survey","A more attractive UI"],a:0,x:"People often rate a product highly even when they failed tasks. Measure behaviour as well as opinion."},
  {q:"Four burners are arranged in a square, but the four knobs are in a row. Users keep turning on the wrong burner. Which principle is broken?",opts:["Mapping","Feedback","Consistency","Aesthetics"],a:0,x:"Natural mapping means the layout of controls matches what they control. Labels are a workaround, not a fix."},
  {q:"A date picker greys out past dates so users can't book a hotel for yesterday. Which principle is this?",opts:["Constraints","Visibility","Mapping","Affordance"],a:0,x:"Constraints limit possible actions so errors can't happen."},
  {q:"Which best describes user-centred design?",opts:["An iterative process: understand users and context, define requirements, design, evaluate with users, and repeat","Designing what the CEO prefers","Testing once just before launch","Copying competitors' features"],a:0,x:"UCD (ISO 9241-210) involves users throughout and iterates based on evaluation."}
 ]};
QUIZZES.patternsq={title:"UI Patterns Lab",icon:"🧱",blurb:"Choose the right control, navigation pattern, icon, feedback state and touch target.",
 qs:[
  {q:"Users must pick their gender from 'Male / Female / Other / Prefer not to say'. Which control is best?",opts:["Radio buttons (all options visible, one choice)","A dropdown","Checkboxes","A toggle switch"],a:0,x:"2–6 options with a single choice: radio buttons show everything and need one tap."},
  {q:"In a settings form with a Save button, there's a 'Receive newsletter' option. Toggle or checkbox?",opts:["Checkbox, because the change applies only after Save; toggles imply immediate effect","Toggle, because it looks modern","Radio buttons","A dropdown with Yes/No"],a:0,x:"Toggles work like light switches (immediate). Inside a form that needs saving, use a checkbox."},
  {q:"'View our refund policy' opens a new page. What should it be?",opts:["A link, because it navigates somewhere","A primary button","A toggle","A checkbox"],a:0,x:"Buttons do actions; links go places. Mixing them confuses expectations and assistive technology."},
  {q:"A mobile app has 4 main sections that people switch between often. Best navigation pattern?",opts:["A bottom tab bar","A hamburger menu","Breadcrumbs","A footer link list"],a:0,x:"Tab bars keep 3–5 top-level destinations visible and one tap away."},
  {q:"An electronics store has categories 4 levels deep (Electronics > Audio > Headphones > Wireless). What helps users know where they are and go back up?",opts:["Breadcrumbs","Infinite scroll","A toggle","A carousel"],a:0,x:"Breadcrumbs show location in a hierarchy and let users jump up levels."},
  {q:"In testing, half of participants think a ♡ on hotel cards means 'like' and half think 'save'. Best fix?",opts:["Add a visible text label ('Save')","Make the heart bigger","Change it to a star","Animate the heart"],a:0,x:"Most icons are ambiguous. Labels remove the guesswork."},
  {q:"An icon-only 'Share' button has no visible text. What's required for screen-reader users?",opts:["An accessible name, e.g. aria-label=\"Share\"","Nothing, the icon is enough","A tooltip that appears after 5 seconds","A bigger icon"],a:0,x:"Without an accessible name, screen readers announce just 'button'."},
  {q:"Exporting a large report takes about 40 seconds. Which feedback is best?",opts:["A progress bar with steps or percentage, an estimate, and the option to continue working while it finishes","A spinner with no text","Nothing, then show the file","A success message straight away"],a:0,x:"Waits over ~10 seconds need progress, an estimate and control."},
  {q:"A new user opens 'My trips' and has no trips yet. What should the screen show?",opts:["An empty state: a short explanation and a clear next action ('Plan your first trip')","A blank white screen","An error message","A loading spinner forever"],a:0,x:"Empty states are an opportunity to guide the next action."},
  {q:"What's the minimum touch-target size recommended by Apple and Google?",opts:["44×44 pt (Apple) and 48×48 dp (Material)","16×16 px","24×24 dp for everything","100×100 px"],a:0,x:"WCAG 2.2 AA's minimum is 24×24 CSS px (or enough spacing), but platform guidance is larger for comfort."},
  {q:"Where should the main action go for one-handed phone use?",opts:["The bottom or centre of the screen (thumb zone), e.g. a sticky bottom bar","The top-left corner","Hidden behind a swipe gesture only","In a hover tooltip"],a:0,x:"The thumb reaches the bottom and centre most easily. Top corners need a grip change."},
  {q:"An email app supports swipe-to-archive. What else is needed?",opts:["A visible alternative (an Archive button or menu option), because gestures are hidden","Nothing, swipes are intuitive","A tutorial video","A longer swipe distance"],a:0,x:"Gestures have no signifier. Always provide a visible way to do the same thing."},
  {q:"After a failed payment the form is cleared and shows 'Error 502'. What's wrong?",opts:["The error doesn't explain what happened or how to fix it, and it throws away the user's input","Nothing","The error should be red only","It should show a spinner instead"],a:0,x:"Good error states keep input and explain the problem and next step in plain language."},
  {q:"A shopping app puts 'Add to cart' top-right and 'Delete' in the bottom bar. What would you recommend?",opts:["Move 'Add to cart' into the easy-reach bottom area and move destructive actions away from it","Keep it, top-right is standard","Make both buttons red","Hide both in a menu"],a:0,x:"Primary actions in the thumb zone; destructive actions where they're hard to hit by accident."},
  {q:"A skeleton screen is best used for…",opts:["Loading content that takes about 1–10 seconds, by showing the layout before the data arrives","Errors","Actions that take 0.05 seconds","Long file uploads over a minute"],a:0,x:"Skeletons make content loads feel faster. Very long tasks need a progress bar."}
 ]};

/* ---------------- CHAPTER / MISSIONS / BADGES / EXAM ---------------- */
(function(){
  CHAPTERS.unshift({n:"UX & UI Basics",c:"#16a34a",d:"Start here: UX vs UI, usability, design principles and core UI patterns"});
  MISSIONS.forEach(m=>{ m.ch++; });
  MISSIONS.unshift(
   {id:"basicsq",kind:"quiz",mod:"basicsq",ch:0,skill:"ui",mins:5,learn:["UX vs UI vs CX, and Garrett's 5 planes","The 5 usability components","Norman's principles: mapping, constraints, feedback"]},
   {id:"patternsq",kind:"quiz",mod:"patternsq",ch:0,skill:"ui",mins:7,learn:["Choose the right control: radio, dropdown, checkbox, toggle","Navigation patterns, icons and labels","Feedback states and touch targets"]});
  BADGES.unshift(
   {id:"basics",e:"🌱",n:"Basics Builder",d:"80%+ in the UX Basics Check"},
   {id:"patterns",e:"🧱",n:"Pattern Spotter",d:"80%+ in the UI Patterns Lab"});
  TIPS.push("Buttons do things; links go places.","Toggles act immediately. If a setting needs 'Save', use a checkbox.","Label your icons. Only a handful (home, search, close, play) are understood by almost everyone.");
  EXAM_RECIPE.push(["quiz","basicsq",1],["quiz","patternsq",1]);
  EXAM_N=EXAM_RECIPE.reduce((a,r)=>a+r[2],0);
  MISSIONS.find(m=>m.id==="exam").learn[0]=`${EXAM_N} mixed questions across every chapter`;
})();
applyCurriculum();

/* ---------------- GLOSSARY ---------------- */
if(typeof GLOSSARY!=="undefined"){
 const have=new Set(GLOSSARY.map(g=>g.t.toLowerCase()));
 [{t:"UX",f:"User experience",c:"Process",cs:1,al:["user experience"],d:"How it feels to use a product or service from start to finish.",s:"bs-uxui"},
  {t:"UI",f:"User interface",c:"UI",cs:1,al:["user interface"],d:"The screens, controls and visuals people interact with.",s:"bs-uxui"},
  {t:"CX",f:"Customer experience",c:"Process",cs:1,al:["customer experience"],d:"Every touchpoint a customer has with a company: marketing, buying, delivery, support and billing.",s:"bs-uxui"},
  {t:"Product design",c:"Process",d:"UX and UI design combined with business thinking, usually owning a product area end to end.",s:"bs-uxui"},
  {t:"Service design",c:"Process",d:"Designing the people, processes and systems behind an experience, not just the interface.",s:"bs-uxui"},
  {t:"5 planes",c:"Process",al:["five planes","Garrett's planes","elements of user experience"],d:"Garrett's layers of a product: strategy, scope, structure, skeleton and surface.",s:"bs-uxui"},
  {t:"Usability",c:"Metrics",d:"How effectively, efficiently and pleasantly specific users can reach their goals (ISO 9241-11).",s:"bs-usability"},
  {t:"Learnability",c:"Metrics",d:"How easily people can use a product the first time.",s:"bs-usability"},
  {t:"Memorability",c:"Metrics",d:"How well people can use a product again after a period of not using it.",s:"bs-usability"},
  {t:"Utility",c:"Metrics",d:"Whether a product does what users need. Utility plus usability equals usefulness.",s:"bs-usability"},
  {t:"UCD",f:"User-centred design",c:"Process",cs:1,al:["user-centred design","user-centered design","human-centred design"],d:"An iterative approach that designs around real users' needs and evaluates with them throughout.",s:"bs-ucd"},
  {t:"Mapping",c:"UI",al:["natural mapping"],d:"How clearly the layout of controls matches what they control.",s:"bs-ucd"},
  {t:"Constraint",c:"UI",al:["constraints"],d:"A limit on possible actions that prevents errors, such as greyed-out past dates.",s:"bs-ucd"},
  {t:"Radio button",c:"UI",al:["radio buttons"],d:"A control for choosing exactly one option from a small, visible set.",s:"bp-components"},
  {t:"Checkbox",c:"UI",al:["checkboxes"],d:"A control for choosing any number of options, or a single yes/no opt-in.",s:"bp-components"},
  {t:"Toggle switch",c:"UI",al:["toggle","switch"],d:"An on/off control that takes effect immediately.",s:"bp-components"},
  {t:"Dropdown",c:"UI",al:["select menu","select","dropdowns"],d:"A collapsed list for choosing one option from many.",s:"bp-components"},
  {t:"Segmented control",c:"UI",d:"A row of 2–5 joined buttons for switching between views or modes.",s:"bp-components"},
  {t:"Tab bar",c:"UI",al:["bottom tab bar","bottom navigation"],d:"Persistent mobile navigation with 3–5 top-level destinations.",s:"bp-nav"},
  {t:"Hamburger menu",c:"UI",al:["hamburger"],d:"A ☰ icon that opens hidden navigation. Saves space but reduces discoverability.",s:"bp-nav"},
  {t:"Breadcrumbs",c:"UI",al:["breadcrumb"],d:"A trail (Home > Audio > Headphones) showing where you are in a hierarchy.",s:"bp-nav"},
  {t:"Infinite scroll",c:"UI",d:"Content loads automatically as you scroll. Good for browsing, bad for finding and returning to items.",s:"bp-nav"},
  {t:"Icon",c:"UI",al:["icons","iconography"],d:"A small symbol for an action, object or state. Most need a text label.",s:"bp-icons"},
  {t:"Alt text",c:"Accessibility",al:["alternative text"],d:"A text description of an image's purpose, read by screen readers.",s:"bp-icons"},
  {t:"Skeleton screen",c:"UI",al:["skeleton","skeleton loader"],d:"A placeholder showing the page layout while content loads.",s:"bp-feedback"},
  {t:"Spinner",c:"UI",al:["loading spinner"],d:"A looping indicator for short waits of about 1–10 seconds.",s:"bp-feedback"},
  {t:"Progress bar",c:"UI",al:["progress indicator"],d:"Shows how much of a long task is done, ideally with time remaining.",s:"bp-feedback"},
  {t:"Empty state",c:"UI",al:["empty states"],d:"What a screen shows when there's no content yet, ideally with a next action.",s:"bp-feedback"},
  {t:"Optimistic UI",c:"UI",d:"Showing the result of an action immediately and rolling back if it fails.",s:"bp-feedback"},
  {t:"Touch target",c:"UI",al:["tap target","touch targets"],d:"The tappable area of a control: at least 44 pt (iOS) or 48 dp (Android).",s:"bp-touch"},
  {t:"Thumb zone",c:"UI",d:"The area of a phone screen that's easy to reach with the thumb when using one hand.",s:"bp-touch"}
 ].forEach(g=>{ if(!have.has(g.t.toLowerCase())) GLOSSARY.push(g); });
 if(typeof _gRe!=="undefined") _gRe=null;
}

/* ---------------- DIAGRAMS ---------------- */
if(typeof DIAGRAMS!=="undefined"){
 /* 1. Garrett's 5 planes, highlighted by discipline */
 (()=>{const P=[
   ["strategy","Strategy","🎯","User needs and business goals","Why are we building this?"],
   ["scope","Scope","📋","Features and content requirements","What will it include?"],
   ["structure","Structure","🗂️","Information architecture and interaction design","How is it organised?"],
   ["skeleton","Skeleton","📐","Layout, navigation and interface design","Where do things go?"],
   ["surface","Surface","🎨","Visual design: colour, type, imagery","How does it look?"]];
  const R={ux:["UX design",["strategy","scope","structure","skeleton","surface"],"UX spans every plane, from understanding needs to checking that the final screens are usable."],
           ui:["UI design",["skeleton","surface"],"UI design lives mainly in the skeleton (layout, components) and surface (visual style)."],
           product:["Product design",["strategy","scope","structure","skeleton","surface"],"Product designers own an area end to end and add business strategy: metrics, priorities, trade-offs."],
           cx:["CX",["strategy"],"CX goes beyond the product: marketing, delivery, support and billing. Inside the product it connects mainly through strategy."]};
  DIAGRAMS["bs-uxui"]={t:"Garrett's 5 planes: where UX, UI, product and CX work",hint:"Pick a discipline · click a plane",
   h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:600px;height:180px"><span class="floor-lbl">ABSTRACT ← → CONCRETE</span><div class="abrow">${P.map((p,i)=>cub(98,80,0,["167,139,250","56,189,248","52,211,153","251,191,36","244,114,182"][i],`<span style="font-size:20px">${p[2]}</span><b>${p[1]}</b>`,`data-k="${p[0]}"`)).join("")}</div></div></div>`,
   c:()=>Object.entries(R).map(([k,r],i)=>gb(k,r[0],i===0,"data-r")).join(""),
   i0:"<b class='h'>From abstract to concrete</b>Every digital product is built in 5 layers. Pick a discipline to see which layers it covers, or click a plane.",
   init(api){ const PK=Object.fromEntries(P.map(p=>[p[0],p]));
     const role=k=>{ const [n,ps,d]=R[k]; api.qa(".cub[data-k]").forEach(c=>c.style.setProperty("--h",ps.includes(c.dataset.k)?"90px":"14px")); api.info(n,d+`<br><span class="sm">Planes: ${ps.map(p=>PK[p][1]).join(" · ")}</span>`); };
     dgPick(api,PK,(k,p)=>[`${p[2]} ${p[1]} · ${p[4]}`,p[3]]);
     dgSeg(api,"r",role); setTimeout(()=>role("ux"),80); }};})();

 /* 2. The 5 usability components vs type of use */
 (()=>{const C=[["learn","Learnability","🐣"],["eff","Efficiency","⚡"],["mem","Memorability","🧠"],["err","Errors","🛟"],["sat","Satisfaction","😊"]];
  const U={first:["First-time use (e.g. a ticket kiosk)",{learn:100,eff:35,mem:20,err:85,sat:60},"New users need to succeed on the first try with no training: learnability and error prevention matter most."],
           expert:["Daily expert use (e.g. a call-centre tool)",{learn:40,eff:100,mem:30,err:75,sat:60},"Used 200 times a day, so speed counts: shortcuts, defaults and fewer steps (efficiency)."],
           rare:["Occasional use (e.g. yearly tax filing)",{learn:70,eff:30,mem:100,err:85,sat:55},"People forget between uses, so memorability matters: clear labels, recognition rather than recall, saved progress."],
           fun:["Leisure use (e.g. a music app)",{learn:65,eff:55,mem:45,err:40,sat:100},"People choose to use it, so satisfaction and delight matter a lot, alongside basic learnability."]};
  DIAGRAMS["bs-usability"]={t:"The 5 usability components: what matters depends on how it's used",hint:"Pick a type of use · click a component",
   h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:600px;height:180px"><span class="floor-lbl">BAR HEIGHT = HOW MUCH IT MATTERS</span><div class="abrow">${C.map((c,i)=>cub(98,80,0,["52,211,153","251,191,36","167,139,250","244,63,94","56,189,248"][i],`<span style="font-size:20px">${c[2]}</span><b>${c[1]}</b>`,`data-k="${c[0]}"`)).join("")}</div></div></div>`,
   c:()=>Object.entries(U).map(([k,u],i)=>gb(k,u[0].split(" (")[0],i===0,"data-u")).join(""),
   i0:"<b class='h'>Usability isn't one number</b>Nielsen's 5 components: learnability, efficiency, memorability, errors and satisfaction.",
   init(api){ const D={learn:"How easy is it the first time? Measure first-use task success.",eff:"How fast once learned? Measure time on task and steps.",mem:"Can people still use it after a break? Test returning users.",err:"How many errors, how serious, how easy to recover? Count and rate them.",sat:"How pleasant is it? Use SUS, SEQ and interviews."};
     const CK=Object.fromEntries(C.map(c=>[c[0],c]));
     const use=k=>{ const [n,w,d]=U[k]; api.qa(".cub[data-k]").forEach(c=>c.style.setProperty("--h",w[c.dataset.k]+"px")); api.info(n,d); };
     dgPick(api,CK,(k,c)=>[`${c[2]} ${c[1]}`,D[k]]); dgSeg(api,"u",use); setTimeout(()=>use("first"),80); }};})();

 /* 3. Norman: the stove mapping demo + principles */
 (()=>{const PR={visibility:["👀 Visibility","Can users see the controls and the current state? Here the glowing ring shows which burner is on."],
            feedback:["📣 Feedback","Turning a knob lights the burner and the knob straight away, so users know it worked."],
            constraints:["🚧 Constraints","Knobs only turn one way and can't be pulled off: fewer possible errors."],
            mapping:["🗺️ Mapping","Toggle between the two layouts. With knobs laid out like the burners, nobody needs to read labels."]};
  DIAGRAMS["bs-ucd"]={t:"Norman's principles: the stove mapping problem",hint:"Switch layouts · click a knob · try a principle",
   h:()=>`<div class="iso" style="--base:rotateX(46deg) rotateZ(-14deg)"><div class="floor glass-flat stove"><div class="burners">${[0,1,2,3].map(i=>`<div class="burner" data-b="${i}"></div>`).join("")}</div><div class="knobs">${[0,1,2,3].map(i=>`<button class="knob" data-n="${i}" aria-label="Knob ${i+1}"></button>`).join("")}</div></div></div>`,
   c:()=>gb("row","❌ Knobs in a row",true,"data-lay")+gb("grid","✅ Natural mapping",false,"data-lay")+`<span class="sm" style="margin-left:6px">Principle:</span>`+Object.entries(PR).map(([k,p])=>gb(k,p[0],false,"data-pr")).join(""),
   i0:"<b class='h'>Which knob lights the back-right burner?</b>With knobs in a row, users have to guess or read labels. Click a knob to find out.",
   init(api){ let lay="row"; const ROW=[2,0,3,1];  /* row knob i controls burner ROW[i]: confusing */
     const target=i=>lay==="row"?ROW[i]:i;
     api.qa(".knob").forEach(k=>k.addEventListener("click",()=>{ const i=+k.dataset.n,b=target(i);
       api.qa(".burner").forEach(x=>x.classList.toggle("on",+x.dataset.b===b)); api.qa(".knob").forEach(x=>x.classList.toggle("on",x===k));
       const names=["back-left","back-right","front-left","front-right"];
       api.info(lay==="row"?`Knob ${i+1} → ${names[b]} burner`:`✅ Knob in the ${names[i]} position → ${names[b]} burner`,lay==="row"?"Did you predict that? With an arbitrary mapping users must learn it, read labels or make mistakes.":"The knob's position matches the burner's position, so the effect is predictable without labels."); }));
     dgSeg(api,"lay",v=>{ lay=v; api.q(".stove").classList.toggle("grid",v==="grid"); api.qa(".burner,.knob").forEach(x=>x.classList.remove("on"));
       api.info(v==="grid"?"✅ Natural mapping":"❌ Knobs in a row",v==="grid"?"The knobs now sit in the same 2×2 layout as the burners. Click any knob.":"Four burners in a square, four knobs in a line. Click a knob and see if you guessed right."); });
     dgSeg(api,"pr",k=>api.info(PR[k][0],PR[k][1])); }};})();

 /* 4. Choose the right control */
 (()=>{const CT=[["Radio buttons","◉ ○ ○"],["Dropdown","▾ select"],["Checkboxes","☑ ☐ ☑"],["Toggle switch","⏽ on/off"],["Single checkbox","☑ I agree"],["Segmented control","[ A | B | C ]"],["Text input","▭ type…"],["Button","[ Pay ₹499 ]"],["Link","View terms ›"]];
  const SC={one3:["Pick 1 of 3–5 options (e.g. delivery speed)",[0,5],"Radio buttons show every option and need one tap. A segmented control works for switching views or modes."],
            one20:["Pick 1 of 20+ options (e.g. country)",[1],"A dropdown saves space; add type-ahead search for long lists."],
            many:["Pick any number (e.g. interests)",[2],"Checkboxes: each option is independent; 0 to all can be selected."],
            now:["On/off that applies immediately (e.g. Wi-Fi)",[3],"A toggle switch behaves like a light switch: the effect is instant."],
            save:["Opt in, applied after 'Save' (e.g. newsletter)",[4],"A checkbox. A toggle would suggest it already took effect."],
            act:["Do something (e.g. pay)",[7],"A button performs an action. Use a specific verb label."],
            nav:["Go somewhere (e.g. open the terms)",[8],"A link navigates. Styling it as a button confuses expectations and assistive technology."],
            free:["Enter a name or OTP",[6],"A text input, with the right keyboard (numeric for OTP) and a visible label."]};
  DIAGRAMS["bp-components"]={t:"Choosing the right control",hint:"Pick a situation · the right control lights up",
   h:()=>`<div class="iso" style="--base:rotateX(40deg) rotateZ(-8deg)"><div class="floor glass-flat tpick" style="grid-template-columns:repeat(3,1fr);width:540px">${CT.map((c,i)=>`<button class="tcard glass" data-k="${i}"><b>${c[0]}</b><small style="font-size:12px;font-family:ui-monospace,monospace">${c[1]}</small></button>`).join("")}</div></div>`,
   c:()=>Object.entries(SC).map(([k,s],i)=>gb(k,s[0],i===0,"data-s")).join(""),
   init(api){ const pick=k=>{ const [n,ids,d]=SC[k]; api.qa(".tcard").forEach(c=>{const i=+c.dataset.k,on=ids.includes(i); c.classList.toggle("top",on); c.classList.toggle("dim",!on); c.style.setProperty("--r",ids.indexOf(i));}); api.info(n+" → "+ids.map(i=>CT[i][0]).join(" or "),d); };
     dgSeg(api,"s",pick); api.qa(".tcard").forEach(c=>c.addEventListener("click",()=>{ const i=+c.dataset.k; const uses=Object.values(SC).filter(s=>s[1].includes(i)).map(s=>s[0]); api.info(CT[i][0],"Use it for: "+uses.join("; ")); })); pick("one3"); }};})();

 /* 5. Navigation pattern picker */
 (()=>{const NP=[["Bottom tab bar","Mobile, 3–5 top-level sections"],["Top nav bar","Desktop web, 4–8 sections"],["Side nav / rail","Many sections, deep apps, dashboards"],["Hamburger menu","Secondary items only; hides options"],["Breadcrumbs","Deep hierarchies (shops, docs)"],["Pagination","Finding and comparing items"],["Infinite scroll","Casual browsing feeds"]];
  DIAGRAMS["bp-nav"]={t:"Navigation pattern picker",hint:"Choose the platform, sections and depth",
   h:()=>`<div class="iso" style="--base:rotateX(40deg) rotateZ(-8deg)"><div class="floor glass-flat tpick" style="grid-template-columns:repeat(4,1fr);width:560px">${NP.map((p,i)=>`<button class="tcard glass" data-k="${i}"><b>${p[0]}</b><small>${p[1]}</small></button>`).join("")}</div></div>`,
   c:()=>`<span class="sm">Platform</span>`+gb("mob","📱 Mobile",true,"data-pl")+gb("desk","🖥️ Desktop",false,"data-pl")+`<span class="sm">Top-level sections</span>`+gb("few","3–5",true,"data-n")+gb("mid","6–10",false,"data-n")+gb("lots","10+",false,"data-n")+`<span class="sm">Depth</span>`+gb("flat","Flat",true,"data-d")+gb("deep","Deep (3+ levels)",false,"data-d"),
   init(api){ let pl="mob",n="few",d="flat";
     const draw=()=>{ let top=[],why=[];
       if(pl==="mob"){ if(n==="few"){top.push(0);why.push("3–5 destinations fit a bottom tab bar: always visible, thumb-reachable.");} else {top.push(0,3);why.push("Keep the 4–5 most used in a tab bar and put the rest under 'More' or a menu. Don't hide everything in a hamburger.");} }
       else { if(n==="lots"){top.push(2);why.push("Many sections need a side navigation or rail, which can scroll and group items.");} else {top.push(1);why.push("A top navigation bar suits 4–8 sections on wide screens.");} }
       if(d==="deep"){top.push(4);why.push("Deep hierarchies need breadcrumbs so users know where they are and can go up a level.");}
       api.qa(".tcard").forEach(c=>{const i=+c.dataset.k,on=top.includes(i); c.classList.toggle("top",on); c.classList.toggle("dim",!on); c.style.setProperty("--r",top.indexOf(i));});
       api.info("Recommended: "+top.map(i=>NP[i][0]).join(" + "),why.join(" ")+"<br><span class='sm'>Always answer: Where am I? Where can I go? How do I get back?</span>"); };
     dgSeg(api,"pl",v=>{pl=v;draw();}); dgSeg(api,"n",v=>{n=v;draw();}); dgSeg(api,"d",v=>{d=v;draw();});
     api.qa(".tcard").forEach(c=>c.addEventListener("click",()=>{const p=NP[+c.dataset.k]; api.info(p[0],p[1]+".");})); draw(); }};})();

 /* 6. Icon recognition: icon only vs icon + label */
 (()=>{const IC=[["🏠","Home",95,99],["🔍","Search",93,99],["✕","Close",90,99],["♡","Save",48,96],["☆","Favourite",44,95],["☰","Menu",62,97],["⇪","Share",55,96],["⚙","Settings",80,99]];
  DIAGRAMS["bp-icons"]={t:"Icon recognition: icon only vs icon + label (illustrative)",hint:"Toggle labels · click an icon",
   h:()=>`<div class="iso" style="--base:rotateX(54deg) rotateZ(-22deg)"><div class="floor glass-flat" style="width:620px;height:170px"><span class="floor-lbl">BAR HEIGHT = % WHO GUESS THE MEANING (ILLUSTRATIVE)</span><div class="abrow">${IC.map((c,i)=>cub(62,62,0,"56,189,248",`<span style="font-size:22px">${c[0]}</span><small class="icl"></small>`,`data-k="${i}"`)).join("")}</div></div></div>`,
   c:()=>gb("off","Icon only",true,"data-lb")+gb("on","Icon + label",false,"data-lb"),
   i0:"<b class='h'>Only a few icons are universal</b>Home, search and close are widely understood. Hearts, stars, share arrows and the hamburger are often misread.",
   init(api){ let lb="off";
     const draw=()=>{ api.qa(".cub[data-k]").forEach(c=>{const v=IC[+c.dataset.k],p=lb==="on"?v[3]:v[2]; c.style.setProperty("--h",(p*1.2)+"px"); c.style.setProperty("--c",p>=80?"52,211,153":p>=60?"251,191,36":"244,63,94"); c.querySelector(".icl").textContent=lb==="on"?v[1]:p+"%";});
       api.info(lb==="on"?"✅ Icon + label":"Icon only",lb==="on"?"With labels almost everyone understands every icon. Labels cost a little space and save a lot of guessing.":"Below about 80% recognition (amber and red), an icon needs a label. These figures are illustrative; run your own icon test."); };
     dgPick(api,IC,(k,v)=>[`${v[0]} ${v[1]}`,`Icon only: about ${v[2]}% guess right · with label: about ${v[3]}%. ${v[2]<80?"Needs a label.":"Widely understood, but still needs an accessible name."}`]);
     dgSeg(api,"lb",v=>{lb=v;draw();}); setTimeout(draw,80); }};})();

 /* 7. Response times → which feedback */
 DIAGRAMS["bp-feedback"]={t:"How long is the wait? Choosing the right feedback",hint:"Drag the wait time · try other states",tilt:false,
  h:()=>`<div class="fbx glass-flat"><div class="fbx-bar"><i></i></div><div class="fbx-scale"><span style="left:0">0 s</span><span style="left:20%">0.1 s</span><span style="left:45%">1 s</span><span style="left:75%">10 s</span><span style="left:100%">60 s</span></div><div class="fbx-ui"></div></div>`,
  c:()=>`<label class="bday">Wait <input type="range" class="rwait" min="0" max="100" value="55"><b class="owait"></b></label><span class="sm" style="margin-left:6px">Other states:</span>`+gb("empty","Empty",false,"data-st")+gb("error","Error",false,"data-st")+gb("success","Success",false,"data-st"),
  init(api){ const secs=v=>v<=20?(v/20)*0.1:v<=45?0.1+(v-20)/25*0.9:v<=75?1+(v-45)/30*9:10+(v-75)/25*50;
   const ui=api.q(".fbx-ui");
   const draw=()=>{ api.qa("[data-st]").forEach(b=>b.classList.remove("on")); const v=+api.q(".rwait").value,s=secs(v); api.q(".owait").textContent=(s<1?s.toFixed(2):s.toFixed(s<10?1:0))+" s"; api.q(".fbx-bar i").style.width=v+"%";
     let h,b,m;
     if(s<0.1){h="⚡ Under 0.1 s: feels instant";b="Just show the result. No indicator needed.";m=`<div class="mock ok">✓ Liked</div>`;}
     else if(s<1){h="Under 1 s: flow is kept";b="No spinner (it would flash). A subtle change, such as a pressed button state, is enough.";m=`<div class="mock">Saving…</div>`;}
     else if(s<10){h="1–10 s: show activity";b="Spinner for actions, or a <b>skeleton screen</b> for loading content, which feels faster because the layout appears.";m=`<div class="mock sk"><i></i><i></i><i style="width:60%"></i></div>`;}
     else {h="Over 10 s: show progress and give control";b="A progress bar with steps or percentage, time remaining, and Cancel or 'Continue in background'.";m=`<div class="mock pg"><span>Exporting report · step 2 of 3 · ~20 s left</span><em><b style="width:${Math.min(95,(s/60)*100)}%"></b></em><u>Cancel</u></div>`;}
     ui.innerHTML=m; api.info(h,b+"<br><span class='sm'>Limits from response-time research: 0.1 s instant · 1 s flow · 10 s attention.</span>"); };
   const ST={empty:["Empty state","Explain why it's empty and offer the next step.",`<div class="mock">🧳 No trips yet<br><b class="mbtn">Plan a trip</b></div>`],
             error:["Error state","What happened, why, and how to fix it. Keep the user's input.",`<div class="mock er">⚠️ Payment failed: your bank didn't respond. Your details are saved.<br><b class="mbtn">Try again</b></div>`],
             success:["Success state","Confirm exactly what happened and suggest the next step.",`<div class="mock ok">✓ ₹2,499 sent to Asha · Ref 8F2K<br><b class="mbtn">Share receipt</b></div>`]};
   api.q(".rwait").addEventListener("input",draw);
   dgSeg(api,"st",k=>{ const [h,b,m]=ST[k]; ui.innerHTML=m; api.info(h,b); });
   draw(); }};

 /* 8. Thumb zone + touch-target size */
 DIAGRAMS["bp-touch"]={t:"Thumb zone and touch-target size",hint:"Switch hands · drag the target size · move the button",tilt:false,
  h:()=>`<div class="phone"><div class="pz"></div><button class="ptgt" style="top:78%">Add to cart</button><span class="pzl pz-e">Easy</span><span class="pzl pz-o">OK</span><span class="pzl pz-h">Hard</span></div>`,
  c:()=>gb("r","✋ Right hand",true,"data-h")+gb("l","🤚 Left hand",false,"data-h")+`<span class="sm" style="margin-left:6px">Button at:</span>`+gb("top","Top",false,"data-p")+gb("mid","Middle",false,"data-p")+gb("bot","Bottom",true,"data-p")+`<label class="bday">Target <input type="range" class="rsz" min="16" max="56" value="48"><b class="osz"></b></label>`,
  init(api){ let h="r",p="bot";
   const draw=()=>{ const sz=+api.q(".rsz").value,ph=api.q(".phone"),t=api.q(".ptgt"); api.q(".osz").textContent=sz+" px";
     ph.classList.toggle("left",h==="l"); t.style.height=sz+"px"; t.style.top={top:"8%",mid:"45%",bot:"80%"}[p]; t.style.fontSize=Math.max(9,Math.min(14,sz/3.4))+"px";
     const reach={top:"❌ Hard to reach one-handed: users have to shift their grip.",mid:"⚠️ OK to reach, but not ideal for the main action.",bot:"✅ Easy reach: the best spot for a frequent primary action."}[p];
     const size=sz>=48?"✅ Meets Apple (44 pt) and Material (48 dp) guidance.":sz>=44?"✅ Meets Apple's 44 pt; slightly under Material's 48 dp.":sz>=24?"⚠️ Passes the WCAG 2.2 AA minimum (24 px) but is below platform guidance; expect mis-taps.":"❌ Fails WCAG 2.2 AA (under 24 px) unless it has plenty of spacing.";
     t.classList.toggle("bad",sz<24); api.info(`Button: ${sz} px, ${p==="bot"?"bottom":p==="mid"?"middle":"top"} of screen`,reach+"<br>"+size+"<br><span class='sm'>About 49% of people use their phone one-handed (Hoober). Zones are approximate.</span>"); };
   dgSeg(api,"h",v=>{h=v;draw();}); dgSeg(api,"p",v=>{p=v;draw();}); api.q(".rsz").addEventListener("input",draw); draw(); }};
}
