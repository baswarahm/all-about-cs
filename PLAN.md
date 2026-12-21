# Full plan: the new study site (Astro + new design + learning features)

**Status: plan only. Nothing is built until you say "start".**
The current site stays live and unchanged on `main` the whole time.

Contents
1. Goals and hard rules
2. Research summary (learning, typography, avoiding the "AI look", framework)
3. Design system
4. Site map: every old page and its new address
5. Learning features (exact behaviour)
6. Architecture and folders
7. Phases with tasks, checks and your decision points
8. How I check quality (tests, screenshots, critique)
9. Risks
10. "Nothing lost" checklist
11. What you need to do
12. **Kritik & saran**: the feedback feature and the bottom-left note
13. **No AI slop**: the rules and the gate every page must pass
14. **Language and writing**: English only; lecturer writing and human writing (text only, no audio)
15. **Decisions**: what is settled and what is still open

---

## 1. Goals and hard rules

**Goals**
1. Help you *remember*, not just read: practice and review are built into every page.
2. One design system for all 3 courses. Same navigation everywhere, and each course has its own colour.
3. A fast, mobile-first site that is easy to read for English learners.
4. Easy for me to add new slides, tutorials and questions every week.

**Hard rules**
- **The live site never breaks.** Work happens on branch `astro-redesign` in its own folder (a git worktree). Weekly content still goes to `main` as now, and I copy it into the new site in the same session, so the two never drift apart.
- **Nobody loses progress.** The same storage keys (PoP `cca-…`, CO `co1:…`, DS and shared keys) on the same domain, and the **same data format** inside them. The new site never rewrites old keys in a new shape, so the old site and `/next/` can run side by side safely. New features only use new keys (`review:v1`, `feedback:v1`).
- **Old links keep working** (`#/progass/…`, `#learn/t10`, DS tabs): they are redirected.
- **`private/` is never read by the build and never pushed.**
- **No feature is lost:** section 10 must pass 100 % before the switch.
- **You approve the look** (phase 2) and **the switch** (phase 9).
- **No AI slop, anywhere** (design, words, pictures, notes). Section 13 is a hard gate: a page that fails it is not finished, and **you can veto any page** that feels "AI-made".

---

## 2. Research summary

### 2a. Learning (Dunlosky et al. 2013; Roediger & Karpicke 2006; Cepeda et al. 2006)
| Strong methods | Where in the new site |
|---|---|
| Retrieval practice | recall checks after every notes section, quizzes, banks, generator, mocks |
| Spaced repetition | the **Today** review queue (Leitner boxes, section 5) |
| Interleaving | "Mixed review" across topics and courses; the generator's Mixed and PA2 style topics |
| Worked example, then fading | "Example → your turn" blocks |
| Explanatory feedback | a "why" shown with every answer |
| Self-explanation | an optional "why is this the answer?" box after hard questions |
| Knowing what you don't know | confidence buttons and a progress page |

Not built (weak evidence): highlighting tools, "learning styles", rereading streaks.

### 2b. Typography
- Line length about **66 characters** on desktop (`max-width: 66ch`), 30–50 on phones.
- Line height about **1.5** for body text, about 1.15–1.25 for headings.
- Fluid sizes with `clamp()`, and one type scale with ratio 1.2.
- Legibility first: easy to tell apart `1 l I` and `0 O`, open letter shapes.

### 2c. Avoiding the "AI look" (tools)
| Tool | Status | How I use it |
|---|---|---|
| frontend-design skill | installed | tokens → check against brief → build → screenshot critique; banned default looks |
| ui-ux-pro-max skills | installed | UX, layout and mobile rules; component checks |
| Design plugin | installed | `design-critique` each phase, `accessibility-review` before the switch, `ux-copy` for labels |
| Galascribe Web Typography | **not installed** (card shown) | font choice, pairing, scale, line length, font loading |
| Impeccable (open source) | optional | an anti-pattern rule set; only if you want it |
| `DESIGN.md` (mine) | to write | tokens, banned patterns, review checklist; every page is checked against it |

**Banned patterns** (from frontend-design, written into DESIGN.md):
- cream background with a terracotta accent
- black with acid green
- the "SaaS card kit" (identical rounded cards with soft grey shadows and gradient washes)
- ALL-CAPS labels above every heading
- "A · B · C" meta strings everywhere
- "→" on every button
- fade-and-slide on every section
- one word highlighted in a headline
- fake numbering (01/02/03) on things that aren't a sequence

