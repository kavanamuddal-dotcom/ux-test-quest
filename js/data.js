/* Core learning content: heuristics, WCAG issues, hunt levels, quizzes */
const HEUR = {
  H1:{n:"Visibility of system status",d:"Keep users informed about what is going on through timely, appropriate feedback (loading, progress, saved states)."},
  H2:{n:"Match between system & real world",d:"Speak the users' language — familiar words, concepts and conventions instead of system-oriented jargon."},
  H3:{n:"User control & freedom",d:"Provide clearly marked 'emergency exits': undo, redo, cancel, back."},
  H4:{n:"Consistency & standards",d:"Same words, actions and visuals should mean the same thing everywhere; follow platform conventions."},
  H5:{n:"Error prevention",d:"Better than good error messages is a design that prevents problems — confirmations, constraints, safe defaults."},
  H6:{n:"Recognition rather than recall",d:"Make options, actions and info visible so users don't have to remember them from one screen to another."},
  H7:{n:"Flexibility & efficiency of use",d:"Accelerators (shortcuts, saved items, defaults) speed up expert users without hurting novices."},
  H8:{n:"Aesthetic & minimalist design",d:"Every extra unit of information competes with the relevant units and diminishes their visibility."},
  H9:{n:"Help users recover from errors",d:"Error messages in plain language, precisely indicating the problem and constructively suggesting a solution."},
  H10:{n:"Help & documentation",d:"Provide help that is easy to search, focused on the user's task, with concrete steps."}
};
const A11Y = {
  A1:{n:"Missing text alternative (1.1.1)",d:"Non-text content (images, charts, icons) needs a text alternative for screen-reader users."},
  A2:{n:"Insufficient colour contrast (1.4.3)",d:"Normal text needs at least 4.5:1 contrast against its background (3:1 for large text)."},
  A3:{n:"Colour as the only cue (1.4.1)",d:"Colour must not be the only way information is conveyed — add text, icons or patterns."},
  A4:{n:"Missing form label (1.3.1 / 3.3.2)",d:"Inputs need visible, programmatically associated labels; placeholders vanish when typing."},
  A5:{n:"Not keyboard accessible (2.1.1)",d:"All functionality must be operable with a keyboard (no mouse-only div 'buttons')."},
  A6:{n:"No visible focus indicator (2.4.7)",d:"Keyboard users must be able to see which element currently has focus."},
  A7:{n:"Ambiguous link text (2.4.4)",d:"Link purpose must be clear from the link text ('Click here', 'Read more' are not)."},
  A8:{n:"Auto-playing audio (1.4.2)",d:"Audio that plays automatically for more than 3s needs a pause/stop or volume control."},
  A9:{n:"Restrictive time limit (2.2.1)",d:"Users must be able to turn off, adjust or extend time limits."},
  A10:{n:"Target size too small (2.5.8)",d:"Pointer targets should be at least 24×24 CSS px so they're easy to hit."}
};

