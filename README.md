# UX Test Quest: Practitioner Edition 🔍

A game for sharpening UX testing skills, aimed at practitioners with about 3 years of experience.

## Play online
**https://kavanamuddal-dotcom.github.io/ux-test-quest/**

Your progress is stored only in your own browser (IndexedDB). Use Profile → *Export backup* to move it between devices.

## Works offline (installable app)

After your first visit the whole game is cached by a service worker (`sw.js`), so it keeps working with no internet: missions, the Handbook, diagrams, glossary and your saved progress (IndexedDB). In Chrome or Edge, click **Install** in the address bar (on iPhone: Share › Add to Home Screen) to use it like a native app. When you're online, the latest version is fetched automatically.

## ✨ UX Mentor (built-in, offline)

Click **✨ Ask mentor** (bottom right), **✨ Ask** on any note section, or **✨ Why was I wrong?** after a missed quiz question. The mentor answers from the Handbook notes and glossary (definitions plus the most relevant sections, with links). It runs entirely in your browser: no API key, no external service, and it works offline.

## Deployment
Every push to `main` runs the **Check & deploy** GitHub Actions workflow (`.github/workflows/deploy.yml`). It syntax-checks the JavaScript, verifies every referenced asset exists, and smoke-tests that all missions point at real content. Only if those pass does it publish the game files to GitHub Pages. Pull requests run the checks without deploying.

## Run it locally
- Double-click **`start.command`**. It starts a local server and opens http://localhost:8765, or
- Open `index.html` directly in Chrome, Safari or Firefox.

You don't need to install anything. Progress is saved in your browser (localStorage).

## What's inside
35 missions across 10 chapters on a career map. Missions unlock in order; turn on *Free play* in Profile to skip ahead.

| Chapter | Missions |
|---|---|
| 1 · UX & UI Basics | **UX Basics Check** (UX vs UI vs CX, Garrett's 5 planes, the 5 usability components, Norman's principles) · **UI Patterns Lab** (choosing controls, navigation patterns, icons, feedback and loading states, touch targets) |
| 2 · Expert Review | 4 heuristic reviews, ending with an enterprise admin console where some issues fit two heuristics |
| 3 · UI Design Concepts | 2 Design Critiques (landing page; analytics dashboard: hierarchy, Gestalt, type, colour, Fitts/Hick, component states, design-system drift) · Design Duels (pick the better variant *and* the principle) · Laws of UX (Fitts, Hick, Jakob, Tesler, Doherty, Postel, peak-end, Miller misreadings) · **Platform Guidelines** (Material Design 3 vs Apple HIG) · **Responsive Audit** of a mobile product page · **Responsive Design Lab** (breakpoints, container queries, fluid type, reflow) |
| 4 · Figma Essentials | **Figma Fundamentals** (frames, Auto Layout, components, variants, variables, prototyping, Dev Mode, design QA) · **Figma File Audit** (detached instances, hard-coded colours, dead-end prototypes) |
| 5 · UX Design Process | **End-to-End UX** (Double Diamond, HMW, personas, journeys and blueprints, IA, flows, fidelity, microinteractions, content and forms, RICE, HEART, dual-track agile) · **Ethics & Content Audit** of a flight checkout (dark patterns, drip pricing, placeholder labels, error copy) |
| 6 · Study Design | **Research Methods Lab** (choosing interviews, diaries, card sorts, tree tests, surveys, analytics…) · Study Design Studio (sampling, counterbalancing, triangulation) · Plan Critique (tasks, screeners, findings) |
| 7 · In the Lab | 2 live **Observation Room** sessions (watch a participant think aloud, flag issues in real time, rate severity) · Facilitation Under Pressure |
| 8 · Inclusive Design | 3 WCAG audits, including the WCAG 2.2 criteria (focus obscured, dragging, accessible auth, redundant entry) |
| 9 · Analysis & Stats | Severity Triage · Stats Lab (reporting small samples honestly, SRM, peeking, SUS interpretation; no calculations) |
| 10 · Certification | 28-question mixed exam. Score 70% to unlock a printable certificate |