### 2d. Framework: Astro (version 7, the current one; the research was on Astro 5, and nothing used here changed)
- Static HTML at build time; JavaScript only for the interactive "islands". Runs on GitHub Pages, keeps the `CNAME`, deploys with GitHub Actions.
- **Vanilla TypeScript islands, no React**: today's tools are vanilla JS, so they are moved, not rewritten.
- **Pagefind** builds a static search index for all notes.
- Server islands are not used, because they need a server and GitHub Pages is static.

---

## 3. Design system (draft; you choose the final look in phase 2)

**Brief:** USM Year 1 CS students, mostly on phones and often at night, revising for tests. Main job: *"what should I study now, and let me practise it."*

**Concept: "the lab bench".** Notes read like a well-set textbook page; practice feels like a precise instrument. Each course has its own instrument colour.

**Colours**
| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#FCFCFD` | `#12161C` | background |
| `--ink` | `#18202B` | `#E6EAF0` | text |
| `--graphite` | `#5B6573` | `#9AA4B2` | secondary text, borders |
| `--co` | `#0F766E` | `#2DD4BF` | CO accent |
| `--ds` | `#4C3FB5` | `#A5B4FC` | DS accent |
| `--pop` | `#B4530B` | `#FBBF24` | PoP accent |
| `--ok` / `--bad` | `#15803D` / `#B91C1C` | tuned | feedback only |

Every text/background pair passes WCAG AA contrast (4.5 : 1). Checked: the lowest is 4.89 : 1 (green on paper), ink on paper is 16 : 1, and all dark-mode pairs are above 7 : 1.

**Type**
- Body and interface: Atkinson Hyperlegible Next. Code: JetBrains Mono. Both self-hosted.
- Scale (ratio 1.2, fluid): 14 · 16 · 19 · 23 · 28 · 33 · 40 px.
- Weights: 400 body, 600 interface, 700 headings.

**Spacing and shape**
- 4 px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64.
- Radius tells you what something is: 4 px for inputs and code, 8 px for panels, full for pills. Not the same radius on everything.
- No decorative shadows. Depth comes from borders and background tone.

**Layout** (left aligned, never justified)
```
Desktop (≥ 1100px):  [Topics 240px] [Reading column 66ch] [On this page + Practice 220px]
Tablet (768–1099):   [Reading column]  (topics in a drawer)
Phone (< 768):       [Reading column]  + bottom tab bar: Today · Notes · Practice · Exams
```

**The one bold thing:** the Today strip (next exam, review count, continue). Everything else is quiet.

**Motion:** only in response to your action (open, check, reveal); respects `prefers-reduced-motion`.

**Writing:** plain English, short sentences, sentence case, buttons say what they do ("Check answer", "Start review").

**Components (built once, used everywhere)**
- Layout: TopBar, CourseSidebar, BottomTabs, PageHeader, OnThisPage
- Content: Callout (note / warning / exam tip), CodeBlock (copy + Try it), Formula, Table, Figure
- Learning: RecallCheck, ExampleFade, WhyBox, ConfidenceButtons
- Practice: QuizCard, ProblemRunner (editor + precheck/check + tests), GeneratorPanel, MockBar (timer + lockdown)
- Dashboard: Countdown, ReviewStrip, MasteryBar, ProgressGrid
- Tools: ToolFrame (one frame around each CO/DS tool)

---

## 4. Site map: old → new

