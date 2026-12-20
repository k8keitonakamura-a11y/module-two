// Usage: npx tsx scripts/compare-solves.ts <dir>
// Reads <test>-<module>.solve.json files and lists every disagreement or flagged issue.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { TESTS } from '../src/data/index'
import { moduleKeysOf } from '../src/types'
import { checkSpr } from '../src/engine/answers'

interface Solve { id: string; answer: string; confidence?: string; issue?: string }
const dir = process.argv[2]
let problems = 0
let checked = 0
// Optional second argument: only tests whose id starts with it (e.g. rwset).
const only = process.argv[3] ?? ''
for (const t of TESTS.filter((x) => x.id.startsWith(only))) {
  for (const k of moduleKeysOf(t)) {
    const file = join(dir, `${t.id}-${k}.solve.json`)
    if (!existsSync(file)) { console.log(`MISSING ${file}`); problems++; continue }
    const solves: Solve[] = JSON.parse(readFileSync(file, 'utf8'))
    const byId = new Map(solves.map((s) => [s.id, s]))
    for (const q of t.modules[k]) {
      const s = byId.get(q.id)
      checked++
      if (!s) { console.log(`NO SOLVE ${q.id}`); problems++; continue }
      const agrees = q.type === 'mc'
        ? String(s.answer).trim().toUpperCase() === 'ABCD'[q.answer]
        : checkSpr(String(s.answer), q.answers)
      const key = q.type === 'mc' ? 'ABCD'[q.answer] : q.answers.join('|')
      if (!agrees) { console.log(`MISMATCH ${q.id}: key ${key}, solver ${s.answer} (${s.confidence ?? '?'})${s.issue ? ` — ${s.issue}` : ''}`); problems++ }
      else if (s.issue || s.confidence === 'low') { console.log(`FLAG ${q.id}: key ${key} agreed (${s.confidence ?? '?'}) — ${s.issue ?? 'low confidence'}`); problems++ }
    }
  }
}
console.log(`${checked} questions checked, ${problems} to look at`)
