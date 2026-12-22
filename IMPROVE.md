# Plan: make the site better (after the redesign)

Written 22 Dec 2026, from a walk through the /next/ preview (laptop and phone size) and a security check of the
code and the build. Nothing here is done yet unless it says "Done". Each part says which Claude skill to use.

## What I checked

- Every page type at phone (375 px) and laptop (1280 px) size, light and dark.
- The built site (`site/dist`): no files from `private/`, no lecturer slides, no source maps.
- Where data leaves the browser: student code goes to godbolt.org (Compiler Explorer) to run; feedback goes to
  a Google Form; the old site's "people online" counter uses Supabase and a script from cdn.jsdelivr.net.
- `npm audit`: 4 moderate warnings, all in `css-what`, which runs only while building. Not reachable by visitors.
- Links that build questions from the address (`?id=gen~key~seed`): the id must match a strict pattern, so a
  made-up link cannot put code in the page.

## Part A: less confusing (UI/UX)

Skills: `design:design-critique`, `ui-ux-pro-max:ui-ux-pro-max`, `design:ux-copy`.

1. **Same words in every course.** (Done 22 Dec.) Programming says "Notes", CO says "Topics", Discrete says "Weeks". Use
   "Notes" in all three, with the topic or week number in each title. The bottom tabs already say "Notes".
2. **Practise right after reading.** (Done 22 Dec.) On phones the "Practise this" list sits below the whole page. Add a
   "Practise this topic" button at the end of every notes page and in the topic bar.
3. **"Got it" in every course.** (Done 23 Dec.) Only CO has it now. Add it to Programming and Discrete notes so Progress counts
   reading in all three courses.
4. **First visit.** (Done 23 Dec.) Show three short lines on Today for new visitors: read notes, practise, review what you got
   wrong. Hide them after the first click.
5. **Empty pages say what to do.** (Done 22 Dec.) Review and Progress with no data should say how to fill them, with a link.
6. **CO Papers and Practice** (Done 23 Dec.) still use the old app look. Rebuild them in the new style, like the other pages.
7. **Dev mode from the old site** (timer minutes, fixed generator seed, clipboard in mocks) was not carried over.
   The new Strict / Relaxed choice covers the clipboard part. Decide if the rest is still wanted.
8. **Search key.** (Done 23 Dec.) Press `/` on any page to open search.
9. **Speed and accessibility score.** (Done 23 Dec.) Run Lighthouse on Today, a notes page, a practice question and the mock.
   Skill: `design:accessibility-review`.

## Part B: safer (security)

Skill: `security-review`, then a manual check of each item.

1. **Content Security Policy.** (Done 22 Dec.) GitHub Pages cannot send security headers, so add a `<meta>` CSP: scripts and
   styles only from this site, network calls only to godbolt.org and docs.google.com. Test every page after,
   because some old scripts may need extra rules.
2. **Say where code goes.** (Done 22 Dec.) Add one line under the code editor: "Your code is sent to Compiler Explorer
   (godbolt.org) to run." Show a clear message when godbolt.org is busy or down.
3. **Build guard.** (Done 22 Dec.) Make the build fail if anything from `private/` or any `.pdf`, `.pptx` or `.docx` file
   ends up in `dist`. This protects the "never push lecturer files" rule even if someone makes a mistake later.
4. **Feedback form spam.** Add a hidden trap field and a limit of one message per minute, and cap the message
   length. Never show sent text back as HTML.
5. **The "people online" counter** (old site) (Done 22 Dec: built in, 17 KB, no CDN): if it moves to the new site, bundle the Supabase library instead
   of loading it from a CDN, and check that the Supabase project only allows the presence channel.
6. **Check every `innerHTML`** (32 places) for text that comes from the address bar or localStorage, and escape
   it. The ones I read already escape titles.
7. **Deploy workflow** (phase 9): give the GitHub Action only the permissions it needs, and pin action versions.
8. **Lockdown is not real security.** Anyone can turn it off in the browser. That is fine for practice. The mock
   page now says it is for practice only (Done).

## Order

1. Part A items 1, 2, 5 (small, most confusing now). Done 22 Dec.
2. Part B items 1, 2, 3 (before the switch in phase 9). Done 22 Dec.
   Limits: 240 pages still allow `eval`, because the Discrete tools, CO solvers and the backup C++ runner need it.
   A `<meta>` policy cannot stop another site from showing ours in a frame; that needs a real header.
3. Part A items 3, 4, 6, 8, then Lighthouse.
4. The rest.
