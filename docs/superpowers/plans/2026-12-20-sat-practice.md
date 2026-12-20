# SAT Practice Test App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A browser app that runs two full-length, original, adaptive digital-SAT-style practice tests with timing, save/resume, a rough score and answer review.

**Architecture:** Static Vite + React app, no server. Pure engine functions in `src/engine/` (answer checking, routing, scoring, session transitions, persistence) are unit-tested; React screens in `src/screens/` only call engine functions. The question bank is typed TS data in `src/data/`, checked by a validator script.

**Tech Stack:** Vite, React 19, TypeScript, KaTeX, Vitest, tsx (for the validator script).

**Spec:** `docs/superpowers/specs/2026-12-20-sat-practice-design.md`

## Global Constraints

- All questions original; no College Board questions, logos or design assets. Footer and home page say "Unofficial practice. Not affiliated with College Board."
- Module sizes and times: R&W 27 questions, 32 min (1_920_000 ms); Math 22 questions, 35 min (2_100_000 ms); break 10 min (600_000 ms), skippable.
- Order: rw1 → rw2 (easy or hard) → break → m1 → m2 (easy or hard) → results.
- Score shown as a range: estimate ±30, rounded to 10, clamped to 200–800 per section. Labelled "rough estimate".
- Progress in `localStorage` only. Desktop layout only.
- Math in strings uses `\( ... \)` delimiters (in TS source: `"\\( x^2 \\)"`). A bare `$` is a currency sign, never math.

## Review Focus

1. Refresh or tab close mid-module → same question, answers, marks and remaining time (timer does not run while closed). Test in Task 2 (`resume keeps remaining time`).
2. Timer hits zero → module submits itself with whatever is answered; unanswered count as wrong. Test in Task 2 (`expired module auto-advances`).
3. Typed (grid-in) Math answers in equivalent forms: `2/3`, `.6666`, `0.667`, `-1.5`, ` 4 ` all accepted where correct; `.67` for 2/3 rejected; empty or garbage (`abc`, `1/0`) is wrong, not a crash. Test in Task 2 (`checkSpr`).
4. Starting a new test while one is unfinished → asks first, then discards the old one. Covered in Task 4 home screen step.
5. A question with a bad escape (`"\frac"` becomes a form-feed) or unbalanced `\(` renders as garbage → validator rejects control characters and unbalanced delimiters. Test in Task 1.

---

### Task 1: Project, question format, validator

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `.gitignore`
- Create: `src/types.ts`, `src/data/blueprint.ts`, `src/data/validate.ts`, `scripts/validate.ts`
- Test: `src/data/validate.test.ts`

**Interfaces:**
- Produces (`src/types.ts`):
  ```ts
  type Section = 'rw' | 'math';
  type ModuleKey = 'rw1' | 'rw2e' | 'rw2h' | 'm1' | 'm2e' | 'm2h';
  type Difficulty = 'easy' | 'medium' | 'hard';
  type RWDomain = 'Craft and Structure' | 'Information and Ideas' | 'Standard English Conventions' | 'Expression of Ideas';
  type MathDomain = 'Algebra' | 'Advanced Math' | 'Problem-Solving and Data Analysis' | 'Geometry and Trigonometry';
  type Figure =
    | { kind: 'table'; title?: string; headers: string[]; rows: string[][] }
    | { kind: 'bar' | 'line' | 'scatter'; title?: string; xLabel: string; yLabel: string; points: { x: number | string; y: number }[] }
    | { kind: 'svg'; svg: string; alt: string };
  interface BaseQ { id: string; domain: RWDomain | MathDomain; skill: string; difficulty: Difficulty; passage?: string; prompt: string; figure?: Figure; explanation: string }
  interface MCQuestion extends BaseQ { type: 'mc'; choices: [string, string, string, string]; answer: 0 | 1 | 2 | 3 }
  interface SPRQuestion extends BaseQ { type: 'spr'; answers: string[] }
  type Question = MCQuestion | SPRQuestion;
  interface TestData { id: string; title: string; modules: Record<ModuleKey, Question[]> }
  ```
- Produces (`src/data/blueprint.ts`): `BLUEPRINT` — per section, module length and exact domain counts: R&W 27 = C&S 7, I&I 7, SEC 7, EoI 6 (in that order); Math 22 = Algebra 8, Advanced Math 7, PSDA 4, Geo/Trig 3, of which exactly 5 are `spr`. Difficulty targets (easy/medium/hard): R&W rw1 9/9/9, rw2e 12/12/3, rw2h 3/10/14; Math m1 7/8/7, m2e 9/10/3, m2h 2/8/12.
- Produces (`src/data/validate.ts`): `validateTest(t: TestData): string[]` — list of human-readable errors, empty when valid. `validateModule(key: ModuleKey, qs: Question[], opts?: { checkCounts?: boolean }): string[]`.

