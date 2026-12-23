/* =====================================================================
   PLATFORMS & RESPONSIVE: Material Design 3, Apple HIG, responsive design.
   Part of the UI Design Concepts chapter. Loaded after content-ui.js.
   ===================================================================== */

const RSP = {
  R1:{n:"Fluid layout & viewport",d:"Relative widths (%, fr, flex) plus a proper viewport meta tag let pages fit any screen without sideways scrolling.",t:"Load at 320px and 375px width: any horizontal scrollbar on body content is a failure."},
  R2:{n:"Flexible media",d:"Images, video and embeds scale within their container (max-width:100%; aspect-ratio).",t:"Resize slowly from 1440 to 320; watch for media that overflows or distorts."},
  R3:{n:"Breakpoints & content priority",d:"Change layout where the content breaks, not at device sizes. On small screens, prioritise content and collapse secondary navigation.",t:"Drag the viewport and note where things wrap, truncate or overlap. Those are your real breakpoints."},
  R4:{n:"Fluid typography",d:"Use rem units (which respect the user's font setting) and clamp() so type scales smoothly between min and max sizes.",t:"Set browser default font to 20px/24px: does the layout scale or break?"},
  R5:{n:"Input modality (touch vs pointer)",d:"Touch has no hover and needs larger targets. Use @media (hover:hover) and (pointer:coarse); never hide essentials behind hover.",t:"Complete every task on a real phone with one thumb. Anything hover-only is unreachable."},
  R6:{n:"Data tables on small screens",d:"Wide tables need a strategy: a scroll container with a sticky first column, stacked cards, or prioritised columns.",t:"Check that tables scroll inside their own container, not the whole page, and keep row headers visible."},
  R7:{n:"Responsive images & performance",d:"Serve right-sized images with srcset/sizes or <picture>, modern formats (AVIF/WebP) and lazy-loading.",t:"DevTools network panel on mobile emulation: compare the image's intrinsic size with its rendered size."},
  R8:{n:"Safe areas & orientation",d:"Respect device safe areas (notch, Dynamic Island, home indicator) via env(safe-area-inset-*) and support both orientations.",t:"Test on a notched phone in portrait and landscape; check fixed bars at the top and bottom edges."},
  R9:{n:"Reflow & zoom (WCAG 1.4.4 / 1.4.10)",d:"Users must be able to zoom to 200% (text) and 400% (page) with content reflowing at 320 CSS px. Never disable pinch-zoom.",t:"Zoom to 400% at 1280px width; content should reflow to one column without 2-D scrolling."}
};
Object.assign(HICON,{R1:"↔️",R2:"🖼️",R3:"📐",R4:"🔠",R5:"👆",R6:"📊",R7:"⚡",R8:"📱",R9:"🔍"});

