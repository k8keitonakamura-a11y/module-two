// Usage: npx tsx scripts/check-module.ts src/data/test1/rw1.ts rw1
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { answerPatternIssues, validateModule } from '../src/data/validate'
import { DIFFICULTY_TARGETS } from '../src/data/blueprint'
import type { ModuleKey, Question } from '../src/types'

const [file, key] = process.argv.slice(2) as [string, ModuleKey]
const mod = await import(pathToFileURL(resolve(file)).href)
const qs: Question[] = mod.default
const errs = validateModule(key, qs)
if (key.startsWith('rw')) errs.push(...answerPatternIssues(qs).map((e) => `${key}: ${e}`))
for (const e of errs) console.log(`ERROR ${e}`)

// Warnings: math-looking text outside \( \)
const outside = (s: string) => s.replace(/\\\(.*?\\\)/gs, '')
for (const q of qs) {
  const texts = [q.prompt, q.passage ?? '', q.explanation, ...(q.type === 'mc' ? q.choices : [])]
  for (const t of texts) {
    if (/\^|\\frac|\\sqrt|\\le|\\ge|\\pi|\\times|\\cdot/.test(outside(t))) {
      console.log(`warn  ${q.id}: math notation outside \\( \\): "${outside(t).slice(0, 70)}"`)
      break
    }
  }
}
const got = { easy: 0, medium: 0, hard: 0 }
for (const q of qs) got[q.difficulty]++
const want = DIFFICULTY_TARGETS[key]
console.log(`difficulty easy/medium/hard: ${got.easy}/${got.medium}/${got.hard} (target ${want.easy}/${want.medium}/${want.hard})`)
const letters = [0, 0, 0, 0]
for (const q of qs) if (q.type === 'mc') letters[q.answer]++
console.log(`answer key A/B/C/D: ${letters.join('/')}`)
console.log(`${qs.length} questions, ${errs.length} errors`)
process.exit(errs.length ? 1 : 0)
