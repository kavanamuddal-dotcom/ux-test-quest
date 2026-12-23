# UX Test Quest: Practitioner Edition 🔍

A game for sharpening UX testing skills, aimed at practitioners with about 3 years of experience.

## Play online
**https://kavanamuddal-dotcom.github.io/ux-test-quest/**

Your progress is stored only in your own browser (IndexedDB). Use Profile → *Export backup* to move it between devices.

## Deployment
Every push to `main` runs the **Check & deploy** GitHub Actions workflow (`.github/workflows/deploy.yml`). It syntax-checks the JavaScript, verifies every referenced asset exists, and smoke-tests that all missions point at real content. Only if those pass does it publish the game files to GitHub Pages. Pull requests run the checks without deploying.

## Run it locally
- Double-click **`start.command`**. It starts a local server and opens http://localhost:8765, or
- Open `index.html` directly in Chrome, Safari or Firefox.

You don't need to install anything. Progress is saved in your browser (localStorage).

## What's inside
15 missions across 6 chapters on a career map. Missions unlock in order; turn on *Free play* in Profile to skip ahead.

| Chapter | Missions |
|---|---|
| 1 · Expert Review | 4 heuristic reviews, ending with an enterprise admin console where some issues fit two heuristics |
| 2 · Study Design | Study Design Studio (sampling, counterbalancing, triangulation) · Plan Critique (tasks, screeners, findings) |
| 3 · In the Lab | 2 live **Observation Room** sessions (watch a participant think aloud, flag issues in real time, rate severity) · Facilitation Under Pressure |
| 4 · Inclusive Design | 3 WCAG audits, including the WCAG 2.2 criteria (focus obscured, dragging, accessible auth, redundant entry) |
| 5 · Analysis & Stats | Severity Triage · Stats Lab (adjusted-Wald CIs, geometric means, SRM, peeking, SUS percentiles) |
| 6 · Certification | 15-question mixed exam. Score 70% to unlock a printable certificate |

There are also XP levels on a career ladder (UX Researcher → Head of UX Research), 14 badges, a skill radar, a mentor character (Maya), and a handbook with formulas and checklists.

**Keys:** A–D to answer · 0–4 for severity · Enter for next · Space to flag in the Observation Room · P to pause · Esc to close dialogs.

## Files
```
index.html          app shell
css/app.css         styles (light/dark)
js/data.js          heuristics, WCAG criteria, base review levels
js/content-pro.js   practitioner content: advanced levels, quizzes, sessions, missions
js/db.js            browser database (IndexedDB, localStorage fallback), backup export/import
js/engine.js        state, XP, badges, sound, effects
js/views.js         dashboard, career map, handbook, profile, onboarding
js/hunt.js          expert review gameplay
js/quiz.js          scenario / stats / exam gameplay
js/sim.js           observation-room gameplay
```