HUNTS.resp = {
  title:"Responsive Audit", icon:"📱", cats:RSP, catLabel:"Which responsive design issue is this?",
  type:"Responsive audit", mi:"📱", noun:"issue", cheat:"Responsive",
  coach:"Responsive audit. This is the product page rendered on a 375px phone. DevTools hints are in grey monospace. <b>Click each responsive failure</b> and classify it. The cheat sheet covers all 9 responsive concepts.",
  blurb:"Audit a product page on a phone: overflow, navigation, images, tables, hover, safe areas, zoom.",
  levels:[
   {name:"ShopNow Product Page (mobile)", pro:true,
    brief:"Conversion on mobile is half of desktop. Audit the product page as rendered on a 375px iPhone. Find all 7 responsive design failures.",
    html:`<div class="mk mk-phone" style="max-width:330px;position:relative">
 <div class="mk-top" style="background:#111;color:#fff;font-size:12px;padding:8px 12px"><b>🛍 ShopNow</b><span>☰</span></div>
 <div data-hs="nav" style="background:#222;color:#ddd;font-size:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:5px 8px;letter-spacing:.02em">Home | Shop | Deals | Brands | Stores | Gift cards | Blog | Help centre | Track order</div>
 <div class="mk-body" style="gap:8px;padding-bottom:70px;background:#fafafa">
  <div data-hs="vw" style="white-space:nowrap;overflow:hidden;font-size:11px;background:#fef3c7;color:#92400e;padding:5px 6px;border-radius:4px;margin-right:-60px">Free delivery over ₹499 · Easy 30-day returns · Pay later with 0% EMI · Members save 10%</div>
  <div data-hs="img" style="height:110px;border-radius:8px;background:linear-gradient(135deg,#1f2937,#6366f1);color:#fff;display:flex;align-items:flex-end;padding:6px;font:10px ui-monospace,Menlo,monospace">hero-desktop.jpg · 3840×2160 · 4.2 MB</div>
  <b style="font-size:15px">AeroRun 3 Running Shoe</b><span style="font-weight:700">₹6,499</span>
  <div style="display:flex;gap:4px;font-size:11px">${["6","7","8","9","10"].map(s=>`<span style="border:1px solid #bbb;border-radius:4px;padding:3px 6px">${s}</span>`).join("")}</div>
  <div data-hs="hov" class="mk-small">ⓘ Hover over a size to see the size guide</div>
  <div data-hs="tbl" style="overflow:hidden;margin-right:-40px"><table style="border-collapse:collapse;font-size:9px;white-space:nowrap"><tr style="background:#eee"><th style="padding:3px">Size</th><th style="padding:3px">UK</th><th style="padding:3px">EU</th><th style="padding:3px">US</th><th style="padding:3px">Heel–toe (cm)</th><th style="padding:3px">Width</th><th style="padding:3px">Stock</th></tr><tr><td style="padding:3px">8</td><td>7</td><td>41</td><td>8</td><td>26.0</td><td>D</td><td>In stock</td></tr></table></div>
  <div data-hs="zoom" class="mk-small" style="font-family:ui-monospace,Menlo,monospace">&lt;meta name="viewport" content="width=980, user-scalable=no, maximum-scale=1"&gt;</div>
 </div>
 <div data-hs="safe" style="position:absolute;left:0;right:0;bottom:0;background:#111;padding:10px 12px 10px;display:flex;gap:8px;align-items:center;z-index:2">
  <span class="mk-btn" style="background:#f97316;flex:1;padding:8px">Buy now</span><span class="mk-btn" style="background:#333;padding:8px">♡</span>
  <span style="position:absolute;left:50%;bottom:6px;width:110px;height:5px;margin-left:-55px;border-radius:9px;background:#fff;opacity:.9"></span>
 </div>
</div>`,
    issues:{
     nav:{a:"R3",t:"Desktop navigation squeezed into a phone",x:"Nine links crammed into a 9px line and truncated. Nothing past 'Gift cards' is reachable. Fix: prioritise 3–4 key destinations (priority+ pattern) or a bottom tab bar, and move the rest into a labelled menu."},
     vw:{a:"R1",t:"Fixed-width content causes sideways scrolling",x:"The promo strip (and the 980px layout behind it) overflows the viewport, so the whole page pans horizontally. Fix: fluid widths, wrap or carousel the promo messages, width=device-width viewport."},
     img:{a:"R7",alt:["R2"],t:"4K desktop hero served to phones",x:"A 4.2 MB 3840px image to fill a 330px slot wastes data and slows first paint on mobile networks. Fix: srcset/sizes (or <picture>) with ~750–1000px mobile renditions in AVIF/WebP, plus correct priority hints."},
     hov:{a:"R5",t:"Size guide only on hover",x:"Touch screens have no hover, so mobile users never see the size guide, a key decision aid. Fix: a tappable 'Size guide' link opening a sheet, and @media (hover:hover) for any hover-enhancement."},
     tbl:{a:"R6",t:"Seven-column size table overflows",x:"The table is cut off and unreadable, and it drags the page wider. Fix: a horizontally scrollable container with a sticky 'Size' column, or show UK/EU/US only with 'More details' expansion."},
     zoom:{a:"R9",alt:["R1"],t:"Pinch-zoom disabled",x:"user-scalable=no and maximum-scale=1 block low-vision users from zooming (WCAG 1.4.4). The fixed width=980 also forces a desktop layout. Fix: <meta name='viewport' content='width=device-width, initial-scale=1'>."},
     safe:{a:"R8",t:"Sticky bar collides with the home indicator",x:"The 'Buy now' bar sits under the home indicator, so taps conflict with the system gesture. Fix: padding-bottom: env(safe-area-inset-bottom) (with viewport-fit=cover) and test in landscape."}
    }}
  ]
};

