# SAT practice test web app: design and plan

## Context
You asked for a large task, then chose to build a real app: a digital SAT practice test web app for your own prep. Success means you can sit a full timed test on your laptop, get a rough score and review every mistake. The folder is empty, so this starts from scratch.

## Approaches considered
| Approach | Trade-off | Verdict |
|---|---|---|
| Built-in question bank, no server | Free, works offline once running; limited to the tests written | **Chosen** |
| AI writes questions live | Endless questions; needs an API key, costs money, wrong keys can slip through | Not chosen |
| Accounts and database | Syncs and can be shared; needs hosting and much more work | Not chosen |

## What you'll see
1. **Home:** pick Test 1 or 2, resume an unfinished one, see past scores.
2. **Test:** one question at a time, countdown, question grid, mark for review, cross out choices, typed answers for some Math questions. A reference sheet in Math.
3. **Flow:** Reading & Writing (2 modules, 27 questions, 32 min each), 10-minute break (skippable), Math (2 modules, 22 questions, 35 min each). Module 1 results decide whether module 2 is easier or harder.
4. **Results:** estimated score (200–800 per section, shown as a range), breakdown by skill area, and each question with your answer, the right one and an explanation.

## Rules and limits
- All questions are original. No College Board questions, logos or design assets. The app is labelled unofficial.
- The score is a rough estimate. College Board's real scoring is not reproduced.
- A refresh or closed tab keeps your answers and remaining time (saved in the browser).

## My calls (change any before approving)
- Vite, React, TypeScript; KaTeX for math; Vitest for tests; progress in `localStorage`.
- No built-in graphing calculator in this version; use your own or Desmos in another tab.
- Charts and figures drawn as SVG from data stored with the question.
- Not included: accounts, phone layout, essay, live AI features.

## Build steps
Project goes in `sat-practice/` inside this folder, with its own git repository and local commits.

1. Set up the project and the question format (`src/types.ts`), plus a validator: counts per module, skill mix, one correct answer, no duplicates.
2. Test-first core logic in `src/engine/`: timer, module routing, scoring, save and resume.
3. Screens in `src/screens/`: home, test, break, results.
4. Write the question bank in `src/data/test1/` and `test2/`: **294 questions** (per test: Reading & Writing 27 × 3 = 81, Math 22 × 3 = 66), each with an explanation.
5. Check the bank: a second agent solves every question without seeing the answer key. Any disagreement or ambiguity is fixed or replaced, then re-solved.
6. Run the whole app in the built-in browser and fix what breaks.

**Usage:** steps 4 and 5 use several subagents, one batch per section or module. This is the heavy part, and approving this plan approves it.

## Verification
- `npm test` for routing, scoring, timer and resume.
- The validator passes on all 294 questions.
- Every question has a matching independent solve.
- In the browser: take a test through both routes (easier and harder), refresh mid-module, check the results screen.

## After approval
Write the detailed task-by-task plan (superpowers:writing-plans), then build.