const HUNTS = {
 heur:{
  title:"Heuristic Hunt", icon:"🕵️", cats:HEUR, catLabel:"Which Nielsen heuristic is violated?",
  blurb:"Inspect flawed app screens and classify each usability problem by Nielsen's 10 heuristics.",
  levels:[
   {name:"ShopEasy Checkout", brief:"You're running an expert review of an e-commerce checkout before launch. Find all 6 usability problems.",
    html:`<div class="mk"><div class="mk-top" style="background:#ff6a00;color:#fff"><b style="font-size:17px">ShopEasy</b><span>Checkout</span></div>
<div class="mk-body">
 <div data-hs="u" class="mk-note" style="background:#fff4e5;color:#8a4b00">⚠ To change items in your cart you must cancel and restart checkout from the homepage.</div>
 <div class="mk-row"><span>🎧 Wireless Headphones ×1</span><b>₹2,499</b></div>
 <div class="mk-row"><span>🔌 USB-C Cable ×2</span><b>₹598</b></div>
 <div class="mk-lbl">Coupon</div>
 <div data-hs="r" class="mk-in">Type the 12-digit code that was shown on the previous page</div>
 <div class="mk-lbl">Delivery PIN code</div>
 <div class="mk-in" style="color:#222;border-color:#d33">56OO1</div>
 <div data-hs="e" style="color:#d33;font-family:monospace;font-size:12px">ERR_0x8F2: PIN_VALIDATION_FAIL (null)</div>
 <div style="display:flex;gap:8px;margin-top:6px">
  <span data-hs="p" class="mk-btn" style="background:#d33;flex:1">Empty cart</span>
  <span data-hs="j" class="mk-btn" style="background:#d33;flex:1">Commit Order Payload</span>
 </div>
 <div data-hs="s" class="mk-small">After clicking, payment can take up to 2 min. No progress will be displayed. Do not refresh or click again.</div>
</div></div>`,
    issues:{
     u:{a:"H3",t:"No way back without restarting",x:"Users are trapped: editing the cart requires abandoning checkout. Fix: an 'Edit cart' link and a Back step that preserves progress."},
     r:{a:"H6",t:"Coupon code must be remembered",x:"Forcing users to memorise a 12-digit code from another page relies on recall. Fix: carry the code forward or auto-apply it."},
     e:{a:"H9",t:"Cryptic error message",x:"'ERR_0x8F2 … (null)' doesn't say what's wrong or how to fix it. Fix: 'PIN codes have 6 digits — it looks like you typed the letter O instead of 0.'"},
     p:{a:"H5",t:"Destructive button next to primary action",x:"'Empty cart' sits beside the main button, styled identically, with no confirmation. One slip loses the order. Fix: de-emphasise, separate, and confirm or allow undo."},
     j:{a:"H2",t:"System jargon on the main button",x:"'Commit Order Payload' is developer language. Fix: 'Place order · ₹3,097'."},
     s:{a:"H1",t:"No feedback during payment",x:"Two silent minutes make users think it froze — they refresh or double-pay. Fix: a progress state ('Contacting your bank…') and disable the button."}
    }},
   {name:"FinBank Dashboard", brief:"A bank asked you to audit its new web dashboard. Find all 6 usability problems.",
    html:`<div class="mk"><div class="mk-top" style="background:#0b3d91;color:#fff"><b style="font-size:17px">FinBank</b><span data-hs="h" style="border:1px solid #fff;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;font-size:12px" title="help">?</span></div>
<div class="mk-body">
 <div data-hs="m" style="display:flex;flex-direction:column;gap:4px">
  <div class="mk-blink" style="background:#ffeb3b;color:#c00;font-weight:700;text-align:center;padding:4px;font-size:12px">🔥🔥 MEGA LOAN FESTIVAL!!! APPLY NOW 🔥🔥</div>
  <div style="display:flex;gap:4px"><div style="flex:1;background:#e91e63;color:#fff;font-size:11px;padding:4px">💳 New card!</div><div style="flex:1;background:#4caf50;color:#fff;font-size:11px;padding:4px">🎁 Win an iPad</div><div style="flex:1;background:#9c27b0;color:#fff;font-size:11px;padding:4px">📈 Invest!!</div></div>
 </div>
 <div style="background:#f3f6fb;border-radius:8px;padding:12px">
  <div style="font-size:12px;color:#666">Savings account ••4821</div>
  <div style="font-size:26px;font-weight:700">₹48,210.55</div>
  <div data-hs="st" class="mk-small">Last updated: — &nbsp;(balance may be stale)</div>
 </div>
 <div style="display:flex;gap:10px">
  <div style="flex:1;border:1px solid #ddd;border-radius:8px;padding:10px"><b>Transfer money</b><div style="text-align:right;margin-top:8px"><span class="mk-btn" style="background:#0b3d91">Submit</span></div></div>
  <div data-hs="c" style="flex:1;border:1px solid #ddd;border-radius:8px;padding:10px"><b>Pay a bill</b><div style="margin-top:12px"><span style="color:#888;text-decoration:underline;font-size:12px">go &gt;&gt;</span></div></div>
 </div>
 <div class="mk-lbl">New transfer — recipient</div>
 <div data-hs="f" class="mk-in">Enter full IBAN / account no. + IFSC (saved payees not supported)</div>
 <div class="mk-lbl">Amount</div>
 <div data-hs="w" class="mk-in">Amount in paise (e.g. 150000 = ₹1,500)</div>
</div></div>`,
    issues:{
     h:{a:"H10",t:"Help is a bare '?' (opens 200-page PDF)",x:"Help exists but isn't task-focused or searchable. Fix: contextual inline help ('How do I add a payee?') and a searchable help centre."},
     m:{a:"H8",t:"Promo clutter & blinking banners",x:"Five competing promos bury the content users came for. Fix: one quiet, dismissible promotional slot."},
     st:{a:"H1",t:"Unknown data freshness",x:"For money, users must know if the balance is current. Fix: 'Updated 2 min ago' plus a refresh control."},
     c:{a:"H4",t:"Inconsistent action styles",x:"One card uses a blue 'Submit' button, the other a grey underlined 'go >>' link for the same kind of action. Fix: one primary button style and consistent verbs ('Transfer', 'Pay')."},
     f:{a:"H7",t:"No shortcuts for repeat payees",x:"Typing a full account number every time slows frequent users and invites typos. Fix: saved payees, recent transfers, 'Repeat payment'."},
     w:{a:"H2",t:"Amount in paise",x:"People think in rupees, not paise. Fix: accept rupees with a ₹ prefix and decimal formatting."}
    }},
   {name:"TripGo Mobile", brief:"Field test prep: review the TripGo flight-booking app. Find all 6 usability problems.",
    html:`<div class="mk mk-phone"><div class="mk-top" style="background:#00a3a3;color:#fff"><b>✈ TripGo</b><span style="font-size:12px">9:41</span></div>
<div class="mk-body" style="background:#fafafa">
 <div class="mk-lbl">From</div>
 <div data-hs="r" class="mk-in">Enter 3-letter IATA code (e.g. BLR)</div>
 <div style="display:flex;gap:8px">
  <div style="flex:1"><div class="mk-lbl">Depart</div><div class="mk-in" style="color:#222;margin-top:8px">24 Dec</div></div>
  <div style="flex:1" data-hs="p"><div class="mk-lbl">Return</div><div class="mk-in" style="color:#d33;margin-top:8px">20 Dec ✓</div></div>
 </div>
 <div data-hs="s" style="text-align:center;padding:10px;background:#e8f7f7;border-radius:8px;color:#00a3a3;font-weight:700">Searching… <span class="mk-small">(this can take 60–90 s)</span></div>
 <div data-hs="u" style="background:#333;color:#fff;font-size:12px;padding:8px 10px;border-radius:8px">Passenger "Asha K." removed permanently.</div>
 <div data-hs="e" style="background:#fdecea;color:#b71c1c;font-size:12px;padding:8px 10px;border-radius:8px">Invalid input. All fields have been cleared.</div>
 <div data-hs="h" class="mk-small">Baggage rules apply. See terms.</div>
 <span class="mk-btn" style="background:#00a3a3">Continue</span>
</div></div>`,
    issues:{
     r:{a:"H6",t:"Airport code from memory",x:"Most travellers don't know IATA codes. Fix: autocomplete on city/airport names with recent searches."},
     p:{a:"H5",t:"Return date before departure allowed",x:"The picker accepts an impossible date (and even ticks it ✓). Fix: disable dates before departure in the return picker."},
     s:{a:"H1",t:"No meaningful progress for 90 s",x:"A long wait with no progress feels broken. Fix: progressive results, a progress bar, or 'Checked 12 of 40 airlines'."},
     u:{a:"H3",t:"Removal without undo",x:"'Removed permanently' with no Undo. Fix: an Undo action in the toast for a few seconds."},
     e:{a:"H9",t:"Error wipes the form",x:"The message is vague and clearing every field punishes users. Fix: keep entries, highlight the specific field and explain the fix."},
     h:{a:"H10",t:"Baggage help is a dead end",x:"'See terms' without a link or summary leaves users guessing. Fix: a short, linked baggage summary in context."}
    }}
  ]},
 a11y:{
  title:"Accessibility Audit", icon:"♿", cats:A11Y, catLabel:"Which WCAG issue is this?",
  blurb:"Spot barriers for users with disabilities and map them to WCAG success criteria.",
  levels:[
   {name:"Sign-up Form", brief:"A SaaS sign-up form failed an accessibility complaint. Find all 6 WCAG issues.",
    html:`<div class="mk"><div class="mk-top" style="background:#222;color:#fff"><b>CloudNote</b><span style="font-size:12px">Create account</span></div>
<div class="mk-body">
 <div data-hs="l" style="display:flex;flex-direction:column;gap:8px">
  <div class="mk-in" style="color:#bbb">Email</div>
  <div class="mk-in" style="color:#bbb">Password</div>
 </div>
 <div data-hs="c" class="mk-small" style="color:#d33">Fields in red are required.</div>
 <div style="display:flex;gap:10px;align-items:center">
  <div data-hs="i" style="width:130px;height:44px;background:repeating-linear-gradient(45deg,#ccc 0 6px,#eee 6px 12px);display:grid;place-items:center;font:italic 700 18px Georgia;color:#555;letter-spacing:3px">x7Kq2</div>
  <div class="mk-in" style="flex:1">Type the code</div>
 </div>
 <div style="display:flex;gap:6px;align-items:center;font-size:12px"><span data-hs="t" style="width:10px;height:10px;border:1px solid #999;display:inline-block"></span><span>I agree to the <span data-hs="k" style="color:#06c;text-decoration:underline">click here</span></span></div>
 <div data-hs="x" style="font-size:11px;color:#d0d0d0">By signing up you consent to data processing as described in our privacy policy.</div>
 <div style="font-size:12px;background:#fff3cd;padding:6px 8px;border-radius:6px" data-hs="tm">⏱ Session expires in 0:30 — form will reset.</div>
 <span class="mk-btn" style="background:#222">Sign up</span>
</div></div>`,
    issues:{
     l:{a:"A4",t:"Placeholders used as labels",x:"Placeholder text disappears on typing and is often not announced as a label. Fix: visible <label> elements tied to each input."},
     c:{a:"A3",t:"'Required' shown only by red",x:"Colour-blind and screen-reader users can't perceive red. Fix: add 'required' text or an asterisk with a legend."},
     i:{a:"A1",t:"Image CAPTCHA with no alternative",x:"A distorted image has no text alternative. Fix: offer an audio/logic alternative or invisible bot checks."},
     t:{a:"A10",t:"10px checkbox",x:"Tiny targets are hard for motor-impaired and touch users. Fix: at least 24×24px, with the label text also clickable."},
     k:{a:"A7",t:"'click here' link",x:"Out of context the link means nothing. Fix: 'I agree to the Terms of Service'."},
     x:{a:"A2",t:"Very light grey legal text",x:"#d0d0d0 on white is about 1.5:1 contrast — far below 4.5:1. Fix: use #595959 or darker."},
     tm:{a:"A9",t:"30-second timeout",x:"Users of assistive tech need more time. Fix: warn ahead and let users extend or turn off the limit."}
    }},
   {name:"Daily News Article", brief:"A news site wants a WCAG 2.2 AA audit of its article page. Find all 6 issues.",
    html:`<div class="mk"><div class="mk-top" style="background:#b00020;color:#fff"><b style="font-family:Georgia;font-size:18px">The Daily Byte</b><span data-hs="f" style="background:#fff;color:#b00020;padding:3px 10px;border-radius:4px;font-size:12px;outline:none">Subscribe</span></div>
<div class="mk-body">
 <div data-hs="v" style="background:#111;color:#fff;border-radius:8px;padding:12px;font-size:12px;display:flex;justify-content:space-between"><span>▶ Video ad playing · 🔊 sound on</span><span style="color:#888">(no controls)</span></div>
 <h3 style="margin:0;font-family:Georgia;font-size:19px;color:#111">City rainfall hits 50-year high</h3>
 <div data-hs="i" style="display:flex;align-items:flex-end;gap:6px;height:70px;border-bottom:1px solid #ccc;padding:0 6px">
  <div style="flex:1;height:30%;background:#90caf9"></div><div style="flex:1;height:45%;background:#90caf9"></div><div style="flex:1;height:38%;background:#90caf9"></div><div style="flex:1;height:95%;background:#1565c0"></div>
 </div>
 <div class="mk-small">[Chart image — img with no alt]</div>
 <div data-hs="c" style="display:flex;gap:6px;font-size:12px"><span class="mk-chip" style="background:#c8e6c9;color:#c8e6c9">.</span>Roads open <span class="mk-chip" style="background:#ffcdd2;color:#ffcdd2">.</span>Roads closed <span style="color:#777">(status shown by dot colour on map)</span></div>
 <div style="font-size:13px">Related: Flood shelters list <span data-hs="k" style="color:#06c">Read more</span> · Insurance tips <span style="color:#06c">Read more</span></div>
 <div data-hs="d" style="background:#eee;border-radius:6px;padding:8px;text-align:center;font-size:13px;color:#333">Share this story <span class="mk-small">(&lt;div onclick&gt;, no tabindex)</span></div>
</div></div>`,
    issues:{
     f:{a:"A6",t:"Focus outline removed",x:"'outline:none' on interactive elements hides the keyboard user's position. Fix: a clearly visible :focus-visible style."},
     v:{a:"A8",t:"Auto-playing video with sound",x:"Audio starting on its own interferes with screen readers. Fix: no autoplay with sound, and provide pause/mute controls."},
     i:{a:"A1",t:"Chart with no text alternative",x:"Blind users miss the story's key data. Fix: alt text summarising the trend, or a data table."},
     c:{a:"A3",t:"Map status by colour only",x:"Green vs red dots are indistinguishable for many users. Fix: add icons or labels (✓ open / ✕ closed)."},
     k:{a:"A7",t:"Repeated 'Read more'",x:"Screen-reader link lists show 'Read more, Read more…'. Fix: 'Read more about flood shelters'."},
     d:{a:"A5",t:"Div used as a button",x:"A <div onclick> can't be reached or activated by keyboard. Fix: use a real <button>."}
    }}
  ]}
};

const SEV = [["0","Not a problem"],["1","Cosmetic"],["2","Minor"],["3","Major"],["4","Catastrophe"]];

