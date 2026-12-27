# DESIGN.md

The design rules for the new site. Every page is checked against this file before it is called done (PLAN.md sections 3 and 13).

## Who and what
USM Year 1 CS students, mostly on phones and often at night, revising for tests.
The site's job: **what should I study now, and let me practise it.** It is a study desk, not an advert.

Concept: **the lab bench.** Notes read like a well-set textbook page. Practice feels like a precise instrument. Each course has its own instrument colour.

## Tokens
All values live in `src/styles/tokens.css`. Do not hard-code colours, sizes or radii in components.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | #fcfcfd | #191b1d | reading background |
| `--paper-2` | #f2f4f7 | #24272a | panels and hover surfaces |
| `--chrome` | #fcfcfd | #111315 | top and bottom navigation |
| `--code-bg` | #f2f4f7 | #111416 | code blocks and dark editor |
| `--ink` | #18202b | #eeede9 | text |
| `--graphite` | #5b6573 | #adb3b6 | secondary text |
| `--rule` | #d9dee5 | #3b4145 | borders, dividers |
| `--control-rule` | — | #687479 | dark control borders |
| `--co` / `--ds` / `--pop` | #0f766e / #4c3fb5 / #b4530b | #91d1c1 / #c7b9f1 / #eec691 | course accent (`--accent` via `data-course`) |
| `--ok` / `--bad` | #15803d / #b91c1c | #9bd6ab / #f4aaa5 | feedback only |

- **Type:** Atkinson Hyperlegible Next (body, interface and headings) and JetBrains Mono (code). Scale ratio 1.2, fluid. Body line height 1.5, headings 1.2.
- **Reading column:** `max-width: 66ch` (`.prose`).
- **Space:** a 4px base (`--s-1` … `--s-8`).
- **Radius says what a thing is:** 4px for inputs and code, 8px for panels, full for pills. Never the same radius on everything.
- **Depth:** from borders and the paper/paper-2 tone. No decorative shadows.
- **Alignment:** left. Never justified.

## The one bold thing
The Today strip on the home page: the next deadline as a large two-line sentence ("Programming Test 2 / in 9 days"), with a timetable under it. Everything else stays quiet.

## Motion
Only in answer to an action (open, check, reveal). Nothing animates on page load or on scroll. `prefers-reduced-motion` turns all motion off.

## Banned (the "AI look")
- A cream or beige background with a terracotta or orange accent; black with acid green or neon.
- Identical rounded cards with the same soft shadow; gradient blobs or washes as decoration.
- Purple-to-blue gradients, glassmorphism, glowing borders.
- ALL-CAPS tracked labels above headings; "A · B · C" meta strings; "→" on every button; emoji as icons in headings.
- One word coloured or italic inside a headline.
- 01 / 02 / 03 numbering on things that are not steps.
- Fade-and-slide-up on every section; hover animation on every card.
- A marketing hero on a study site.
- Stock 3D shapes, abstract blobs, AI-generated pictures.

## Review checklist (every page)
1. Checked against the banned list above and in WRITING.md.
2. Screenshots: phone (375px) and desktop (1280px), light and dark.
3. "Could this be any website?" If it would look the same for a random product, it fails.
4. Keyboard: every control can be reached, and focus is visible.
5. Contrast: text passes 4.5 : 1.
6. Notes for next time are written in the log below.

## Log
- Phase 1: tokens, base layout, top bar, bottom tabs, sidebar, empty pages.
- Phase 2 (design A chosen; B removed): prototype of Today, the Pointers notes (all 16 PoP notes render) and the 10 pointer practice pages, in two variations.
  - A: Today's bold thing is the next deadline as a large two-line sentence, then a timetable. Notes are plain sections. Practice is one column.
  - B: Today's bold thing is a six-week calendar with planner week numbers. Notes are numbered like a textbook chapter. Practice puts the question and the editor side by side on wide screens.
  - Code font has ligatures off, so `<<` and `!=` look like what students type.
  - Notes for next time: the deadline details from shared/deadlines.js use " · " joins; on the new site they are split into lines or sentences.
- Phase 3: all of PoP. 204 bank questions (one page each), the problem bank with filters, the generator, generated questions, the 2-hour mock with lockdown, the code page, the notes list and the course home.
  - The g++ runner, program builder, generator, lockdown and offline interpreter are the old site's own scripts, copied at build time (scripts/copy-legacy.mjs), so main stays the one place to change them.
  - Every saved key is the old one (cca-prog-*, cca-pa-mock, cca-pa-warnings, cca-gen-history, cca-gen-pref, cca-pa-filter, cca-mock-src, cca-playground).
  - The answer box is a plain textarea with Tab, auto-indent and Ctrl + Enter. No CodeMirror from a CDN.
  - The PoP archive (ProgrAss 1, Test 1 quiz) still links to the old site.
- Phase 4: all of CO. Topics 1–11, tutorials 1–11 (158 worked answers, worked out at build time) and the cheat sheet are new pages. The 20 solvers have one page each.
  - Papers, drills and the archive still run on the old app.js inside the new layout (CoApp.astro); links to moved pages go to the new address.
  - The old CO styles are reused for the old content classes only: copy-legacy.mjs scopes every class rule under .co-legacy, and src/styles/co.css maps the old colour names to the tokens and removes ALL-CAPS labels and gradient washes.
  - Links to the lecturer's private files become plain text, so private/ is never linked or built.
- Phase 5: all of DS. The old one-page site is split at build time into /ds/weeks/N/ (10 week pages), /ds/practice/ (Exam Lab) and /ds/archive/test-1/.
  - The old script.js runs on each page. copy-legacy.mjs cuts its tab/rail part, shares the logic engine before Week 1's code runs, and runs each week's start-up on its own, so a week that is not on the page cannot stop the others.
  - While it starts, ids from other weeks get a spare element; links to other weeks go to their pages. Saved answers keep the ckc111-* keys.
- Phase 6: learning features.
  - Review queue (src/islands/review.ts, key review:v1): wrong, unsure or guessed answers go in; boxes 1, 3, 7, 16, 35 days. Sources: PoP Check (100% asks "Knew it / Unsure / Guessed"), the Test 1 question bank, and "Review later" on every notes section (PoP, CO, DS). /review/ mixes courses, 20 at most.
  - /progress/ reads the saved keys of all three courses (cca-prog-*, co1:read, ckc111-week*) plus the last 10 results per topic (tries:v1), and lists weak topics.
  - Continue (continue:v1) on Today; /exams/ lists every date with days left; /search/ uses Pagefind (built site only).
  - Feedback form at the bottom of Today, the bottom-left note (from the 3rd page; "Not now" = 14 days), and "Report a mistake" on problems, solvers and DS weeks. It posts to a Google Form set in site.ts FEEDBACK; until that is filled in it says "not connected yet" and keeps the text.
  - PoP archive: the ProgrAss 1 page and the Test 1 question bank (405 questions with the reason for each option).
- Phase 7: polish. Old addresses (/principles-of-programming/#/…, /computer-organisation/#…, /discrete-structures/#…) are pages that send you to the new address (OldRedirect.astro).
  - A sweep of every page type at 375 px found and fixed sideways scrolling (long formulas, test tables, quiz code, DS selects, CO section headers) and unlabelled drill inputs.
  - Colour contrast: every text colour is at least 4.5:1 on both backgrounds, light and dark. Lighthouse was not run.
