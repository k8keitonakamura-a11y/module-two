// Usage: npx tsx scripts/export-unkeyed.ts <outdir>
// Writes one JSON per module with answers, explanations and difficulty removed.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { TESTS } from '../src/data/index'
import { moduleKeysOf } from '../src/types'

const out = process.argv[2]
mkdirSync(out, { recursive: true })
// Optional second argument: only tests whose id starts with it (e.g. rwset).
const only = process.argv[3] ?? ''
for (const t of TESTS.filter((x) => x.id.startsWith(only))) {
  for (const k of moduleKeysOf(t)) {
    const qs = t.modules[k].map((q) => ({
      id: q.id,
      domain: q.domain,
      skill: q.skill,
      passage: q.passage,
      prompt: q.prompt,
      figure: q.figure,
      ...(q.type === 'mc'
        ? { type: 'multiple choice', choices: Object.fromEntries(q.choices.map((c, i) => ['ABCD'[i], c])) }
        : { type: 'typed numeric answer' }),
    }))
    writeFileSync(join(out, `${t.id}-${k}.json`), JSON.stringify(qs, null, 2))
  }
}
console.log(`wrote files to ${out}`)