QUIZZES.platforms = {title:"Platform Guidelines",icon:"📲",blurb:"Material Design 3 vs Apple Human Interface Guidelines: targets, navigation, dialogs, type, colour, safe areas.",
  qs:[
   {q:"Minimum touch-target guidance on each platform?",opts:["Material: 48×48dp · Apple: 44×44pt","Material: 24×24dp · Apple: 24×24pt","Material: 32×32dp · Apple: 32×32pt","Material: 64×64dp · Apple: 60×60pt"],a:0,x:"Material recommends 48×48dp targets (the visual icon can be 24dp inside it). Apple's HIG recommends at least 44×44pt. WCAG 2.2 sets a lower floor of 24×24 CSS px."},
   {q:"An iPhone app has 4 top-level sections. The team proposes a hamburger menu in the top-left. What does the HIG recommend?",opts:["A tab bar at the bottom for top-level navigation (up to 5 tabs on iPhone)","A hamburger menu: it saves space","A floating action button","A segmented control in the navigation bar for all sections"],a:0,x:"The tab bar is the iOS convention for flat, top-level navigation, keeping sections visible and one tap away. Tab bars are for navigation, not for actions."},
   {q:"Your Android app opens on a tablet in landscape (an expanded window ≥840dp) and the bottom navigation bar stretches across 1280dp. What does Material 3 recommend?",opts:["Adapt navigation to the window size class: a navigation bar for compact, a navigation rail (or drawer) for medium and expanded","Keep the bottom bar, since consistency matters most","Hide navigation behind a hamburger on tablets","Use iOS-style tabs at the top"],a:0,x:"M3 window size classes: compact <600dp, medium 600–839dp, expanded ≥840dp (with large and extra-large above that). The navigation component should change with the class."},
   {q:"Deleting a photo on iOS. Which alert follows the HIG?",ctx:`<div class="duel"><div class="dv" style="text-align:center"><div class="dl">A</div><b>Delete this photo?</b><p>This can't be undone.</p><div style="display:flex;border-top:1px solid #ddd"><span style="flex:1;padding:6px;color:#007aff;border-right:1px solid #ddd">Cancel</span><span style="flex:1;padding:6px;color:#ff3b30;font-weight:600">Delete</span></div></div><div class="dv" style="text-align:center"><div class="dl">B</div><b>Are you sure?</b><p>Please confirm.</p><div style="display:flex;border-top:1px solid #ddd"><span style="flex:1;padding:6px;color:#007aff;font-weight:600;border-right:1px solid #ddd">OK</span><span style="flex:1;padding:6px;color:#007aff">No</span></div></div></div>`,
    opts:["A: a specific title, Cancel on the leading side, and the destructive action styled red with a clear verb","B: short generic copy is easier to scan","B: OK should always come first","Both are equivalent"],a:0,x:"The HIG favours specific titles, verbs over 'OK/Yes', the destructive style for destructive actions, and Cancel on the leading (left) side of a two-button alert."},
   {q:"Material 3 dialog: where does the confirming action go?",opts:["Trailing (right in LTR) as a text button, with the dismissive action to its left","Leading (left), with dismiss on the right","Stacked full-width with the confirm on top, always","As a FAB below the dialog"],a:0,x:"M3 dialogs place actions at the bottom trailing edge: the confirming action last (rightmost in LTR), the dismissive action before it."},
   {q:"A low-vision participant has iOS Larger Text turned on, but your app's text doesn't grow. What's missing?",opts:["Dynamic Type support: use the system text styles (e.g. Body, 17pt by default) and let layouts adapt to larger sizes","A bigger default font size for everyone","A pinch-to-zoom gesture","SF Symbols"],a:0,x:"Dynamic Type lets text scale with the user's setting. Use text styles rather than fixed sizes, and test at the largest accessibility sizes, where layouts often need to stack vertically."},
   {q:"Which is the Material 3 type scale?",opts:["Display, Headline, Title, Body, Label, each in Large/Medium/Small (15 styles)","H1–H6 plus Body","Large Title, Title 1–3, Headline, Body, Callout, Subheadline, Footnote, Caption","XS, S, M, L, XL, XXL"],a:0,x:"M3 uses 5 roles × 3 sizes. Option C is Apple's text-style list (Large Title, Title 1–3, Headline, Body, Callout, Subhead, Footnote, Caption 1–2)."},
   {q:"A screen design has three floating action buttons (Add, Share, Filter). What's the Material guidance?",opts:["Use at most one FAB for the screen's single most important action; move the others into the top app bar or a menu","Three is fine if they are different colours","FABs should only be used on tablets","Replace them with three snackbars"],a:0,x:"The FAB represents the primary action of a screen. Multiple FABs dilute that hierarchy (see Von Restorff). An extended FAB with a label can add clarity."},
   {q:"On iOS, the team wants to replace the system back behaviour with a custom 'X' in the top-right and disable the edge-swipe gesture. Problem?",opts:["It breaks platform conventions: iOS users expect the back button at top-left (with the previous title) and the edge swipe to go back","No problem: custom is more on-brand","It's only a problem on iPad","It's only a problem in dark mode"],a:0,x:"Jakob's law at platform level: overriding system navigation gestures and placement creates friction and errors. Use 'X'/Close for modal dismissal, not hierarchical back."},
   {q:"How should colour be applied in Material 3?",opts:["Through colour roles (primary, onPrimary, surface, error…) generated from tonal palettes, optionally dynamic colour from the wallpaper, not hard-coded hex values","Hard-code brand hex values in every component","Use pure black backgrounds for dark theme always","Colour roles are only for Android 15+"],a:0,x:"Roles pair content and container colours (e.g. onPrimary text on primary) with guaranteed contrast, and adapt across light, dark and dynamic schemes."},
   {q:"A fixed 'Checkout' bar sits flush with the bottom of an iPhone screen and overlaps the home indicator. HIG guidance?",opts:["Keep interactive content inside the safe area and layout margins; don't place controls under the home indicator or Dynamic Island","It's fine; users can still tap it","Move it to the top under the Dynamic Island","Hide the home indicator permanently"],a:0,x:"Safe areas keep content clear of system UI and gestures. On the web, use env(safe-area-inset-bottom)."},
   {q:"How does Material 3 typically express elevation on surfaces?",opts:["Mainly with tonal colour (surface containers get a different tone), with shadows used sparingly","Only with heavy drop shadows","With 3-D bevels","Elevation isn't part of M3"],a:0,x:"M3 moved from shadow-heavy elevation to tonal surfaces (surface container lowest → highest), which works especially well in dark themes."},
   {q:"A cross-platform app (iOS + Android) asks: one identical UI everywhere, or platform conventions?",opts:["Keep the brand and content consistent, but follow each platform's conventions for navigation, controls, gestures and system dialogs","Identical pixels everywhere is always best","Copy iOS for both platforms","Copy Android for both platforms"],a:0,x:"Users are experts in their own platform. Respect native patterns (back behaviour, tab bar vs navigation bar, alerts vs dialogs, typefaces) while sharing the brand, tone and information architecture."}
  ]};