| Old | New |
|---|---|
| `/` hub | `/` **Today** (next exam, review, continue, courses) |
| — | `/review` (spaced review session) · `/progress` (mastery by topic) · `/exams` (every test, deadline and final exam for all 3 courses, with countdowns; the "Exams" tab) · `/search` |
| PoP `#/` home | `/pop/` |
| PoP `#/material`, `#/material/<id>` | `/pop/notes/`, `/pop/notes/<id>/` |
| PoP `#/progass`, `#/progass/<id>` | `/pop/practice/`, `/pop/practice/<id>/` (generated: `/pop/practice/gen/?id=…`) |
| PoP `#/progass/mock` | `/pop/mock/` (2 h ProgrAss 2 mock + result) |
| PoP `#/generator` | `/pop/generator/` |
| PoP `#/quiz` (hidden Test 1) | `/pop/archive/test-1/` (archived, not linked from menus, same as now) |
| PoP `#/archive` (hidden ProgrAss 1) | `/pop/archive/` (not linked from menus, same as now) |
| PoP `#/playground` | `/pop/code/` |
| CO home | `/co/` |
| CO `#learn/tN` | `/co/topics/N/` (1–11) |
| CO cheat sheet, tests, practice | `/co/cheat-sheet/`, `/co/tests/`, `/co/practice/` |
| CO tutorials | `/co/tutorials/N/` (1–11) |
| CO tools (`#tools/<id>`) | `/co/tools/<id>/` (conv, rep, add, mul, booth, div, ieee, mips, bool, ff, mem, endian, naddr, modes, memchip, hamming, cache, …) |
| CO archive | `/co/archive/` |
| DS one page with tabs (weeks 0–12) | `/ds/` + `/ds/weeks/N/` (each week's notes, tools, recall, practice, checkpoint) |

A small redirect script on the old pages maps every old `#…` link to its new address.

---

## 5. Learning features (exact behaviour)

**Review queue (Leitner, 5 boxes).** Box intervals: 1, 3, 7, 16 and 35 days.
- A question enters the queue when you get it wrong, or answer "unsure" or "guessed".
- Correct + "knew it" → next box. Correct + "unsure" → same box. Correct + "guessed" → box 1. Wrong → box 1.
- After box 5 (35 days) + "knew it", the question leaves the queue as "mastered".
- **Today page:** "N questions to review", with Start review. A session has at most 20 questions, mixed across topics (interleaving).
- Stored under the new key `review:v1` as `{id, course, topic, box, due}`, local only.
- Works for quiz questions, recall checks, bank problems and generated questions (the generator code is saved, so the same question comes back). A coding problem counts as "correct" when you get 100 % on Check.
- Before an exam, the Today page offers "Review everything for <exam>", which ignores the boxes and mixes all questions from that exam's topics.

**Confidence buttons:** "Knew it / Unsure / Guessed", shown after each answer and before the "why".

**Recall check:** 2–3 short questions at the end of each notes section. Answers are hidden until you try.

**Example → your turn:** a full worked example, then a similar one with the last steps blank (multiple choice or a type-in check).

**Why box:** after hard questions, "In one sentence, why?" It is saved locally and you can compare it with the model reason.

**Progress page:** for each course and topic, a mastery bar (% correct over the last 10 tries) plus "weak topics" with a link to practise them.

**Continue:** remembers your last notes section per course.

**Exam countdown:** from `shared/deadlines.js` (moved as is).

---

## 6. Architecture

```
coolyeah/                         (main: the live site, unchanged)
coolyeah/.worktrees/astro/site/   (git worktree, branch astro-redesign; the Astro project lives in site/, next to the old site files)
  astro.config.mjs                static output, site + base, Pagefind
  DESIGN.md                       tokens, banned patterns, review checklist
  src/
    styles/tokens.css, base.css
    layouts/Base.astro, Course.astro, Practice.astro
    components/…                  (section 3 list)
    islands/                      vanilla TS
      storage.ts                  same keys as today + review:v1
      review.ts, progress.ts
      runner/                     Compiler Explorer + JSCPP (moved)
      pop-generator.ts            generator.js (moved, same tests)
      pop-mock.ts, lockdown.ts    (moved)
      co-tools/…, ds-tools/…      (moved per tool)
    data/                         existing data files → ES modules (same content)
    content/                      notes as Markdown/MDX (per course, step by step)
    pages/                        routes from section 4
  public/                         CNAME, favicon, icons, vendor/jscpp.bundle.js
  scripts/                        gencheck + expected-output checks (moved from scratchpad)
  .github/workflows/deploy.yml    build + deploy (used only at the switch)
```

**How notes are converted:** PoP `material.js` sections, CO `notes.js`/`topicN.js` and the DS HTML become Markdown/MDX. Interactive bits (Try-it code, tools, quizzes) stay as components inside the MDX.

**Content workflow after the switch:** new slides → a new `.mdx` notes file and a data file, so adding a week is easier than today.

---

## 7. Phases

Each phase ends with: a build that passes, screenshots, a design critique, **the no-AI-slop gate (section 13)**, and a short report to you.

### Phase 1: Setup (1 session)
- Commit this plan as `PLAN.md` on the new branch (it stays out of `main`, so it is not published on the live site).
- Create the worktree and branch; Astro + TypeScript; Pagefind; fonts.
- `tokens.css`, base styles, dark mode, `DESIGN.md`.
- Base layout, TopBar, BottomTabs, CourseSidebar (empty).
- **Check:** it builds; empty pages at all section 4 addresses; contrast check of the tokens.

### Phase 2: Design prototype, **your decision** (1 session)
- Build with real content: the **Today** page, **PoP Pointers notes**, and **one practice problem page**.
- 2 variations of the same pages (e.g. different heading treatment and density), phone and desktop screenshots.
- `design-critique` + `accessibility-review` on both.
- **You choose** a variation, or ask for changes. Nothing else is built until you choose.

### Phase 3: PoP (2–3 sessions)
- Notes: all material pages with Try-it.
- Practice: bank list with filters/chips, the problem page (precheck/check, penalties, hidden tests, model answer), and the generator with every topic and code.
- Mock ProgrAss 2: 2 h timer, lockdown, warnings, summary.
- Code playground, archive (Test 1, ProgrAss 1).
- **Check:** gencheck (980+ tests), every bank problem's model answer passes in the new runner, the mock is tested start → finish, progress from the old site loads.

### Phase 4: CO (2 sessions)
- Topics 1–11, cheat sheet, tests, practice banks + dynamic questions, tutorials 1–11, why-answers, every tool.
- **Check:** each tool gives the same answers as the old one (a test list per tool, e.g. cache 16339C → tag 16, line 0CE7); bank counts match.

### Phase 5: DS (2 sessions)
- Split the 194 KB single page into week pages; move script.js per week (props sorter, truth tables, set calculator, matrix lab, induction checker, recursion tracer, …); recall, practice and checkpoints.
- **Check:** every DS tool is tested with the old outputs; week progress bars still read the old progress.

### Phase 6: Learning features (1–2 sessions)
- Review queue, confidence buttons, recall checks, example → your turn, why box, progress page, continue, countdown.
- The **feedback form at the bottom of the main page**, the "Send feedback" and "Report a mistake" links, connected to the form you chose (section 12).
- **Check:** a scripted test of the review flow (wrong → box 1 → due tomorrow; knew it → next box), then a manual test on a phone size.

### Phase 7: Polish (1 session)
- Pagefind search, old-link redirects, the full accessibility review (keyboard, focus, contrast, screen reader labels), a mobile pass, Lighthouse (performance ≥ 90, accessibility ≥ 95).
- A final `design-critique` against `DESIGN.md`.

### Phase 8: Preview for friends, **your decision** (needs a push, so I ask first)
- Build the new site and copy the output into a `next/` folder on `main`, so it is live at `/next/`. The old site's files are not touched, and progress is shared because it is the same domain.
- You and your friends try it on phones and fill in the "first impressions" form (section 12), including "Did anything feel fake or AI-made?"; I fix everything marked.

### Phase 9: Switch, **your decision**
- The GitHub Actions deploy turns on; the new site at `/`; the old site kept at `/old/` for 1 month, then removed.
- Undoing it is one commit.

**Timing:** about 11–14 work sessions. Your exams come first: I'll stop any time you need urgent material for a test.

---

## 8. Quality checks
- **Code:** gencheck (generator), the expected-output check (bank problems with g++), a test list per CO/DS tool, Astro type checks.
- **Design:** screenshots of each page on phone and desktop, in light and dark; checked against `DESIGN.md`; `design-critique` each phase.
- **Accessibility:** `accessibility-review` (WCAG 2.1 AA), keyboard-only test, reduced motion.
- **Data:** load a copy of real localStorage from the old site → the same progress shows.
- **Nothing pushed without your OK.** Each push lists exactly what goes up.

## 9. Risks
| Risk | Handling |
|---|---|
| A feature is missing | Section 10 checklist; no switch until 100 % |
| Progress is lost | Same keys, same domain, tested with real data |
| Old links break | Redirect map, tested for each old route |
| The runner or mock behaves differently | Moved code, not rewritten; tested end to end |
| It looks "AI-made" | DESIGN.md banned list, critique every phase, your choice in phase 2 |
| Exams | The live site keeps working; I pause the redesign for urgent content |
| A deploy problem | Preview at `/next/` first; the switch is easy to undo |

## 10. "Nothing lost" checklist
- [ ] Hub: deadlines (all courses), course cards, online counter, search, dark mode, update notes
- [ ] PoP: every notes page + Try-it; every bank problem (precheck, check, penalties, hidden tests, model answer); chips (Past ProgrAss 2, weeks, hard, extreme…); generator (every topic, codes like `pa2split-123456`); mock ProgrAss 2 (2 h, lockdown, warnings, summary, "practise with my mock code"); playground; archives
- [ ] CO: Topics 1–11, cheat sheet, tests, practice + dynamic questions, tutorials 1–11, why-answers, every tool
- [ ] DS: weeks 0–12 notes, every tool, recall, practice, checkpoints, week progress
- [ ] Old progress shows in the new site
- [ ] Every old `#…` link opens the right new page
- [ ] `private/` is not in the build or the repo
- [ ] Kritik & saran sends from phone and desktop, and failed sends keep the text
- [ ] Every page passed the no-AI-slop gate (section 13)

## 11. What you need to do
1. Read this plan, and tell me what to change, or say **"start phase 1"**.
2. Optional: install **Galascribe Web Typography** from the card.
3. Choose the feedback option (section 12: A Google Form, B GitHub Issues, or C a form service). For A, create the form when we reach phase 6; I will give you the exact questions.
4. Phase 2: choose the look from the screenshots.
5. Phase 8: try the preview on your phone.
6. Phase 9: say when to switch.

---

## 12. Kritik & saran (feedback from friends)

**Why:** you and your friends are the real users. Their critique tells us what to fix next, which is better than me guessing.

**What users see**
- **The feedback form lives on the main page (Today, `/`), as the very last section at the bottom**, under everything else, titled **"Feedback"**. It is always visible there: no pop-up, no panel covering content.
- Every other page has a small **"Send feedback"** link in its footer. It goes to that section (`/#feedback`) and remembers which page you came from, so the page address is still filled in automatically.
- The form has:
  1. **What is this about?** Bug / wrong answer in notes or questions / design or hard to use / idea for a new feature / other
  2. **Your message** (required, any language: English, Bahasa Melayu or Bahasa Indonesia)
  3. **Name** (optional; anonymous is fine)
  4. The **page address and course are added automatically**, so you know exactly where the problem is. Device type (phone or desktop) and light/dark mode are added too, and nothing else.
- After sending: "Thanks, your feedback was sent." If sending fails: "Not sent. Check your internet and try again." Your text is kept, so you don't lose it.
- Technical note: a Google Form only tells the site when the internet fails, not when Google rejects a message, so I test the form end to end in phase 6 and check that answers arrive in your Sheet.
- A **"Report a mistake"** link next to every question and every tool also goes to the same form, already set to "wrong answer" with that question's id filled in.

**Does it need an API?** **No, not with a Google Form.**
- A Google Form already has its own public address for answers. The site sends the form fields straight to that address, the same thing that happens when someone presses Submit on the Google Form itself.
- **No API key, no password, no server and no cost.** Nothing secret is stored in the site code.
- You only create the form; I read the field ids from it and connect them.
- Option C (a form service) also needs no secret key, just a public form id. Option B (GitHub) would need a token to post directly, so it would only be a link to GitHub's own page.

**Where the feedback goes.** The site is static (no server), so it needs a service. Choose one:

| Option | Friends need an account? | You need to do | Notes |
|---|---|---|---|
| **A. Google Form (recommended)** | No | Create one Google Form (I give you the exact questions), send me its link | Answers arrive in a Google Sheet you own; free; works on any phone |
| B. GitHub Issues | Yes, a GitHub account | Nothing | Public; most friends don't have GitHub |
| C. Form service (Formspree / Web3Forms) | No | Create an account and give me the form key | Emails you each message; free plan has limits |

I can't create the account or form for you. You create it, and I connect the panel to it.

**Privacy:** the feedback form collects no email, no student ID and no tracking data; the name is optional. This is written next to the button.

**The bottom-left note (asking for feedback in human writing)**
- A small note appears in the **bottom-left corner**. On phones it sits just above the bottom tab bar and never covers the text you're reading.
- It is written like a message from you, the person who made the site, not like a system pop-up. Draft (you can change the words):
  > Hey, I made this site for our batch. If something is wrong, confusing, or missing, tell me here. I read every message.
  > [Write feedback] [Not now]
- "Write feedback" scrolls to the feedback form at the bottom of the main page.
- **When it shows:** only after you have used the site for a while (for example on your 3rd visit, or after you finish a practice session). Never on the first visit.
- **When it never shows:** during a mock, lockdown, timed test, review session or quiz, or while you're typing code.
- "Not now" hides it for 14 days; after you send feedback it hides for 30 days. Only one note at a time, with no sound and no bouncing.
- It simply appears, with no slide or bounce. This keeps the motion rule (motion only when you act).
- **After a fix from feedback**, the same corner can show one short note, for example: "Fixed the wrong answer in CO Tutorial 9 Q3. Thanks to whoever reported it."

**What happens with the feedback (the loop)**
- Each week I read the new feedback with you and sort it: **fix now** (wrong answers, bugs), **plan** (features), **no** (with a reason).
- Fixed items go in the "Updated" note on the site ("Fixed: wrong answer in CO Tutorial 9 Q3, thanks for the report"), so friends see that their feedback matters.
- A short `FEEDBACK-LOG.md` (private, not pushed) keeps the decisions.

**Before the switch (phase 8 preview):** a short "first impressions" form for friends who test `/next/`. It asks:
- Was it easier or harder to find things than on the old site?
- Is the text easy to read on your phone?
- What felt confusing?
- Did anything feel fake or "AI-made"?

**Where in the phases:** the form section on the main page is built in **phase 6**; the preview form is used in **phase 8**.

---

## 13. No AI slop: rules and the gate

You don't want the site to feel "AI-made", so this is a **hard rule** for the whole project, not a nice-to-have. It covers four areas.

### 13a. Visual design: banned
- A cream/beige background with a terracotta or orange accent; black with acid green or neon.
- The "SaaS card kit": everything in identical rounded cards with the same soft shadow; gradient blobs or washes as decoration.
- Purple-to-blue gradients, glassmorphism and glowing borders used for decoration.
- ALL-CAPS tracked labels above headings; "A · B · C" meta strings; "→" on every button; emoji used as icons in headings.
- One word coloured or italic inside a headline.
- Fake numbering (01 / 02 / 03) on things that are not steps.
- Fade-and-slide-up animation on every section; hover animation on every card.
- A marketing hero ("Unlock your potential…") on a study site. The home page shows *your* next exam and *your* reviews.
- Stock 3D shapes, abstract blobs, and AI-generated illustrations or people.

### 13b. Words (copy): banned
- Filler and hype: "unlock", "supercharge", "seamless", "elevate", "dive into", "in today's fast-paced world", "journey", "game-changer", "effortlessly", "Let's get started!"
- Vague buttons ("Submit", "Learn more", "Get started") where a precise one works ("Check answer", "Start review", "Open Week 10 notes").
- Fake friendliness and exclamation marks everywhere; apologising error messages ("Oops! Something went wrong").
- **Rule:** every label says exactly what happens, in plain English, sentence case, as short as possible.

### 13c. Notes and questions (content): banned
- Generic textbook filler that is not in your lecturer's slides ("Computers are an important part of our daily lives…").
- Long intros before the point; summaries that repeat the section; padded bullet lists.
- Made-up facts, formulas or exam claims. Every fact comes from the slides, tutorials or labs (or is checked by a tool or by g++).
- **Rule:** each section starts with the idea itself, then a worked example, then a recall check. If a sentence can be deleted without losing anything, it is deleted.

### 13d. Pictures and diagrams
- No AI-generated images at all.
- Diagrams are drawn as real SVG from the actual content (datapaths, truth tables, Venn diagrams, memory layouts, trees), and they mean something; none are decorative.

### The gate (every page, every phase)
A page is "done" only when all of these pass:
1. **Checklist pass:** it is checked against 13a–13d (the list lives in `DESIGN.md`).
2. **Screenshot critique:** phone + desktop, light + dark, reviewed with the frontend-design and `design-critique` skills. Any "this looks generated" item is fixed.
3. **"Could this be any website?" test:** if the page would look the same for a random SaaS product, it fails. It must clearly be *a USM CS study site*.
4. **Copy pass:** with the `ux-copy` skill, every banned word removed and every button precise.
5. **Writing check (section 14):** English only; notes use the lecturer's terms; interface text passes the "would a classmate say this?" test; no AI writing tells.
6. **Your veto:** in phase 2 you choose the look; in phase 8 you and your friends answer "Did anything feel fake or AI-made?" Anything marked is redone.

### Tools for this
- frontend-design (installed), ui-ux-pro-max (installed), Design plugin: `design-critique` + `ux-copy` + `accessibility-review` (installed).
- Galascribe Web Typography (recommended install) for typography.
- Optional: Impeccable's anti-pattern detector as an extra automatic check.

---

## 14. Language and writing (text only)

### 14a. English only
- **All text on the site is in English:** menus, buttons, notes, questions, errors, notifications, the feedback form, the update notes and page titles.
- No mixed Malay or Indonesian in the interface. Course names stay exactly as USM writes them (e.g. "CCA101 Principles of Programming").
- One exception: **what users type** in the feedback box can be in any language, because forcing English would stop some friends from reporting problems. The labels around it are still English.
- Simple English: short sentences, common words, one idea per sentence. This helps everyone who is learning English, and it is also what good technical writing looks like.

### 14b. What the research says
- **Mayer's personalization principle:** lessons written in a **conversational style** ("you", "your", direct address) led to better learning than formal style in most experiments (for example 11 of 11 tests, median effect size d ≈ 1.1 in one summary). It works best for **beginners** (that's us) and when it is **not overdone**. Some studies found no effect or the opposite (for example in other cultures, or for upsetting topics), so: conversational, but calm and not chatty.
- **Instructor presence:** students learn and feel better when the text shows a real teacher behind the course: clear requirements, care for the student, and a consistent way of writing. Students also say tone is easy to misread in writing, so short and clear beats clever.
- **AI writing tells** (what makes text feel machine-written):
  - every paragraph the same length;
  - the same idea repeated in different words;
  - hedging ("tends to", "it's important to note");
  - nonstop positivity and the "helpful assistant" tone;
  - covering every angle when one is enough;
  - stock words ("delve", "at its core", "seamless", "unlock");
  - "It's not X, it's Y" contrasts.

  Human writing has **specific details**, **varied sentence length** and **a point of view**, and it trusts the reader. Word lists alone are weak evidence: structure and specificity matter more.

