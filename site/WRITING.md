# WRITING.md

How text on the site is written (PLAN.md section 14). Text only: there is no audio on the site.

## English only
All site text is in English, in simple words and short sentences. The only exception is what users type into the feedback form.

## Two writing styles, each in fixed places

**Lecturer writing:** notes, worked examples, model answers, explanations.
- Uses the exact terms from the lecturers' slides ("indirection operator", "two's complement", "inductive hypothesis").
- Starts with the idea, then a worked example, then a check. No long intros, no summary that repeats the section.
- Talks to the reader directly ("Notice that…"); uses "we" for shared steps ("Now we use the hypothesis").
- Every fact comes from the slides, tutorials or labs, or is checked by g++ or a tool.

**Human writing:** buttons, notes, errors, empty pages, update notes, the feedback note.
- Sounds like a classmate who built the site: short, plain, honest.
- Buttons say exactly what happens ("Start review (12 questions)", "Check answer").
- Errors say what happened and what to do, without apologising.

## Banned
- Hype and filler: unlock, supercharge, seamless, elevate, dive into, delve, journey, game-changer, effortlessly, at its core, in today's fast-paced world, "Let's get started!"
- Vague buttons: Submit, Learn more, Get started.
- "Oops!", exclamation marks everywhere, emoji celebrations.
- Hedging ("it's important to note", "tends to"); "It's not X, it's Y"; the same idea said twice.
- Paragraphs that are all the same length.

## Examples
| ✗ | ✓ |
|---|---|
| "You're all caught up! Great job on your learning journey! 🎉" | "Nothing to review today. Next review: Thursday (4 questions)." |
| "Oops! Something went wrong." | "Couldn't reach the compiler. Check your internet, then press Check again." |
| "Pointers are a fundamental and powerful concept…" | "A pointer holds an address. `int *p = &x;` makes p point to x." |

## Tests
- Read it aloud to a classmate in your head. If it sounds strange, rewrite it.
- Can a sentence be deleted without losing anything? Delete it.
