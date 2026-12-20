// Usage: npx tsx scripts/answer-sequence.ts <seed>
// Prints three 27-letter answer sequences (rw1, rw2e, rw2h): each letter 6 or 7 times, no repeating cycles.
import { answerPatternIssues } from '../src/data/validate'
import type { Question } from '../src/types'

let state = Number(process.argv[2] ?? 1) >>> 0 || 1
const rand = () => {
  state ^= state << 13; state >>>= 0
  state ^= state >>> 17
  state ^= state << 5; state >>>= 0
  return state / 2 ** 32
}
const asQuestions = (s: string) => [...s].map((l) => ({ type: 'mc', answer: 'ABCD'.indexOf(l) }) as unknown as Question)

function sequence(): string {
  for (;;) {
    const extra = 'ABCD'[Math.floor(rand() * 4)]
    const pool = [...'ABCD'.repeat(6), ...'ABCD'.replace(extra, '').split('')]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]]
    }
    const s = pool.join('')
    if (answerPatternIssues(asQuestions(s)).length === 0 && !/(.)\1\1/.test(s)) return s
  }
}
for (const k of ['rw1', 'rw2e', 'rw2h']) console.log(`${k} ${sequence()}`)