QUIZZES.responsive = {title:"Responsive Design Lab",icon:"📐",blurb:"Breakpoints, container queries, fluid type, responsive images, reflow and how to test responsive UIs.",
  qs:[
   {q:"How should breakpoints be chosen?",opts:["Where the content breaks (lines get too long, layouts get cramped), then verify on common device widths","Exactly at iPhone, iPad and MacBook widths","One breakpoint at 768px is enough for any site","Breakpoints are obsolete, so use only fixed widths"],a:0,x:"Device sizes keep changing; content-driven breakpoints are durable. Device widths (320/375/768/1024/1440) are for testing coverage."},
   {q:"What does 'mobile-first' CSS mean in practice?",opts:["Base styles target small screens; min-width media queries progressively enhance for larger ones","Design only for mobile and ignore desktop","Use max-width queries to strip desktop styles down","Serve a separate m.site"],a:0,x:"Mobile-first keeps the base simple and fast, and forces content prioritisation early."},
   {q:"A product card appears in a narrow sidebar and a wide main grid on the same page. Viewport media queries can't handle both. Best tool?",opts:["Container queries: the card adapts to the width of its container, not the viewport","More viewport breakpoints","Two separate card components with duplicated code","JavaScript resize listeners on every card"],a:0,x:"@container lets components be truly modular. It's now supported in all modern browsers and is ideal for design-system components."},
   {q:"Which typography approach scales smoothly and respects user font settings?",opts:["font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem)","font-size: 2vw","font-size: 14px everywhere","font-size set by JavaScript on resize"],a:0,x:"rem respects the user's preferred base size; clamp() sets a sane minimum and maximum. Pure vw ignores user settings and breaks zoom."},
   {q:"WCAG 2.1 SC 1.4.10 Reflow requires what?",opts:["Content usable at 320 CSS px wide (≈ 1280px at 400% zoom) without two-dimensional scrolling, except for content that needs 2-D layout like maps or data tables","That the site works on 320 different devices","Text resizes to 320%","Pages load in under 3.2 seconds"],a:0,x:"Reflow is why responsive design is an accessibility requirement, not just a nicety."},
   {q:"Same hero image, but on mobile you want a tighter crop focused on the product (art direction). Best technique?",opts:["<picture> with <source media=…> pointing to different crops (plus srcset for resolutions)","One huge image scaled by CSS","CSS background-size: cover only","Lazy-load the desktop image"],a:0,x:"srcset/sizes chooses resolutions of the same image; <picture> handles art direction (different crops or images) per breakpoint."},
   {q:"How should hover-dependent UI be handled responsively?",opts:["Make the core functionality work without hover; enhance with @media (hover:hover) and (pointer:fine) for mouse users","Show a 'please use a mouse' message on touch devices","Use long-press as a hover replacement everywhere","Detect iPhones by user-agent"],a:0,x:"Input capability ≠ screen size: touch laptops and tablets with trackpads exist. Query capabilities, not devices."},
   {q:"Your team tests responsiveness only in Chrome DevTools device emulation. What's missing?",opts:["Real-device testing: real touch, browser UI chrome, performance, safe areas, on-screen keyboard behaviour, OS text-size settings and orientation","Nothing, since emulation is identical to devices","Testing in Internet Explorer","A larger monitor"],a:0,x:"Emulation is great for layout, but it misses real performance, viewport changes from address bars and keyboards, and accessibility settings. Include a device matrix in your test plan."},
   {q:"A 9-column comparison table must work on phones. Which is the strongest approach?",opts:["Prioritise columns and use a horizontally scrollable container with a sticky first column (or stacked cards), with a clear scroll affordance","Shrink the font to 8px so it fits","Hide the table on mobile","Let the whole page scroll sideways"],a:0,x:"Keep row context visible while scrolling and signal that more columns exist. For card stacking, keep each label next to its value."},
   {q:"Responsive vs adaptive design: which is accurate?",opts:["Responsive layouts are fluid and change continuously with breakpoints; adaptive serves a few fixed layouts for detected sizes","They are identical terms","Adaptive is always better for accessibility","Responsive means mobile-only"],a:0,x:"Most modern sites are responsive, sometimes with adaptive elements (e.g. different navigation components per size class, as in M3)."}
  ]};