- [ ] **Step 1: Scaffold** with `npm create vite@latest . -- --template react-ts`, add `katex`, `vitest`, `tsx`, `@types/katex`. Scripts: `dev`, `build`, `test` (`vitest run`), `validate` (`tsx scripts/validate.ts`). `npm run build` succeeds.
- [ ] **Step 2: Write failing tests** in `validate.test.ts`, each on a small hand-made module with `checkCounts: false` unless noted:
  - `accepts a valid module` → `[]`
  - `rejects duplicate ids` (across a test) → error mentions the id
  - `rejects MC with repeated choices` and `answer out of range`
  - `rejects SPR answer that is not a number or fraction` (`"x+1"`)
  - `rejects control characters` (a string containing `"\f"`) → error names question id
  - `rejects unbalanced \\( delimiters`
  - `rejects empty explanation`
  - `checks domain counts` (`checkCounts: true`, 27 R&W questions all C&S) → error mentions "Information and Ideas: expected 7, got 0"
  - `rejects duplicate prompt+passage text` within a test
  - `requires m2h to have more hard questions than m2e`
- [ ] **Step 3: Run** `npm test` → those tests FAIL.
- [ ] **Step 4: Implement** `types.ts`, `blueprint.ts`, `validate.ts`; `scripts/validate.ts` imports every test in `src/data/index.ts` (`export const TESTS: TestData[]`, empty for now), prints errors, exits 1 if any.
- [ ] **Step 5: Run** `npm test` → PASS; `npm run validate` → "0 tests, 0 errors".
- [ ] **Step 6: Commit** `git commit -m "Scaffold app, question format and validator"`.

### Task 2: Engine

**Files:**
- Create: `src/engine/answers.ts`, `src/engine/scoring.ts`, `src/engine/session.ts`, `src/engine/storage.ts`, `src/data/fixture.ts`
- Test: `src/engine/*.test.ts`

**Interfaces:**
- Consumes: Task 1 types.
- Produces:
  ```ts
  // answers.ts
  type Answer = number | string | null;          // MC index or typed text
  checkSpr(input: string, accepted: string[]): boolean
  isCorrect(q: Question, a: Answer): boolean
  // scoring.ts
  type Route = 'easy' | 'hard';
  routeFor(correct: number, total: number): Route   // hard iff correct >= Math.round(0.6 * total)
  scoreSection(route: Route, correct: number, total: number): { estimate: number; low: number; high: number }
  // session.ts
  type Stage = 'rw1' | 'rw2' | 'break' | 'm1' | 'm2' | 'done';
  interface Session { testId: string; stage: Stage; routes: { rw?: Route; math?: Route }; answers: Record<string, Answer>; marked: string[]; crossed: Record<string, number[]>; index: number; remainingMs: number; lastTickAt: number }
  newSession(testId: string, now: number): Session
  moduleKeyFor(s: Session): ModuleKey | null
  questionsFor(s: Session, t: TestData): Question[]
  tick(s: Session, now: number): Session            // subtracts now - lastTickAt
  resume(s: Session, now: number): Session          // sets lastTickAt = now, time unchanged
  finishStage(s: Session, t: TestData, now: number): Session
  isExpired(s: Session): boolean
  interface Results { testId: string; finishedAt: number; rw: SectionResult; math: SectionResult; total: { low: number; high: number; estimate: number } }
  interface SectionResult { route: Route; correct: number; total: number; score: { estimate: number; low: number; high: number }; byDomain: Record<string, { correct: number; total: number }> }
  computeResults(s: Session, t: TestData, now: number): Results
  // storage.ts (keys 'sat.session', 'sat.history')
  saveSession(s: Session): void; loadSession(): Session | null; clearSession(): void
  saveResult(r: Results, s: Session): void; loadHistory(): { results: Results; session: Session }[]
  ```
- `fixture.ts` exports `FIXTURE: TestData` with 3 questions per module (mix of MC and SPR) for tests and screen development.

- [ ] **Step 1: Write failing tests:**
  - `checkSpr`: `("2/3", ["2/3"])` true; `(".6666", ["2/3"])` true; `("0.667", ["2/3"])` true; `(".67", ["2/3"])` false; `(" 4 ", ["4"])` true; `("-1.5", ["-3/2"])` true; `("0.666", ["2/3"])` true; `("abc", ["4"])` false; `("1/0", ["4"])` false; `("", ["4"])` false. Rule (matches the real grid-in): accept if the typed value equals an accepted value exactly; or if it is a decimal that fills the box (5 characters, 6 with a minus sign) and equals that value truncated or rounded to the decimal places typed.
  - `routeFor(16, 27)` hard, `routeFor(15, 27)` easy, `routeFor(13, 22)` hard, `routeFor(12, 22)` easy.
  - `scoreSection('hard', 54, 54).estimate` 800; `('easy', 0, 54)` 200; `('easy', 54, 54)` 620; hard route spans 380–800 linearly, easy 200–620; low/high = estimate ∓30 clamped to 200–800, all multiples of 10.
  - `finishStage` from rw1 with 2/3 correct on FIXTURE sets `routes.rw` and stage rw2, `index` 0, `remainingMs` 1_920_000; from rw2 → break with 600_000; break → m1 with 2_100_000; m2 → done.
  - `resume keeps remaining time`: tick to 1_000_000 left, resume 5 hours later, remainingMs still 1_000_000.
  - `expired module auto-advances`: tick past zero → `isExpired` true, remainingMs clamped at 0.
  - `computeResults` counts unanswered as wrong and fills `byDomain`.
  - storage round-trip with an in-memory `localStorage` stub; `loadSession` returns null on corrupt JSON.
