# Question writing guide

You are writing one module of an original, unofficial digital-SAT-style practice test. The student uses it for real exam prep, so every question needs exactly one defensible correct answer, at real SAT difficulty.

## Hard rules

1. **Original content only.** Never copy or closely paraphrase College Board, Khan Academy, or any published prep book question. Do not quote real literature: write your own literary excerpts and introduce them as e.g. "The following text is adapted from a short story." without naming a real author or work.
2. **No invented claims about real people or institutions.** Use fictional researchers ("ecologist Mara Ilunga and her colleagues"), and keep general facts (science, history) accurate.
3. **Exactly one correct answer.** Distractors come from realistic mistakes. If a reasonable test-taker could defend two choices, rewrite.
4. **Edit only your own file.** Do not touch any other file in the repo.
5. **Format:** a TypeScript file exporting `Question[]` (see `src/types.ts`):
   ```ts
   import type { Question } from '../../types'
   export default [
     { id: 't1-m1-01', type: 'mc', domain: 'Algebra', skill: 'Linear equations in one variable', difficulty: 'easy',
       prompt: "If \\( 3x + 5 = 20 \\), what is the value of \\( x \\)?",
       choices: ["\\( 3 \\)", "\\( 5 \\)", "\\( 15 \\)", "\\( 25 \\)"], answer: 1,
       explanation: "Subtract 5 to get \\( 3x = 15 \\), then divide by 3: \\( x = 5 \\). Choice C is \\( 3x \\), not \\( x \\)." },
   ] satisfies Question[]
   ```
   - `answer` is the 0-based index of the correct choice (0 = A ... 3 = D).
   - Ids: `t<test>-<module>-<NN>` with two digits, in order, e.g. `t2-rw2h-07`.
6. **Escaping (most common bug).** Use double-quoted strings. Math goes inside `\\( ... \\)` with **double** backslashes, and every LaTeX command also gets a double backslash: `"\\( \\frac{1}{2} \\)"`, `"\\( \\sqrt{x} \\)"`, `"\\( \\times \\)"`. A single backslash (`"\frac"`) silently corrupts the text. Never use backtick template strings. A plain `$` means dollars (`"$4.50"`), never math. Put variables in math too: `"\\( x \\)"`.
7. **Text formatting:** `\n` for a line break, `\n\n` for a new paragraph, `______` (6 underscores) for a blank. Bullet notes as lines starting `"• "`. To point at a sentence, quote it or describe it ("the second sentence"), since underlining is not available.
8. **Explanation:** 2–4 sentences: why the answer is right and why the most tempting wrong choice is wrong.
9. **Answer key balance:** MC correct answers spread over A–D, each letter at least 4 times in a module.
10. **Check before you finish:** run
    `npx tsx scripts/check-module.ts <your file> <module key>`
    until it prints `0 errors`, the difficulty mix matches the target, and there are no `warn` lines. Then solve every question yourself once more from scratch, as a student would, and fix anything ambiguous or wrong.

## Reading and Writing modules (27 questions, all `type: 'mc'`)

Every question has its own short `passage` (25–150 words) and one `prompt`. Order by domain exactly as below; within a domain, easier first.

| Domain (count) | Question types (`skill`) |
|---|---|
| Craft and Structure (7) | Words in Context ×3–4 ("Which choice completes the text with the most logical and precise word or phrase?"); Text Structure and Purpose ×2 ("Which choice best states the main purpose of the text?", "...best describes the function of the third sentence..."); Cross-Text Connections ×1 (passage holds "Text 1\n..." and "\n\nText 2\n...") |
| Information and Ideas (7) | Central Ideas and Details ×2; Command of Evidence ×3, **at least 2 quantitative with a `figure` (table, bar, or line)** whose data the question needs; Inferences ×2 ("Which choice most logically completes the text?", passage ends with "______.") |
| Standard English Conventions (7) | Boundaries ×4 (commas, semicolons, colons, dashes, apostrophes, run-ons) and Form, Structure, and Sense ×3 (subject–verb agreement, verb tense, pronoun agreement, modifiers, plurals and possessives). Prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?" |
| Expression of Ideas (6) | Transitions ×3 ("Which choice completes the text with the most logical transition?"); Rhetorical Synthesis ×3 (passage: "While researching a topic, a student has taken the following notes:" then 4–6 bullets; prompt: "The student wants to ... Which choice most effectively uses relevant information from the notes to accomplish this goal?") |