There are also XP levels on a career ladder (UX Researcher → Head of UX Research), 30 badges, a skill radar, a mentor character (Maya), and a **Handbook with study notes**: 134 sections across 18 topics, numbered in study order, each building on the one before, with Previous / Next buttons between topics (UX basics, UI components & patterns, foundations, **UX research methods**, **types of testing**, **UX design process end to end**, heuristics, UI design, **consistency models**, Material & Apple + responsive, Figma, study design, facilitation, WCAG 2.2, metrics & stats), with a **clickable glossary of 380 terms** (click any underlined term, or double-click any word, for its full form and meaning; plus a 📖 Glossary tab A–Z) and **52 interactive 3D / glassmorphism diagrams** (Double Diamond, journey map, card sort, Auto Layout playground, responsive simulator, Fitts/Hick playground, severity matrix, confidence intervals and more). Each section has an overview, key points, an example, common mistakes, a tester's tip and links to practice missions. You can search all notes, mark sections as studied, write your own notes (saved in the browser database) and print or save as PDF. Each topic also has a ⚡ Quick reference view with cheat-sheet cards.

**Keys:** A–D to answer · 0–4 for severity · Enter for next · Space to flag in the Observation Room · P to pause · Esc to close dialogs.

## Files
```
index.html          app shell
css/app.css         styles (light/dark)
js/data.js          heuristics, WCAG criteria, base review levels
js/content-pro.js   practitioner content: advanced levels, quizzes, sessions, missions
js/content-ui.js    UI design concepts: critiques, design duels, laws of UX, handbook cards
js/content-platform.js  Material 3 / Apple HIG, responsive audit + lab, handbook cards
js/notes.js         Handbook study notes
js/content-ux.js    UX research methods + end-to-end UX process notes, missions, chapter
js/diagrams.js      interactive 3D / glass diagrams embedded in the notes
js/glossary.js      glossary terms, auto-linking, meaning popover, Glossary tab
js/ai.js            UX Mentor: built-in tutor over the notes + glossary (offline)
sw.js               service worker for offline play; manifest.webmanifest + icons for install
js/content-testing.js  competitive analysis, SWOT/TOWS/PESTLE, Kano/MaxDiff, co-design; Types of testing topic (A/B, MVT, bandits, guerrilla, Wizard of Oz, fake-door, beta, benchmark, eye tracking, UX vs QA vs UAT), 2 missions, 4 diagrams
js/content-consistency.js  Consistency models topic (visual, functional, internal, external, content; Norman's three models; when to break it; audits; design systems), Consistency Lab mission, 3 diagrams
js/content-beginner.js  UX basics and UI components & patterns topics (8 sections with one-line definitions, examples, 8 diagrams), 2 quiz missions in a new first chapter, and CURRICULUM (the Handbook's study order)
js/content-psych.js  Topic 14 · Cognitive psychology (processing stages, attention, memory, cognitive load, biases, emotion), Psychology Lab mission, 6 diagrams
js/content-onboard.js  Topic 15 · Onboarding & first-run experience (time to value, patterns, sign-up and permissions, empty states, activation metrics), Onboarding Lab mission, 5 diagrams
js/content-search.js  Topic 16 · Search, filtering & sorting (search box and autocomplete, results and zero-results pages, faceted filters, sorting, search analytics), Search & Filter Lab mission, 5 diagrams
js/content-figma.js Figma essentials chapter; wires extra missions, badges, exam recipe
js/db.js            browser database (IndexedDB, localStorage fallback), backup export/import
js/engine.js        state, XP, badges, sound, effects
js/views.js         dashboard, career map, handbook, profile, onboarding
js/hunt.js          expert review gameplay
js/quiz.js          scenario / stats / exam gameplay
js/sim.js           observation-room gameplay
```
