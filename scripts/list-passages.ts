// Usage: npx tsx scripts/list-passages.ts
// One line per passage in the bank: id and its first 14 words. Given to writers so they avoid reused topics.
import { TESTS } from '../src/data/index'
import { moduleKeysOf } from '../src/types'

for (const t of TESTS) {
  for (const k of moduleKeysOf(t)) {
    for (const q of t.modules[k]) {
      if (!q.passage) continue
      console.log(`${q.id}: ${q.passage.replace(/\s+/g, ' ').split(' ').slice(0, 14).join(' ')}`)
    }
  }
}