Hard R&W questions: precise vocabulary with close distractors, dense academic passages, inferences needing two steps, conventions with tricky interrupting phrases.

## Math modules (22 questions: 17 `mc`, 5 `spr`)

A calculator is allowed. Order roughly by difficulty, mixing domains as the real test does, with domain counts exactly:

| Domain (count) | Content |
|---|---|
| Algebra (8) | linear equations and inequalities in one or two variables, systems, linear functions, interpreting slope and intercept in context |
| Advanced Math (7) | quadratics, factoring, exponentials (growth/decay), polynomials, rational and radical equations, function notation and transformations, equivalent expressions |
| Problem-Solving and Data Analysis (4) | ratios, rates, unit conversion, percentages, one- and two-variable data, probability from tables, mean/median/standard deviation concepts, sample statistics and margin of error |
| Geometry and Trigonometry (3) | area and volume, lines and angles, similar and right triangles, right-triangle trig, circles (arc length, sector, circle equations) |

- 5 questions are `type: 'spr'` (typed answer), spread over at least 3 domains. Give `answers` as exact values only: `["12"]`, `["2.5", "5/2"]`, `["2/3"]`, `["-7"]`. Rounded decimals of fractions are accepted automatically. Every answer must fit in 5 characters (6 with a minus sign); do not use SPR for answers that don't. Prompt says e.g. "What is the value of \\( x \\)?" — no choices.
- Figures: `table`, `bar`, `line`, or `scatter` (`points` with numeric `x` and `y` for line/scatter). For geometry use `{ kind: 'svg', svg: '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">...</svg>', alt: '...' }` with plain `<line>`, `<polygon>`, `<circle>`, `<path>`, `<text>` elements, `stroke="currentColor"`, `fill="none"`, labels as `<text>` with `fill="currentColor"` and font-size 14. Keep the question solvable from the text plus labels; add "Note: Figure not drawn to scale." where true. Single-quote the svg string so its double quotes need no escaping (the one exception to double-quoted strings).
- Hard Math: parameters in systems (no solution / infinitely many), discriminant conditions, vertex form and transformations, exponential models with percent rates, circle equations needing completing the square, trig identities like \\( \\sin x = \\cos(90° - x) \\), multi-step percent change, statistics reasoning.
- Double-check every arithmetic step. For MC, confirm exactly one choice equals the answer.

## Reading and Writing sets (`src/data/rwset<N>/`)

The sets are extra English-only practice that a student takes after the two full tests, so they must feel new.

- Ids: `s<set>-<module>-<NN>`, e.g. `s3-rw2h-05`. File: `src/data/rwset<N>/<module>.ts`, importing `'../../types'`.
- **Answer letters:** you are given a 27-letter sequence for your module. Question 1's correct answer is the first letter, and so on. Write each question so the correct choice lands on that letter (rule 9 is replaced by this). The checker rejects repeating cycles.
- **New topics:** you are given every passage opening already in the bank. Do not reuse any topic, researcher name, place, species, invention or event from it, and stay within your set's topic areas. The bank check flags any passage that shares a 12-word run with another test.
- Difficulty, domain order, counts and question types are the same as for full tests.

## Quick tries (`src/data/quick<N>/`)

Five Reading and Writing questions (6 minutes), then five Math questions (8 minutes). Ids: `q<N>-rw1-<NN>` and `q<N>-m1-<NN>`. Each part covers every domain. New topics only, as for the sets. There is no score estimate.