- [ ] **Step 2: Run** `npm test` → FAIL.
- [ ] **Step 3: Implement** the four files and the fixture.
- [ ] **Step 4: Run** `npm test` → PASS.
- [ ] **Step 5: Commit** `git commit -m "Add test engine: answers, routing, scoring, session, storage"`.

### Task 3: Question bank (runs alongside Task 4)

**Files:**
- Create: `src/data/test1/{rw1,rw2e,rw2h,m1,m2e,m2h}.ts`, same for `test2`, `src/data/test1/index.ts`, `src/data/test2/index.ts`; Modify: `src/data/index.ts`

**Interfaces:**
- Consumes: `Question`, `BLUEPRINT` from Task 1. Each module file: `export default [...] satisfies Question[]`. Ids `t1-rw1-01` … `t2-m2h-22`.

- [ ] **Step 1: Dispatch 12 writer subagents**, one per module file. Each gets `src/types.ts`, the module's blueprint row, digital-SAT style notes (R&W: one 25–150 word passage per question; Math: SAT-level content, 5 SPR, figures via `Figure`), the escape and `\( \)` rules, "original content only", and the topics used in the other modules of the same test to avoid repeats. Each runs `npm run validate` on its file before reporting.
- [ ] **Step 2: Run** `npm run validate` → "2 tests, 0 errors". Fix anything left.
- [ ] **Step 3: Commit** `git commit -m "Add question bank for tests 1 and 2"`.

### Task 4: Screens

**Files:**
- Create: `src/components/RichText.tsx`, `src/components/FigureView.tsx`, `src/screens/Home.tsx`, `src/screens/TestScreen.tsx`, `src/screens/BreakScreen.tsx`, `src/screens/ModuleReview.tsx`, `src/screens/Results.tsx`, `src/components/ReferenceSheet.tsx`, `src/App.tsx`, `src/styles.css`
- Test: `src/components/RichText.test.tsx`

**Interfaces:**
- Consumes: Task 2 engine, `TESTS` from `src/data/index.ts` (plus `FIXTURE` when `import.meta.env.DEV`).
- `RichText({ text }: { text: string })` renders `\(...\)` via KaTeX, `\n\n` as paragraphs, `\n` as line breaks, `____` as a blank line.

- [ ] **Step 1: Failing test** `RichText.test.tsx`: `"Cost is $5 and \\(x^2\\)"` renders the literal `$5` and one `.katex` element.
- [ ] **Step 2: Implement** RichText, FigureView (SVG bar/line/scatter with axes and labels, HTML table, raw svg with `aria-label` = alt) → test PASS.
- [ ] **Step 3: Screens.** App holds `view: 'home' | 'test' | 'results'`. Home: test cards, Resume card if `loadSession()`; starting a new test with one unfinished asks `confirm()` first; history list with score ranges. TestScreen: header (section/module, timer with hide toggle, reference sheet button in Math), split view (passage/figure left, question right; Math single column), choices with cross-out mode, SPR input, mark for review, Back/Next, question grid; ticks every second via `tick` + `saveSession`; on expiry or "Submit module" (after ModuleReview list of unanswered/marked) calls `finishStage`. BreakScreen: countdown + "Resume testing". Results: section ranges, total range, domain breakdown, list of every question with your answer, correct answer, explanation; filter "only wrong".
- [ ] **Step 4: Run** `npm test && npm run build` → PASS.
- [ ] **Step 5: Commit** `git commit -m "Add test-taking, break, review and results screens"`.

### Task 5: Independent answer check

- [ ] **Step 1:** `scripts/export-unkeyed.ts` writes, per module, a JSON with id, passage, prompt, figure, choices (answers removed) to the scratchpad.
- [ ] **Step 2:** One solver subagent per module solves each question and returns `{id, answer, confidence, issue?}`.
- [ ] **Step 3:** `scripts/compare-solves.ts` lists every mismatch or flagged issue. Fix or replace each question; re-solve the changed ones until zero mismatches.
- [ ] **Step 4:** `npm run validate` → 0 errors. Commit `git commit -m "Fix questions found in independent solve"`.

### Task 6: End-to-end in the browser

- [ ] **Step 1:** Add `.claude/launch.json` for `npm run dev`; open in the built-in browser.
- [ ] **Step 2:** Test 1 with mostly right answers (hard route) through all stages; Test 2 with mostly wrong (easy route). Refresh mid-module and confirm resume. Check results numbers against the engine. Check math, figures and long passages render.
- [ ] **Step 3:** Fix issues, `npm test && npm run build`, commit `git commit -m "Fix issues from end-to-end run"`.
