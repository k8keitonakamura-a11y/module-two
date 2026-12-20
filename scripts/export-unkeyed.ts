// Usage: npx tsx scripts/export-unkeyed.ts <outdir>
// Writes one JSON per module with answers, explanations and difficulty removed.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { TESTS } from '../src/data/index'
import { MODULE_KEYS } from '../src/types'

const out = process.argv[2]
mkdirSync(out, { recursive: true })
for (const t of TESTS) {
  for (const k of MODULE_KEYS) {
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
console.log(`wrote ${TESTS.length * MODULE_KEYS.length} files to ${out}`)