### 14c. Two writing styles, used in fixed places

This is only about how the **text** is written. There is no audio, no narration and no text-to-speech on the site.

**1. Lecturer writing: notes, worked examples, model answers, explanations**
- Sounds like a good lecturer explaining at the whiteboard: clear, precise, patient.
- Uses **the exact terms from your lecturers' slides** ("indirection operator", "two's complement", "set-associative mapping", "inductive hypothesis"), so the site matches what is in the exam.
- Talks to you directly: "Here you multiply…", "Notice that…". Uses "we" for shared steps: "Now we use the hypothesis."
- Shows *why*, then a worked example, then asks you to try. No long intros, no summaries that repeat.
- Example:
  > ✗ AI: "Pointers are a fundamental and powerful concept that play a crucial role in C++ programming, enabling efficient memory management."
  > ✓ Lecturer: "A pointer holds an address. `int *p = &x;` makes p point to x. Now `*p = 5;` changes x itself."

**2. Human writing: interface, notifications, feedback, empty pages, errors, update notes**
- Sounds like a classmate who built the site: short, plain, honest, a bit warm. First person ("I fixed…") only in notes from the site maker.
- Buttons say exactly what they do. Errors say what happened and what to do, without apologising.
- Examples:

| Place | ✗ AI-sounding | ✓ Human |
|---|---|---|
| Feedback note | "We value your feedback! Help us elevate your learning experience." | "Hey, I made this site for our batch. If something is wrong or confusing, tell me here." |
| Empty review | "You're all caught up! Great job on your learning journey! 🎉" | "Nothing to review today. Next review: Thursday (4 questions)." |
| Error | "Oops! Something went wrong. Please try again later." | "Couldn't reach the compiler. Check your internet, then press Check again." |
| Update note | "Exciting new features have been added to enhance your experience!" | "New: past ProgrAss 2 questions and a 2-hour mock." |
| Button | "Get started" | "Start review (12 questions)" |