/* Handbook: Platforms & responsive */
const PLATFORM_HANDBOOK = [
 {e:"🤖",t:"Material Design 3: key rules",dl:[
  ["Touch targets","≥48×48dp (visual icon can be 24dp)."],["Grid","8dp baseline; 4dp for small elements and type."],
  ["Window size classes","Compact <600dp · Medium 600–839 · Expanded ≥840 (Large/XL above). Adapt layout and navigation per class."],
  ["Navigation","Navigation bar (compact, 3–5 destinations) → navigation rail (medium/expanded) → navigation drawer (expanded)."],
  ["FAB","One per screen for the primary action; the extended FAB adds a label."],
  ["Type scale","Display / Headline / Title / Body / Label × Large / Medium / Small."],
  ["Colour","Colour roles from tonal palettes (primary/onPrimary, surface containers, error…); dynamic colour from the user's wallpaper."],
  ["Elevation & shape","Tonal elevation (surface containers) over heavy shadows; shape scale from extra-small to full rounding."],
  ["Feedback","Snackbars for brief messages (≤1 action); dialogs for critical decisions. Confirm action trailing, dismiss before it."],
  ["States","State layers for hover, focus, pressed and dragged give consistent interaction feedback."]]},
 {e:"🍎",t:"Apple HIG: key rules",dl:[
  ["Touch targets","≥44×44pt."],["Typography","SF Pro / SF Compact; Dynamic Type text styles (Body 17pt default); test the accessibility sizes."],
  ["Navigation","Tab bar for top-level sections (≤5 on iPhone); navigation bar with large titles; back button top-left plus edge-swipe."],
  ["Modality","Sheets (with detents) for scoped tasks; alerts only for critical information; action sheets for choices about an action."],
  ["Alerts","Specific title, verb buttons, Cancel on the leading side, destructive style in red."],
  ["Layout","Respect safe areas and layout margins; size classes (compact/regular) drive adaptivity."],
  ["Colour","Semantic system colours (label, secondaryLabel, systemBackground) adapt to Dark Mode and Increase Contrast."],
  ["Icons","SF Symbols, which match text weight and scale with Dynamic Type."],
  ["Materials","Translucent materials and, from iOS 26, the Liquid Glass design language for controls and navigation."],
  ["Gestures","Never override standard system gestures (back swipe, home, Control Center)."]]},
 {e:"⚖️",t:"Material vs Apple: quick comparison",dl:[
  ["Min target","48dp vs 44pt"],["Primary nav (phone)","Navigation bar vs tab bar"],["Primary action","FAB vs nav-bar button / inline"],
  ["Back","System back (gesture/button, predictive back) vs top-left back button + edge swipe"],["Dialog buttons","Confirm trailing vs Cancel leading, default trailing"],
  ["System font","Roboto / Roboto Flex vs SF Pro"],["Adaptivity","Window size classes vs size classes"],["Brief feedback","Snackbar vs inline status / HUD-style banners"]]},
 {e:"📐",t:"Responsive design principles",dl:[
  ["Fluid grids","Relative widths (%, fr, flex), max-width containers, consistent gutters."],
  ["Flexible media","img, video { max-width:100%; height:auto } and aspect-ratio."],
  ["Breakpoints","Content-driven; mobile-first min-width queries."],["Container queries","Components respond to their container: ideal for design systems."],
  ["Fluid type & space","rem + clamp(); spacing tokens that scale."],["Responsive images","srcset/sizes, <picture> for art direction, AVIF/WebP, lazy-loading."],
  ["Input","@media (hover) / (pointer); no hover-only content; touch-size targets."],
  ["Safe areas","viewport-fit=cover + env(safe-area-inset-*)."],["Accessibility","Allow zoom; reflow at 320px (WCAG 1.4.10); text spacing (1.4.12)."]]},
 {e:"🧪",t:"Testing responsive UIs",dl:[
  ["Device matrix","Small phone (320–360), modern phone (390–430), tablet portrait/landscape, laptop, large desktop."],
  ["Real devices","Touch, performance, keyboard overlap, browser chrome, OS text-size settings."],
  ["Zoom & text","200% text, 400% zoom, browser default font 20px+."],["Orientation","Portrait ↔ landscape mid-task (forms, video, maps)."],
  ["Content stress","Long names, translations (+30–40% length), empty and huge data sets."],["Network","Throttled 3G for image and loading-state behaviour."]]}
];
