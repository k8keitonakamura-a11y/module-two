# Reading and Writing practice sets: design

## Intent
More English practice than the two full tests give. Four extra sets that are the Reading and Writing section on its own, in the same format as the full tests. Built for the same student who uses the full tests, sitting about 64 minutes at a time.

## Approaches
| Approach | Trade-off | Verdict |
|---|---|---|
| Full English sections (module 1, then an easier or harder module 2) | The real test experience, reuses the existing flow; 64 minutes per sitting | **Chosen by the user** |
| Short skill drills (for example 15 transition questions) | Quicker and targeted; needs a new screen and flow | Not chosen |

## What the student gets
- Home page: a new list, "Reading and Writing sets", under the full tests, with Set 1 to Set 4. Each says "54 questions, about 64 minutes".
- A set runs Reading and Writing module 1 (27 questions, 32 min), then module 2 (easier or harder by the same rule as the full tests), then goes straight to results. No break, no Math.
- Results show only the Reading and Writing score range (out of 800), skill breakdown, and every question with explanation.
- Past results list sets too; the Math and total columns show a dash for sets.
- Resume after a refresh works as for full tests.

## Goals and limits
- 4 sets × 81 questions (rw1, rw2e, rw2h) = 324 new, original questions. Same blueprint and difficulty targets as the full tests' English modules.
- No passage or topic reused from Tests 1 and 2 or between sets.
- Correct answer letters follow a seeded random balanced sequence per module, never a repeating pattern.
- Every question independently solved by a second agent without the key; disagreements fixed.
- Not included: skill drills, Math-only sets, changes to the full tests.

## Builder's calls (mine)
- A test gets `kind: 'full' | 'rw'`; sets keep empty Math modules so the data shape stays one type.
- The validator gains a whole-bank check (duplicate ids, reused passages across tests) and an answer-pattern check.
- Writers run on the most capable model; blind solvers on a mid-tier model.