### 14d. How I keep the writing consistent
- A `WRITING.md` file in the repo (next to DESIGN.md) holds these rules, the banned words and the before/after examples. Every new page is checked against it.
- The **read-aloud test:** if it sounds strange said out loud to a classmate, rewrite it.
- The **lecturer test:** notes use the slide terms; anything not in the slides is either checked (g++, a tool) or removed.
- The `ux-copy` skill reviews all interface text in phases 2, 7 and before the switch.
- In phase 8, friends also answer "Did any text sound like a robot?"

---

## 15. Decisions

**Settled**
| Topic | Decision |
|---|---|
| Framework | Astro 7 (the current version), static output, vanilla TypeScript islands, no React |
| Where the work happens | branch `astro-redesign` in a separate worktree; `main` stays live |
| Progress | same keys and same data format; new features use new keys only |
| Language | all site text in English; feedback messages may be in any language |
| Writing | lecturer writing for notes, human writing for the interface; text only, no audio (section 14) |
| No AI slop | a hard gate on every page (section 13), with your veto |
| Learning features | Leitner review (1/3/7/16/35 days), confidence buttons, recall checks, example → your turn, why box, progress page, exams page |
| Feedback | a form at the very bottom of the main page (no API key needed with a Google Form), "Send feedback" links on every page, and the bottom-left note written by you |
| Hidden pages | Test 1 and ProgrAss 1 stay archived and unlinked |
| Preview and switch | the `/next/` preview, then the switch only with your OK; the old site kept at `/old/` for 1 month |
| Colours | the draft palette passes contrast; the final look is chosen in phase 2 |

**Still open (needed before the phase shown)**
| Question | Needed by | Default if you don't choose |
|---|---|---|
| Feedback service: A Google Form, B GitHub Issues, C form service | phase 6 | A, Google Form |
| Install Galascribe Web Typography? | phase 1 | without it, I use frontend-design + ui-ux-pro-max for typography |
| Wording and sign-off of the bottom-left note (e.g. your first name, or no name) | phase 6 | the draft in section 12, with no name |
| Which design variation | phase 2 | none; I wait for your choice |
| OK to push the `/next/` preview | phase 8 | none; I ask first |
| OK to switch | phase 9 | none; I ask first |

### Sources
- [Impeccable: the Claude Code skill for unique frontend UI](https://apidog.com/blog/impeccable-claude-code-skill)
- [Improving frontend design through skills (Claude blog)](https://claude.com/blog/improving-frontend-design-through-skills)
- [The anti AI-slop UI design skill](https://medium.com/@porter.nicholas/anthropic-skills-marketplace-the-anti-ai-slop-ui-design-skill-a572d0cfef4f)
- [Astro 5 release](https://astro.build/blog/astro-5)
- [Upgrade to Astro v5](https://docs.astro.build/en/guides/upgrade-to/v5/)
- [Line length (Wikipedia)](https://www.wikipedia.com/wiki/Line_length)
- [Optimal line length for readability (UXPin)](https://www.uxpin.com/studio/blog/optimal-line-length-for-readability/)
- [Line width for accessibility and comprehension (Oregon State)](https://blogs.oregonstate.edu/calverta/line-width-in-digital-typography-for-accessibility-and-comprehension/)
- [Mayer: personalization, voice and image principles (Cambridge)](https://www.cambridge.org/core/books/multimedia-learning/personalization-voice-and-image-principles/97F9B31362E6491806A4718FECCADE3D)
- [Personalization and cultural background (Charles University manuscript)](https://artemis.ms.mff.cuni.cz/main/papers/personaliz_manuscript_161226_CE_for_web.pdf)
- [Personalization with aversive content, eye-tracking study (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5736528)
- [Teaching presence differences between instructors, Fiock et al. 2021 (IRRODL)](https://releve.erudit.org/fr/revues/irrodl/2021-v22-n3-irrodl06430/1082085ar.pdf)
- [Instructor presence, Shea et al. 2015 (IRRODL)](https://releve.erudit.org/fr/revues/irrodl/2015-v16-n3-irrodl04980/1065982ar.pdf)
- [Instructor presence: student and instructor perspectives (Univ. of Alabama)](https://ir.ua.edu/handle/123456789/6098)
- [Common AI words (Grammarly)](https://www.grammarly.com/blog/ai-writing/common-ai-words/)
- [Why does my writing sound like AI? (University of Calgary)](https://ucalgary.ca/news/why-does-my-writing-sound-ai)
- [Guide to spotting AI writing patterns (Pangram)](https://www.pangram.com/blog/comprehensive-guide-to-spotting-ai-writing-patterns)
